MC.Player = class Player {
  constructor(scene, x, y) {
    const cfg = MC.Config.PLAYER;
    this.scene = scene;
    this.x = x; this.y = y;
    this.hp = cfg.maxHp;
    this.invuln = 0;
    this.rollTime = 0;
    this.rollCooldown = 0;
    this.rollDir = { x: 0, y: -1 };
    this.fireCooldown = 0;
    this.facing = 'north';
    this.dead = false;
    this.shadow = MC.Arena.addShadow(scene, 14);
    this.sprite = scene.add.sprite(x, y, 'hero-idle-north').setOrigin(0.5, 29 / 32);
  }

  get rolling() { return this.rollTime > 0; }

  update(dt, input) {
    const cfg = MC.Config.PLAYER;
    this.invuln = Math.max(0, this.invuln - dt);
    this.rollCooldown = Math.max(0, this.rollCooldown - dt);
    this.fireCooldown = Math.max(0, this.fireCooldown - dt);

    const move = input.moveVector();
    const aimX = input.aimX - this.x, aimY = input.aimY - (this.y - 12);

    if (this.rolling) {
      this.rollTime -= dt;
      this.x += this.rollDir.x * cfg.rollSpeed * dt;
      this.y += this.rollDir.y * cfg.rollSpeed * dt;
      if (Math.random() < 0.5) this.scene.effects.trail(this.x + MC.Utils.rnd(-4, 4), this.y, MC.Config.COLORS.grey, 0.3);
    } else {
      this.x += move.x * cfg.speed * dt;
      this.y += move.y * cfg.speed * dt;
      if (input.rollPressed() && this.rollCooldown <= 0) this.startRoll(move, aimX, aimY);
    }
    MC.Arena.clampToFloor(this);

    this.facing = MC.Utils.dir4(aimX, aimY);
    if (input.isFiring() && this.fireCooldown <= 0 && !this.rolling) this.shoot(aimX, aimY);

    this.updateSprite(move.moving || this.rolling);
  }

  startRoll(move, aimX, aimY) {
    const cfg = MC.Config.PLAYER;
    let dx = move.x, dy = move.y;
    if (!move.moving) { const len = Math.hypot(aimX, aimY) || 1; dx = aimX / len; dy = aimY / len; }
    this.rollDir = { x: dx, y: dy };
    this.rollTime = cfg.rollTime;
    this.rollCooldown = cfg.rollCooldown;
    this.invuln = Math.max(this.invuln, cfg.rollTime + 0.04);
    MC.sound.play('roll');
  }

  shoot(aimX, aimY) {
    const len = Math.hypot(aimX, aimY) || 1;
    const dx = aimX / len, dy = aimY / len;
    this.scene.spawnGarlic(this.x + dx * 8, this.y - 12 + dy * 8, dx, dy);
    this.fireCooldown = MC.Config.GARLIC.fireDelay;
    MC.sound.play('shoot');
  }
// took long enough to write this, so I guess I can take a break now
  updateSprite(moving) {
    const anim = (moving ? 'hero-run-' : 'hero-idle-') + this.facing;
    if (this.sprite.anims.getName() !== anim) this.sprite.play(anim, true);
    const hop = this.rolling ? -Math.round(Math.sin((1 - this.rollTime / MC.Config.PLAYER.rollTime) * Math.PI) * 5) : 0;
    this.sprite.setPosition(Math.round(this.x), Math.round(this.y) + hop);
    this.sprite.setDepth(MC.Arena.depthFor(this.y));
    this.shadow.setPosition(Math.round(this.x), Math.round(this.y)).setDepth(this.y - 0.5);
    this.sprite.setVisible(!(this.invuln > 0 && !this.rolling && Math.floor(this.invuln * 16) % 2));
  }

  canBeHitAt(x, y, radius = MC.Config.PLAYER.hitRadius) {
    return !this.dead && this.invuln <= 0 && MC.Utils.dist(x, y, this.x, this.y - 10) < radius;
  }

  takeHit() {
    if (this.dead || this.invuln > 0) return false;
    this.hp--;
    this.invuln = MC.Config.PLAYER.hurtInvuln;
    return true;
  }

  hide() { this.dead = true; this.sprite.setVisible(false); this.shadow.setVisible(false); }

  destroy() { this.sprite.destroy(); this.shadow.destroy(); }
};

MC.Lawyer = class Lawyer {
  constructor(scene, client) {
    this.scene = scene;
    this.client = client;
    this.x = MC.Config.COFFIN.x - 30;
    this.y = MC.Config.COFFIN.y + 60;
    this.time = 0;
    this.throwTimer = 1.6;
    this.objectionCooldown = 0;
    this.facing = 'south';
    this.shadow = MC.Arena.addShadow(scene, 14);
    this.sprite = scene.add.sprite(this.x, this.y, 'lawyer-idle-south').setOrigin(0.5, 29 / 32);
    this.sprite.play('lawyer-idle-south');
  }

  blocks(px, py) { return Math.abs(px - this.x) < 9 && py > this.y - 26 && py < this.y; }

  update(dt) {
    const cfg = MC.Config.LAWYER;
    const player = this.scene.player;
    this.time += dt;
    this.objectionCooldown = Math.max(0, this.objectionCooldown - dt);

    const dx = player.x - this.client.x, dy = player.y - this.client.y;
    const len = Math.hypot(dx, dy) || 1;
    const tx = this.client.x + dx / len * cfg.guardDistance;
    const ty = MC.Utils.clamp(this.client.y + dy / len * cfg.guardDistance + 6, MC.Config.ARENA.top + 30, MC.Config.ARENA.bottom - 4);
    const d = MC.Utils.dist(this.x, this.y, tx, ty);
    if (d > 1) {
      const step = Math.min(d, cfg.speed * dt);
      this.x += (tx - this.x) / d * step;
      this.y += (ty - this.y) / d * step;
    }
    this.facing = MC.Utils.dir4(player.x - this.x, player.y - this.y);

    this.throwTimer -= dt;
    if (this.throwTimer <= 0 && this.client.risen) this.throwLawsuit();

    if (player.canBeHitAt(this.x, this.y - 10, 9)) this.scene.hurtPlayer();
    this.updateSprite();
  }

  throwLawsuit() {
    const p = this.scene.player;
    const a = Math.atan2(p.y - 12 - (this.y - 14), p.x - this.x) + MC.Utils.rnd(-0.15, 0.15);
    this.scene.spawnLawsuit(this.x, this.y - 14, a, 95);
    this.throwTimer = MC.Config.LAWYER.throwDelay;
    MC.sound.play('paper');
    if (Math.random() < 0.25) this.scene.effects.floater(this.x, this.y - 36, MC.Utils.pick(MC.Strings.lawyer.taunts), MC.Config.COLORS.silver, 1);
  }

  onGarlicBlocked(garlic) {
    garlic.reflect();
    MC.sound.play('block');
    this.scene.effects.burst(garlic.x, garlic.y, 4, [MC.Config.COLORS.white, 0x5878a2], 40, 0.2);
    if (this.objectionCooldown <= 0) {
      this.scene.effects.floater(this.x, this.y - 36, MC.Strings.lawyer.objection, MC.Config.COLORS.brightRed, 1);
      this.objectionCooldown = 2.2;
    }
  }

  updateSprite() {
    const anim = 'lawyer-idle-' + this.facing;
    if (this.sprite.anims.getName() !== anim) this.sprite.play(anim, true);
    this.sprite.setPosition(Math.round(this.x), Math.round(this.y)).setDepth(this.y);
    this.shadow.setPosition(Math.round(this.x), Math.round(this.y)).setDepth(this.y - 0.5);
  }

  hide() { this.sprite.setVisible(false); this.shadow.setVisible(false); }

  destroy() { this.sprite.destroy(); this.shadow.destroy(); }
};

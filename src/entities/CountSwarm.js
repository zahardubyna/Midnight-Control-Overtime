MC.MiniCount = class MiniCount {
  constructor(scene, x, y, angle) {
    const cfg = MC.Config.SWARM;
    this.scene = scene;
    this.x = x; this.y = y;
    this.vx = Math.cos(angle) * cfg.speed;
    this.vy = Math.sin(angle) * cfg.speed;
    this.hp = cfg.hp;
    this.alive = true;
    this.time = Math.random() * 10;
    this.shotTimer = MC.Utils.rnd(...cfg.shotDelay) + 1;
    this.shadow = MC.Arena.addShadow(scene, 12);
    this.sprite = scene.add.sprite(x, y, 'count-idle-south').setOrigin(0.5, 61 / 64).setScale(0.5);
    this.sprite.play({ key: 'count-idle-south', startFrame: Math.floor(Math.random() * 2) });
  }

  get bodyY() { return this.y - MC.Config.SWARM.hover - 12 + Math.sin(this.time * 4) * 2; }

  contains(px, py) { return Math.abs(px - this.x) < 8 && Math.abs(py - this.bodyY) < 12; }

  update(dt, speed, canAttack) {
    this.time += dt;
    const len = Math.hypot(this.vx, this.vy) || 1;
    this.vx = this.vx / len * speed;
    this.vy = this.vy / len * speed;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    MC.Utils.bounceOffWalls(this, 8);

    const player = this.scene.player;
    if (canAttack) {
      this.shotTimer -= dt;
      if (this.shotTimer <= 0) {
        this.shotTimer = MC.Utils.rnd(...MC.Config.SWARM.shotDelay);
        this.scene.spawnBat(this.x, this.bodyY, Math.atan2(player.y - 12 - this.bodyY, player.x - this.x), 70);
      }
      if (player.canBeHitAt(this.x, this.bodyY, 10)) this.scene.hurtPlayer();
    }

    const facing = MC.Utils.dir4(this.vx, this.vy);
    const anim = 'count-idle-' + facing;
    if (this.sprite.anims.getName() !== anim) this.sprite.play(anim, true);
    const spriteY = Math.round(this.bodyY + 12);
    this.sprite.setPosition(Math.round(this.x), spriteY).setDepth(this.y);
    this.shadow.setPosition(Math.round(this.x), Math.round(this.y)).setDepth(this.y - 0.5);
  }

  takeDamage(amount) {
    this.hp -= amount;
    this.sprite.setTintFill(0xffffff);
    this.scene.time.delayedCall(70, () => this.sprite.active && this.sprite.clearTint());
    if (this.hp <= 0) this.destroy();
    return !this.alive;
  }

  destroy() {
    if (!this.alive) return;
    this.alive = false;
    this.sprite.destroy();
    this.shadow.destroy();
  }
};

MC.CountSwarm = class CountSwarm {
  constructor(scene) {
    const cfg = MC.Config.SWARM, coffin = MC.Config.COFFIN;
    this.scene = scene;
    this.maxHp = cfg.size;
    this.burstTime = cfg.burstTime;
    this.minis = [];
    for (let i = 0; i < cfg.size; i++) {
      const angle = Math.PI * 0.15 + i / (cfg.size - 1) * Math.PI * 0.7 + MC.Utils.rnd(-0.1, 0.1);
      this.minis.push(new MC.MiniCount(scene, coffin.x, coffin.y + 26, angle));
    }
    this.bubble = new MC.SpeechBubble(scene);
    scene.bubbles.push(this.bubble);
  }

  get alive() { return this.minis.filter(m => m.alive); }
  get hp() { return this.alive.length; }
  get risen() { return true; }
  get name() { return 'COUNT DRACULA (X' + this.hp + ')'; }

  say(text, seconds) { this.bubble.show(text, seconds); }

  update(dt) {
    const cfg = MC.Config.SWARM;
    this.burstTime -= dt;
    const alive = this.alive;
    const enraged = alive.length <= 3;
    const speed = this.burstTime > 0 ? cfg.speed * 1.6 : enraged ? cfg.enragedSpeed : cfg.speed;
    alive.forEach(m => m.update(dt, speed, this.burstTime <= 0));
    if (alive[0]) this.bubble.follow(alive[0].x, alive[0].bodyY - 16);
  }

  // null oppt
  hitAt(x, y) { return this.alive.find(m => m.contains(x, y)) || null; }

  hide() { this.minis.forEach(m => m.destroy()); this.bubble.hide(); }

  destroy() { this.hide(); this.bubble.destroy(); }
};

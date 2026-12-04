MC.EnemyShot = class EnemyShot {
  constructor(scene, x, y, angle, speed, texture) {
    this.scene = scene;
    this.x = x; this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 6;
    this.alive = true;
    this.sprite = scene.add.sprite(x, y, texture).setDepth(810);
  }

  update(dt) {
    this.life -= dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.move(dt);
    if (this.life <= 0) this.destroy();
    if (!this.alive) return;
    this.sprite.setPosition(Math.round(this.x), Math.round(this.y));
    const player = this.scene.player;
    if (player.canBeHitAt(this.x, this.y)) {
      this.destroy();
      this.scene.hurtPlayer();
    }
  }

  move() { /* overridden */ }

  destroy() {
    if (!this.alive) return;
    this.alive = false;
    this.sprite.destroy();
  }
};

MC.Bat = class Bat extends MC.EnemyShot {
  constructor(scene, x, y, angle, speed) {
    super(scene, x, y, angle, speed, 'bat');
    this.sprite.play('bat-flap');
  }
  move() {
    const A = MC.Config.ARENA;
    if (this.x < A.left || this.x > A.right || this.y < A.top - 8 || this.y > A.bottom) this.destroy();
  }
};

MC.Lawsuit = class Lawsuit extends MC.EnemyShot {
  constructor(scene, x, y, angle, speed) {
    super(scene, x, y, angle, speed, 'lawsuit');
    this.life = 7;
    this.bounces = 0;
  }
  move() {
    if (MC.Utils.bounceOffWalls(this, 5)) {
      this.bounces++;
      MC.sound.play('paper');
      if (this.bounces > 2) this.destroy();
    }
  }
};
// FFFFFFFFAAAAAAAAAAAAAAAAAAA STPD BOTTTLES
MC.Bottle = class Bottle extends MC.EnemyShot {
  constructor(scene, x, y, angle) {
    super(scene, x, y, angle, MC.Config.BOTTLE.speed, 'bottle');
    this.life = 7;
    this.bounces = 0;
  }
  move(dt) {
    this.sprite.rotation += dt * 9;
    if (!MC.Utils.bounceOffWalls(this, 5)) return;
    this.bounces++;
    MC.sound.play('clink');
    if (this.bounces > MC.Config.BOTTLE.maxBounces) this.shatter();
  }
  shatter() {
    const C = MC.Config.COLORS;
    MC.sound.play('shatter');
    this.scene.effects.burst(this.x, this.y, 10, [C.wine, C.red, C.white], 55, 0.4);
    this.destroy();
  }
};

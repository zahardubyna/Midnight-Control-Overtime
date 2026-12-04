MC.Garlic = class Garlic {
  constructor(scene, x, y, dirX, dirY) {
    const G = MC.Config.GARLIC;
    this.scene = scene;
    this.x = x; this.y = y;
    this.vx = dirX * G.speed; this.vy = dirY * G.speed;
    this.bounces = 0;
    this.life = G.lifetime;
    this.alive = true;
    this.sprite = scene.add.image(x, y, 'garlic').setDepth(800);
  }

  get damage() { return 1 + this.bounces; }

  update(dt) {
    const C = MC.Config.COLORS;
    this.life -= dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (this.bounces > 0 && Math.random() < 0.6) {
      this.scene.effects.trail(this.x, this.y, this.bounces > 2 ? C.brightRed : C.gold);
    }
    if (MC.Utils.bounceOffWalls(this, 3)) this.onWallHit();
    if (this.life <= 0) this.destroy();
    this.sprite.setPosition(Math.round(this.x), Math.round(this.y));
  }

  onWallHit() {
    const C = MC.Config.COLORS;
    if (this.bounces >= MC.Config.GARLIC.maxBounces) {
      this.scene.effects.burst(this.x, this.y, 5, [C.white, C.silver], 40, 0.3);
      MC.sound.play('hit');
      this.destroy();
      return;
    }
    this.addBounce();
    MC.sound.play('boing', this.bounces);
    this.scene.effects.burst(this.x, this.y, 4, [C.gold, C.cream], 50, 0.25);
    this.scene.effects.floater(this.x, this.y - 4, 'x' + this.damage, C.gold, 0.5);
  }

  addBounce() {
    if (this.bounces < MC.Config.GARLIC.maxBounces) this.bounces++;
    this.sprite.setTexture('garlic-glow');
  }

  reflect() {
    const speed = Math.hypot(this.vx, this.vy);
    const angle = Math.atan2(-this.vy, -this.vx) + MC.Utils.rnd(-0.5, 0.5);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.x += this.vx * 0.03;
    this.y += this.vy * 0.03;
    this.addBounce();
  }

  destroy() {
    if (!this.alive) return;
    this.alive = false;
    this.sprite.destroy();
  }
};

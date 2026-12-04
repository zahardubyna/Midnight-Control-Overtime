MC.TransformScene = class TransformScene extends Phaser.Scene {
  constructor() { super('Transform'); }

  create() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH, H = MC.Config.HEIGHT;
    this.controls = new MC.InputController(this);
    this.elapsed = 0;
    this.finished = false;
    this.add.rectangle(0, 0, W, H, 0x25155a).setOrigin(0);
    this.rays = this.add.graphics();
    this.sparkles = this.add.graphics();
    this.count = this.add.sprite(W / 2, 130, 'count-idle-south').setOrigin(0.5, 61 / 64);
    this.ball = this.add.sprite(W / 2, -20, 'ball', 0).setVisible(false);
    this.whiteout = this.add.rectangle(0, 0, W, H, 0xf0eeff, 0).setOrigin(0);

    const [l1, l2, l3, l4] = MC.Strings.transform;
    this.tremble = [
      MC.text(this, W / 2, 24, l1, { align: 'center', scale: 2, color: C.cream }),
      MC.text(this, W / 2, 44, l2, { align: 'center', scale: 2, color: C.cream }),
      MC.text(this, W / 2, 64, l3, { align: 'center', scale: 2, color: C.gold }),
    ];
    this.tremble.forEach(t => t.setVisible(false));
    this.theBall = MC.text(this, W / 2, 222, l4, { align: 'center', scale: 3, color: C.cream }).setVisible(false);

    MC.sound.play('sparkle');
    this.time.delayedCall(300, () => this.tremble.forEach(t => t.setVisible(true)));
    this.time.delayedCall(2600, () => MC.sound.play('sparkle'));
    this.time.delayedCall(4200, () => this.tweens.add({ targets: this.whiteout, fillAlpha: 1, duration: 400 }));
    this.time.delayedCall(4600, () => this.revealBall());
    this.time.delayedCall(7500, () => this.finish());
  }

  revealBall() {
    this.tremble.forEach(t => t.setVisible(false));
    this.count.setVisible(false);
    this.ball.setVisible(true);
    this.tweens.add({ targets: this.whiteout, fillAlpha: 0, duration: 400 });
    MC.sound.play('drop');
    this.tweens.chain({ targets: this.ball, tweens: [
      { y: 158, duration: 450, ease: 'Quad.easeIn' },
      { y: 144, duration: 160, ease: 'Quad.easeOut', yoyo: true },
      { y: 152, duration: 110, ease: 'Quad.easeOut', yoyo: true },
    ] });
    this.time.delayedCall(1000, () => this.theBall.setVisible(true));
  }

  update(time, delta) {
    const dt = delta / 1000;
    this.elapsed += dt;
    this.drawRays();
    this.drawSparkles();
    if (this.count.visible) {
      const dirs = ['south', 'east', 'north', 'west'];
      this.count.setTexture('count-idle-' + dirs[Math.floor(this.elapsed * 8) % 4], 0);
      this.count.y = 130 + Math.round(Math.sin(this.elapsed * 2) * 4) - Math.min(20, Math.round(this.elapsed * 4));
    }
    if (this.elapsed > 1 && this.controls.backPressed()) this.finish();
    this.controls.endFrame();
  }

  drawRays() {
    const g = this.rays, cx = MC.Config.WIDTH / 2, cy = 130;
    g.clear();
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8 + this.elapsed * 0.3;
      g.fillStyle(i % 2 ? 0x8d086b : 0xe08d86);
      g.fillTriangle(cx, cy, cx + Math.cos(a - 0.1) * 420, cy + Math.sin(a - 0.1) * 420, cx + Math.cos(a + 0.1) * 420, cy + Math.sin(a + 0.1) * 420);
    }
  }

  drawSparkles() {
    const g = this.sparkles, cx = MC.Config.WIDTH / 2, cy = 130, colors = [0xfaf4cc, 0xefca28, 0xf0eeff];
    g.clear();
    for (let i = 0; i < 40; i++) {
      const a = i * 2.4 + this.elapsed * (0.5 + (i % 5) * 0.2);
      const r = 30 + ((i * 37 + this.elapsed * 60) % 140);
      g.fillStyle(colors[i % 3]).fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.7), 2, 2);
    }
  }

  finish() {
    if (this.finished) return;
    this.finished = true;
    this.scene.start('Game', { form: MC.Config.FORMS.BALL });
  }
};

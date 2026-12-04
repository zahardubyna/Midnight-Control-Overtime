MC.ReportScene = class ReportScene extends Phaser.Scene {
  constructor() { super('Report'); }

  create() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH, H = MC.Config.HEIGHT;
    const run = MC.getRun(this);
    const grade = run.grade();
    this.controls = new MC.InputController(this);
    this.canLeave = false;
    MC.sound.music('calm');

    this.add.image(0, 0, 'bg-arena').setOrigin(0);
    this.add.rectangle(0, 0, W, H, C.night, 0.7).setOrigin(0);

    const pw = 240, ph = 236;
    const paper = this.add.container(W / 2 - pw / 2, H + 10);
    const g = this.add.graphics();
    g.fillStyle(0x000004).fillRect(-1, -1, pw + 2, ph + 2);
    g.fillStyle(C.cream).fillRect(0, 0, pw, ph);
    g.fillStyle(0xe1b677);
    for (let y = 40; y < ph - 8; y += 14) g.fillRect(8, y + 9, pw - 16, 1);
    paper.add(g);
    const ink = (x, y, text, color, opts = {}) => {
      const t = MC.text(this, x, y, text, Object.assign({ shadow: false, color }, opts));
      paper.add(t);
      return t;
    };
    ink(pw / 2, 8, 'MIDNIGHT CONTROL', C.red, { align: 'center' });
    ink(pw / 2, 19, 'OVERTIME REPORT', C.ink, { align: 'center', scale: 2 });

    const rows = [
      ['SHIFT TIME', MC.Utils.formatTime(run.time)],
      ['HITS TAKEN', String(run.hitsTaken)],
      ['RICOCHET DAMAGE', Math.round(run.ricochetShare * 100) + '%'],
      ['TIMES YOU DIED', String(run.playerDeaths)],
      ['TIMES HE DIED', run.countDeaths + ' (+ 1 BALL)'],
    ];
    this.tweens.add({ targets: paper, y: 18, duration: 500, ease: 'Cubic.easeOut' });
    rows.forEach(([label, value], i) => this.time.delayedCall(900 + i * 400, () => {
      MC.sound.play('pen');
      ink(12, 42 + i * 14, label, C.paperInk);
      ink(pw - 12, 42 + i * 14, value, C.ink, { align: 'right' });
    }));
    this.time.delayedCall(2700, () => {
      ink(12, 42 + 5 * 14, 'OVERTIME BONUS: NONE', C.red);
      ink(12, 128, 'SUPERVISOR SAYS:', C.paperInk);
      ink(12, 140, '"' + grade.remark + '"', 0x25155a, { maxWidth: pw - 70 });
    });
    this.time.delayedCall(3200, () => this.stampGrade(paper, pw, grade.letter));
    this.time.delayedCall(4000, () => {
      this.canLeave = true;
      const prompt = ink(pw / 2, ph - 14, 'CLICK TO CLOCK OUT', C.purple, { align: 'center' });
      this.time.addEvent({ delay: 500, loop: true, callback: () => prompt.setVisible(!prompt.visible) });
    });
    new MC.Crosshair(this);
  }

  stampGrade(paper, pw, letter) {
    const C = MC.Config.COLORS;
    const color = { S: C.gold, A: 0x5878a2, B: 0x3f1d47, C: 0xd7773c, D: C.brightRed }[letter];
    MC.sound.play('stamp');
    this.cameras.main.shake(150, 2.5 / MC.Config.WIDTH);
    const stamp = this.add.container(pw - 40, 170).setRotation(0.18).setScale(2.2);
    const g = this.add.graphics();
    g.fillStyle(color).fillRect(-26, -26, 52, 52);
    g.fillStyle(C.cream).fillRect(-23, -23, 46, 46);
    g.fillStyle(color).fillRect(-21, -21, 42, 42);
    stamp.add([g, MC.text(this, 0, -17, letter, { align: 'center', scale: 5, color: C.cream, shadow: false })]);
    paper.add(stamp);
    this.tweens.add({ targets: stamp, scale: 1, duration: 150, ease: 'Quad.easeIn' });
  }

  update() {
    if (this.canLeave && this.controls.confirmPressed()) this.scene.start('Outro');
    this.controls.endFrame();
  }
};

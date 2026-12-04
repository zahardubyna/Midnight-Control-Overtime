MC.IntroScene = class IntroScene extends Phaser.Scene {
  constructor() { super('Intro'); }

  create() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH, H = MC.Config.HEIGHT;
    this.controls = new MC.InputController(this);
    this.backgrounds = ['bg-title', 'bg-menu', 'bg-arena'];
    this.bg = this.add.image(0, 0, this.backgrounds[0]).setOrigin(0);
    this.add.rectangle(0, 0, W, H, C.night, 0.72).setOrigin(0);
    this.hint = MC.text(this, W / 2, 250, 'CLICK / SPACE - CONTINUE   ESC - SKIP', { align: 'center', color: C.grey });
    this.time.addEvent({ delay: 500, loop: true, callback: () => this.hint.setVisible(!this.hint.visible) });
    new MC.Crosshair(this);
    this.cameras.main.fadeIn(300, 16, 10, 19);
    this.starting = false;
    this.card = -1;
    this.nextCard();
  }

  nextCard() {
    this.card++;
    if (this.card >= MC.Strings.intro.length) { this.startGame(); return; }
    this.bg.setTexture(this.backgrounds[this.card]);
    this.fullText = MC.Strings.intro[this.card];
    this.shown = 0;
    this.cardTime = 0;
    this.label && this.label.destroy();
    this.label = MC.text(this, MC.Config.WIDTH / 2, 120, '', { align: 'center', color: MC.Config.COLORS.cream, maxWidth: 400 });
  }

  update(time, delta) {
    const dt = delta / 1000;
    this.cardTime += dt;
    const chars = Math.min(this.fullText.length, Math.floor(this.cardTime * 40));
    if (chars !== this.shown) { this.shown = chars; this.label.setText(this.fullText.slice(0, chars)); }
    const input = this.controls;
    if (input.backPressed()) this.startGame();
    else if (this.cardTime > 0.3 && input.confirmPressed()) { MC.sound.play('click'); this.nextCard(); }
    input.endFrame();
  }

  startGame() {
    if (this.starting) return;
    this.starting = true;
    MC.newRun(this);
    this.scene.start('Game', { form: 1 });
  }
};

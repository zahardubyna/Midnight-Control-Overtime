MC.TitleScene = class TitleScene extends Phaser.Scene {
  constructor() { super('Title'); }

  create() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH;
    this.add.image(0, 0, 'bg-title').setOrigin(0);
    this.eyelids = this.add.rectangle(381, 42, 13, 7, C.night).setOrigin(0).setVisible(false);
    this.time.addEvent({ delay: 3200, loop: true, callback: () => this.blink() });
    this.prompt = MC.text(this, W / 2, 252, MC.Strings.titlePrompt, { align: 'center' });
    this.time.addEvent({ delay: 500, loop: true, callback: () => this.prompt.setVisible(!this.prompt.visible) });
    new MC.Crosshair(this);
    this.cameras.main.fadeIn(300);

    this.leaving = false;
    this.ready = false;
    this.time.delayedCall(300, () => { this.ready = true; });
    this.input.keyboard.on('keydown', () => this.leave());
    this.input.on('pointerdown', () => this.leave());
    MC.sound.music('calm');
  }

  blink() {
    this.eyelids.setVisible(true);
    this.time.delayedCall(180, () => this.eyelids.setVisible(false));
  }

  leave() {
    if (this.leaving || !this.ready) return;
    this.leaving = true;
    MC.sound.unlock();
    MC.sound.play('select');
    MC.sound.music('calm');
    const cam = this.cameras.main;
    cam.pan(412, 212, 800, 'Cubic.easeIn');
    cam.zoomTo(1.45, 800, 'Cubic.easeIn');
    cam.fadeOut(800, 16, 10, 19);
    cam.once('camerafadeoutcomplete', () => this.scene.start('Menu', { fromTitle: true }));
  }
};

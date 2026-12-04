MC.OutroScene = class OutroScene extends Phaser.Scene {
  constructor() { super('Outro'); }

  create() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH;
    this.controls = new MC.InputController(this);
    this.canLeave = false;
    this.coffin = this.add.sprite(W / 2, 132, 'coffin', 0);
    this.time.delayedCall(1000, () => this.hop());
    this.time.delayedCall(1500, () => MC.text(this, W / 2, 180, "HE'LL BOUNCE BACK.", { align: 'center', scale: 2, color: C.brightRed }));
    this.time.delayedCall(2500, () => {
      MC.text(this, W / 2, 215, 'THANKS FOR PLAYING  -  MIDNIGHT CONTROL: OVERTIME!', { align: 'center', color: C.silver });
      const prompt = MC.text(this, W / 2, 240, 'CLICK TO RETURN TO THE TITLE', { align: 'center', color: C.grey });
      this.time.addEvent({ delay: 500, loop: true, callback: () => prompt.setVisible(!prompt.visible) });
      this.canLeave = true;
    });
    new MC.Crosshair(this);
  }

  hop() {
    const big = Math.random() < 0.5;
    this.tweens.add({
      targets: this.coffin, y: 132 - (big ? 8 : 3), duration: 100, yoyo: true, ease: 'Quad.easeOut',
      onYoyo: () => big && MC.sound.play('nail'),
      onComplete: () => this.time.delayedCall(MC.Utils.rnd(150, 700), () => this.hop()),
    });
  }

  update() {
    if (this.canLeave && this.controls.confirmPressed()) {
      this.registry.remove('run');
      this.scene.start('Title');
    }
    this.controls.endFrame();
  }
};

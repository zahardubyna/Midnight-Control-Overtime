MC.PauseScene = class PauseScene extends Phaser.Scene {
  constructor() { super('Pause'); }

  create() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH, H = MC.Config.HEIGHT;
    this.controls = new MC.InputController(this);
    this.add.rectangle(0, 0, W, H, C.night, 0.75).setOrigin(0);
    MC.text(this, W / 2, 100, 'COFFEE BREAK', { align: 'center', scale: 3, color: C.cream });
    MC.text(this, W / 2, 140, 'ESC - BACK TO WORK     Q - QUIT TO TITLE', { align: 'center', color: C.silver });
    MC.text(this, W / 2, 170, 'WASD MOVE / MOUSE AIM / CLICK SHOOT / SPACE OR RMB ROLL', { align: 'center', color: C.grey });
    new MC.Crosshair(this);
  }

  update() {
    const input = this.controls;
    if (input.pausePressed()) {
      this.scene.resume('Game');
      this.scene.stop();
    } else if (input.justDown('Q')) {
      this.scene.stop('Game');
      this.scene.start('Title');
    }
    input.endFrame();
  }
};

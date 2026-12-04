MC.BootScene = class BootScene extends Phaser.Scene {
  constructor() { super('Boot'); }

  preload() {
    MC.PixelFont.install(this);
    this.showProgressBar();
    this.load.on('loaderror', file => this.showError(file.src));

    for (const [key, path] of Object.entries(MC.Assets.images)) {
      this.load.image(key, path);
    }
    for (const [key, sheet] of Object.entries(MC.Assets.sheets)) {
      this.load.spritesheet(key, sheet.path, { frameWidth: sheet.w, frameHeight: sheet.h });
    }
  }

  create() {
    if (this.failed) return;
    this.createAnimations();
    this.scene.start('Title');
  }

  showProgressBar() {
    const { WIDTH, COLORS } = MC.Config;
    const bar = this.add.graphics();
    MC.text(this, WIDTH / 2, 120, 'LOADING...', { align: 'center', color: COLORS.silver });
    this.load.on('progress', value => {
      bar.clear();
      bar.fillStyle(COLORS.wine).fillRect(WIDTH / 2 - 60, 134, 120, 4);
      bar.fillStyle(COLORS.gold).fillRect(WIDTH / 2 - 60, 134, 120 * value, 4);
    });
  }

  showError(src) {
    this.failed = true;
    const { WIDTH, COLORS } = MC.Config;
    const hint = location.protocol === 'file:'
      ? 'OPEN THE GAME THROUGH A LOCAL SERVER - RUN run-local.bat'
      : 'COULD NOT LOAD ' + src;
    MC.text(this, WIDTH / 2, 160, hint, { align: 'center', color: COLORS.brightRed });
  }

  createAnimations() {
    const make = (key, sheet, frames, frameRate) => this.anims.create({
      key,
      frames: this.anims.generateFrameNumbers(sheet, { start: 0, end: frames - 1 }),
      frameRate,
      repeat: -1,
    });
    for (const dir of ['south', 'north', 'east', 'west']) {
      make('hero-idle-' + dir, 'hero-idle-' + dir, 2, 3);
      make('hero-run-' + dir, 'hero-run-' + dir, 4, 10);
      make('count-idle-' + dir, 'count-idle-' + dir, 2, 2.5);
      make('lawyer-idle-' + dir, 'lawyer-idle-' + dir, 2, 3);
    }
    make('bat-flap', 'bat', 2, 10);
  }
};

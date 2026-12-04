MC.MenuScene = class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }

  create(data) {
    this.layout = { textX: -56, itemX: -34, itemY: 14, itemGap: 18 };
    this.controls = new MC.InputController(this);
    this.background = this.add.image(0, 0, 'bg-menu').setOrigin(0);
    // vals handedd (#-#)
    this.paper = new MC.PaperSheet(this, 134, 150, 0.155);
    this.footer = MC.text(this, 330, 258, '', { align: 'center', color: MC.Config.COLORS.silver });
    new MC.Crosshair(this);
    this.events.once('shutdown', () => this.paper.destroy());

    this.page = 'main';
    this.selected = 0;
    this.marker = { progress: 0, tween: null };
    this.blinkOn = true;
    this.time.addEvent({ delay: 330, loop: true, callback: () => { this.blinkOn = !this.blinkOn; } });
    this.openPage('main', 0, true);
    this.playEntrance(data && data.fromTitle);
    MC.sound.music('calm');
  }

  playEntrance(fromTitle) {
    this.cameras.main.fadeIn(fromTitle ? 600 : 250, 16, 10, 19);
    const slide = { y: 14, alpha: 0 };
    this.tweens.add({ targets: slide, y: 0, duration: 700, ease: 'Cubic.easeOut' });
    this.tweens.add({ targets: slide, alpha: 1, delay: 250, duration: 400 });
    this.slide = slide;
  }

  items() {
    const { musicVolume, sfxVolume } = MC.sound;
    if (this.page === 'main') return ['START SHIFT', 'SETTINGS', 'CREDITS'];
    if (this.page === 'settings') return [`MUSIC < ${musicVolume * 10}% >`, `SOUND < ${sfxVolume * 10}% >`, 'BACK'];
    return ['BACK'];
  }

  itemY(i) {
    const creditsShift = this.page === 'credits' ? 42 : 0;
    return this.layout.itemY + i * this.layout.itemGap + creditsShift;
  }

  itemWidth(i) { return MC.PixelFont.width(this.items()[i]); }

  openPage(page, selected, silent = false) {
    if (!silent) MC.sound.play('click');
    this.page = page;
    const settings = page === 'settings';
    this.footer.setText(settings ? 'A/D OR CLICK - VOLUME.  ESC - BACK' : 'W/S OR MOUSE - CHOOSE.  ENTER/CLICK - OK');
    this.select(selected, true);
  }

  select(index, silent = false) {
    if (!silent && index !== this.selected) MC.sound.play('pen');
    this.selected = index;
    if (this.marker.tween) this.marker.tween.stop();
    this.marker.progress = 0;
    this.marker.tween = this.tweens.add({ targets: this.marker, progress: 1, duration: 180, ease: 'Cubic.easeOut' });
  }

  itemUnderPointer() {
    const pointer = this.input.activePointer;
    const p = this.paper.toPaper(pointer.x, pointer.y);
    const { itemX } = this.layout;
    return this.items().findIndex((_, i) => {
      const y = this.itemY(i);
      return p.y > y - 5 && p.y < y + 11 && p.x > itemX - 8 && p.x < itemX + this.itemWidth(i) + 8;
    });
  }

  update() {
    const input = this.controls;
    const count = this.items().length;
    if (input.upPressed()) this.select((this.selected + count - 1) % count);
    if (input.downPressed()) this.select((this.selected + 1) % count);

    const hovered = this.itemUnderPointer();
    if (input.pointerMoved && hovered >= 0 && hovered !== this.selected) this.select(hovered);

    let confirm = input.justDown('ENTER') || input.justDown('SPACE') || input.justDown('E');
    if (input.clicked && hovered >= 0) { this.select(hovered, true); confirm = true; }
    if (input.backPressed() && this.page !== 'main') this.openPage('main', 0);

    const onVolumeRow = this.page === 'settings' && this.selected < 2;
    if (onVolumeRow) this.changeVolume(input, confirm, hovered);
    else if (confirm) this.activate();

    this.draw();
    input.endFrame();
  }

  changeVolume(input, confirm, hovered) {
    let step = 0;
    if (input.leftPressed()) step = -1;
    if (input.rightPressed()) step = 1;
    if (!step && confirm) {
      const pointer = this.input.activePointer;
      const clickX = this.paper.toPaper(pointer.x, pointer.y).x;
      const middle = this.layout.itemX + this.itemWidth(this.selected) / 2;
      step = input.clicked && hovered >= 0 && clickX < middle ? -1 : 1;
    }
    if (!step) return;
    if (this.selected === 0) MC.sound.setMusicVolume(MC.sound.musicVolume + step);
    else MC.sound.setSfxVolume(MC.sound.sfxVolume + step);
    MC.sound.play('click');
  }

  activate() {
    MC.sound.play('select');
    const item = this.items()[this.selected];
    if (this.page === 'main') {
      if (item === 'START SHIFT') this.startShift();
      if (item === 'SETTINGS') this.openPage('settings', 0);
      if (item === 'CREDITS') this.openPage('credits', 0);
    } else {
      this.openPage('main', this.page === 'settings' ? 1 : 2);
    }
  }

  startShift() {
    this.cameras.main.fadeOut(300, 16, 10, 19);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('Intro'));
  }

  draw() {
    const { COLORS } = MC.Config;
    const { textX, itemX } = this.layout;
    const paper = this.paper;

    this.background.y = Math.round(this.slide.y);
    paper.setOffsetY(this.slide.y);
    paper.setAlpha(this.slide.alpha);
    paper.clear();

    if (this.page === 'credits') this.drawCredits();
    else MC.Strings.workOrder.forEach(line => paper.text(line.text, textX + line.indent, line.y, COLORS[line.color]));

    const k = this.marker.progress;
    const shift = Math.round(2 * k);
    this.items().forEach((item, i) => {
      const y = this.itemY(i);
      if (i !== this.selected) { paper.text(item, itemX, y, COLORS.paperInk); return; }
      paper.marker(itemX - 4, y, Math.round((this.itemWidth(i) + 8) * k), COLORS.gold, 0.6);
      paper.text(item, itemX + shift, y, COLORS.red);
      if (this.blinkOn) paper.text('>', itemX - 11 + shift, y, COLORS.red);
    });
    paper.refresh();
  }

  drawCredits() {
    const { COLORS } = MC.Config;
    const x = -50;
    let y = -50;
    this.paper.text('CREDITS', x, -62, COLORS.ink);
    for (const person of MC.Strings.credits) {
      person.name.forEach((line, i) => this.paper.text(line, x + (i ? 4 : 0), y + i * 9, COLORS.red));
      y += person.name.length * 9;
      person.role.forEach((line, i) => this.paper.text(line, x + 4, y + i * 9, COLORS.paperInk));
      y += person.role.length * 9 + 6;
    }
    this.paper.text('HARVEST JAM 2026', x, y + 2, COLORS.purple);
  }
};

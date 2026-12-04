MC.Crosshair = class Crosshair {
  constructor(scene) {
    this.scene = scene;
    this.sprite = scene.add.image(0, 0, 'crosshair').setDepth(5000).setScrollFactor(0);
    scene.events.on('update', this.update, this);
    scene.events.once('shutdown', () => scene.events.off('update', this.update, this));
  }
  update() {
    const p = this.scene.input.activePointer;
    this.sprite.setPosition(Math.round(p.x), Math.round(p.y));
  }
};

MC.Coffin = class Coffin {
  constructor(scene) {
    const c = MC.Config.COFFIN;
    this.scene = scene;
    this.x = c.x; this.y = c.y;
    this.sprite = scene.add.sprite(c.x, c.y, 'coffin', 0).setDepth(c.y + 20);
    this.glow = scene.add.rectangle(c.x, c.y - 2, 18, 32, MC.Config.COLORS.gold, 0).setDepth(c.y + 21);
    this.glowTween = null;
  }

  setOpen(open) {
    this.sprite.setFrame(open ? 1 : 0);
    if (open && !this.glowTween) {
      this.glowTween = this.scene.tweens.add({ targets: this.glow, fillAlpha: 0.25, duration: 300, yoyo: true, repeat: -1 });
    } else if (!open && this.glowTween) {
      this.glowTween.stop(); this.glowTween = null; this.glow.setFillStyle(MC.Config.COLORS.gold, 0);
    }
  }
};

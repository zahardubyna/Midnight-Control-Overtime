MC.Effects = class Effects {
  constructor(scene) {
    this.scene = scene;
    if (!scene.textures.exists('px')) {
      const g = scene.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xffffff).fillRect(0, 0, 1, 1).generateTexture('px', 1, 1).destroy();
    }
  }

  burst(x, y, count, colors, speed = 60, life = 0.5, gravity = 0) {
    const emitter = this.scene.add.particles(0, 0, 'px', {
      speed: { min: speed * 0.3, max: speed },
      angle: { min: 0, max: 360 },
      lifespan: { min: life * 500, max: life * 1000 },
      tint: colors,
      gravityY: gravity,
      emitting: false,
    }).setDepth(900);
    emitter.explode(count, x, y);
    this.scene.time.delayedCall(life * 1000 + 100, () => emitter.destroy());
  }

  trail(x, y, color, life = 0.18) {
    const dot = this.scene.add.image(Math.round(x), Math.round(y), 'px').setTint(color).setDepth(899);
    this.scene.tweens.add({ targets: dot, alpha: 0, duration: life * 1000, onComplete: () => dot.destroy() });
  }

  floater(x, y, text, color = MC.Config.COLORS.white, duration = 1.2) {
    const label = MC.text(this.scene, x, y, text, { align: 'center', color, depth: 950 });
    this.scene.tweens.add({ targets: label, y: y - duration * 14, duration: duration * 1000, onComplete: () => label.destroy() });
    this.scene.time.delayedCall(duration * 750, () => {
      if (label.active) this.scene.tweens.add({ targets: label, alpha: 0, duration: 60, yoyo: true, repeat: 3 });
    });
    return label;
  }

  shake(strength, duration = 200) {
    this.scene.cameras.main.shake(duration, strength / MC.Config.WIDTH);
  }

  flash(color = 0xe4080c, alpha = 0.25, duration = 120) {
    const r = this.scene.add.rectangle(0, 0, MC.Config.WIDTH, MC.Config.HEIGHT, color, alpha).setOrigin(0).setDepth(1500);
    this.scene.tweens.add({ targets: r, alpha: 0, duration, onComplete: () => r.destroy() });
  }
};

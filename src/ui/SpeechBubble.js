MC.SpeechBubble = class SpeechBubble {
  constructor(scene, opts = {}) {
    this.scene = scene;
    this.textColor = opts.textColor !== undefined ? opts.textColor : MC.Config.COLORS.ink;
    this.container = scene.add.container(0, 0).setDepth(1200).setVisible(false);
    this.box = scene.add.graphics();
    this.label = MC.text(scene, 4, 3, '', { color: this.textColor, shadow: false, maxWidth: 150 });
    this.container.add([this.box, this.label]);
    this.timeLeft = 0;
    this.anchor = { x: 0, y: 0 };
    this.allowed = true;
  }

  show(text, seconds) {
    this.label.setText(text);
    this.timeLeft = seconds;
    this.redraw();
    this.container.setVisible(this.allowed);
  }

  redraw() {
    const w = Math.ceil(this.label.textWidth) + 8, h = Math.ceil(this.label.textHeight) + 6;
    this.w = w; this.h = h;
    this.box.clear();
    this.box.fillStyle(0x000004).fillRect(-1, -1, w + 2, h + 2);
    this.box.fillStyle(MC.Config.COLORS.white).fillRect(0, 0, w, h);
  }

  follow(x, y) {
    this.anchor = { x, y };
    if (!this.w) return;
    const bx = Math.round(MC.Utils.clamp(x - this.w / 2, 4, MC.Config.WIDTH - this.w - 4));
    const by = Math.round(MC.Utils.clamp(y - this.h, MC.Config.HUD_HEIGHT + 2, MC.Config.HEIGHT - this.h - 4));
    this.container.setPosition(bx, by);
  }

  setVisible(v) { this.allowed = v; this.container.setVisible(v && this.timeLeft > 0); }

  update(dt) {
    if (this.timeLeft <= 0) return;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) this.container.setVisible(false);
  }

  hide() { this.timeLeft = 0; this.container.setVisible(false); }

  destroy() { this.container.destroy(); }
};

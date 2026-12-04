// Text on the tilted clipboard. Rotating a texture makes pixel text unreadable,
// so every pixel is placed by hand with a small shear instead.
MC.PaperSheet = class PaperSheet {
  constructor(scene, centerX, centerY, tilt) {
    this.size = { w: 200, h: 200 };
    this.origin = { x: 100, y: 100 };
    this.center = { x: centerX, y: centerY };
    this.tilt = tilt;

    this.texture = scene.textures.createCanvas('paper-sheet-' + Date.now(), this.size.w, this.size.h);
    this.ctx = this.texture.getContext();
    this.image = scene.add.image(centerX - this.origin.x, centerY - this.origin.y, this.texture).setOrigin(0);
  }

  setOffsetY(dy) { this.image.y = Math.round(this.center.y - this.origin.y + dy); this.offsetY = dy; }
  setAlpha(a) { this.image.setAlpha(a); }

  clear() { this.ctx.clearRect(0, 0, this.size.w, this.size.h); }
  refresh() { this.texture.refresh(); }

  toCanvas(x, y) {
    return {
      x: Math.round(this.origin.x + x + y * this.tilt),
      y: Math.round(this.origin.y + y - x * this.tilt),
    };
  }

  // screen point -> paper coordinates
  toPaper(screenX, screenY) {
    const dx = screenX - this.center.x;
    const dy = screenY - this.center.y - (this.offsetY || 0);
    const y = (dy + dx * this.tilt) / (1 + this.tilt * this.tilt);
    return { x: dx - y * this.tilt, y };
  }

  pixel(x, y, color) {
    const p = this.toCanvas(x, y);
    this.ctx.fillStyle = color;
    this.ctx.fillRect(p.x, p.y, 1, 1);
  }

  text(str, x, y, color) {
    const css = '#' + color.toString(16).padStart(6, '0');
    String(str).toUpperCase().split('').forEach((ch, i) => {
      const glyph = MC.PixelFont.glyphs[ch] || MC.PixelFont.glyphs['?'];
      glyph.forEach((row, gy) => {
        for (let gx = 0; gx < 5; gx++) {
          if (row[gx] === '#') this.pixel(x + i * 6 + gx, y + gy, css);
        }
      });
    });
  }

  marker(x, y, width, color, alpha) {
    const css = 'rgba(' + [(color >> 16) & 255, (color >> 8) & 255, color & 255, alpha].join(',') + ')';
    for (let yy = -2; yy <= 8; yy++) {
      const inset = (yy === -2 || yy === 8) ? 2 : 0;
      for (let xx = inset; xx < width - inset; xx++) this.pixel(x + xx, y + yy, css);
    }
  }

  destroy() { this.image.destroy(); this.texture.destroy(); }
};

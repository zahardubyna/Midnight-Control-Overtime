MC.CountBall = class CountBall {
  constructor(scene) {
    const cfg = MC.Config.BALL;
    this.scene = scene;
    this.x = 240; this.y = 190;
    this.vx = (Math.random() < 0.5 ? -1 : 1) * 110;
    this.vy = 50;
    this.r = cfg.radius;
    this.time = 0;
    this.squash = 0;
    this.hintTimer = 0;
    this.shadow = MC.Arena.addShadow(scene, 20);
    this.sprite = scene.add.sprite(this.x, this.y, 'ball', 0);
    this.bubble = new MC.SpeechBubble(scene);
    scene.bubbles.push(this.bubble);
  }

  say(text, seconds) { this.bubble.show(text, seconds); }

  pushedBy(garlic) {
    const speed = Math.hypot(garlic.vx, garlic.vy);
    const force = 55 + 32 * garlic.bounces;
    this.vx += garlic.vx / speed * force;
    this.vy += garlic.vy / speed * force;
    this.squash = 0.15;
    MC.sound.play('boing', 2 + garlic.bounces);
    if (garlic.bounces) this.scene.effects.floater(this.x, this.y - 18, MC.Utils.pick(MC.Strings.count.ballHit), MC.Config.COLORS.gold, 0.6);
  }

  update(dt) {
    const cfg = MC.Config.BALL;
    const coffin = MC.Config.COFFIN;
    this.time += dt;
    this.squash = Math.max(0, this.squash - dt);
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (MC.Utils.bounceOffWalls(this, this.r)) { this.squash = 0.12; MC.sound.play('boing', 1); }
    this.limitSpeed(dt);

    const toCoffin = MC.Utils.dist(this.x, this.y, coffin.x, coffin.y);
    const settled = this.time > 1.5;
    if (settled && toCoffin < cfg.pullRadius) {
      this.vx += (coffin.x - this.x) * 3 * dt;
      this.vy += (coffin.y - this.y) * 3 * dt;
    }
    if (settled && toCoffin < cfg.captureRadius) return true;

    this.hintTimer += dt;
    if (this.hintTimer > 14) {
      this.hintTimer = 0;
      this.scene.effects.floater(coffin.x, coffin.y - 30, 'SHOOT HIM INTO THE COFFIN!', MC.Config.COLORS.gold, 2.2);
    }
    if (this.scene.player.canBeHitAt(this.x, this.y, this.r + 4)) this.scene.hurtPlayer();
    this.updateSprite();
    return false;
  }

  limitSpeed(dt) {
    const cfg = MC.Config.BALL;
    let speed = Math.hypot(this.vx, this.vy);
    if (speed > cfg.cruiseSpeed) {
      const k = Math.max(cfg.cruiseSpeed, speed - 70 * dt) / speed;
      this.vx *= k; this.vy *= k;
    }
    if (speed < cfg.minSpeed) {
      if (!speed) { this.vx = cfg.minSpeed; this.vy = 0; } else { this.vx *= cfg.minSpeed / speed; this.vy *= cfg.minSpeed / speed; }
    }
    speed = Math.hypot(this.vx, this.vy);
    if (speed > cfg.maxSpeed) { this.vx *= cfg.maxSpeed / speed; this.vy *= cfg.maxSpeed / speed; }
  }

  updateSprite() {
    const squashed = this.squash > 0;
    this.sprite.setFrame(squashed ? 1 : 0);
    this.sprite.setPosition(Math.round(this.x), Math.round(this.y) + (squashed ? 2 : 0)).setDepth(this.y + this.r);
    this.shadow.setPosition(Math.round(this.x), Math.round(this.y + this.r)).setDepth(this.y + this.r - 0.5);
    this.bubble.follow(this.x, this.y - 18);
  }

  hide() { this.sprite.setVisible(false); this.shadow.setVisible(false); this.bubble.hide(); }

  destroy() { this.sprite.destroy(); this.shadow.destroy(); this.bubble.destroy(); }
};

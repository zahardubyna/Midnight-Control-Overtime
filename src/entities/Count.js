MC.Count = class Count {
  constructor(scene, form) {
    const cfg = MC.Config.COUNT;
    this.scene = scene;
    this.form = form;
    this.x = MC.Config.COFFIN.x;
    this.y = MC.Config.COFFIN.y + 30;
    this.maxHp = cfg.hp[form];
    this.hp = this.maxHp;
    this.time = 0;
    this.attackTimer = 1.6;
    this.attackCount = 0;
    this.target = { x: 240, y: 150 };
    this.riseTime = cfg.riseTime;
    this.facing = 'south';
    this.shadow = MC.Arena.addShadow(scene, 26);
    this.sprite = scene.add.sprite(this.x, this.y, 'count-idle-south').setOrigin(0.5, 61 / 64);
    this.sprite.play('count-idle-south');
    this.bubble = new MC.SpeechBubble(scene);
    scene.bubbles.push(this.bubble);
  }

  get name() { return 'COUNT DRACULA (TWICE DIVORCED)'; }

  get risen() { return this.riseTime <= 0; }

  contains(px, py, pad = 0) {
    return px > this.x - 11 - pad && px < this.x + 11 + pad && py > this.y - 46 - pad && py < this.y - 2 + pad;
  }

  say(text, seconds) { this.bubble.show(text, seconds); }

  update(dt) {
    const player = this.scene.player;
    this.time += dt;
    this.facing = MC.Utils.dir4(player.x - this.x, player.y - this.y);
    if (!this.risen) {
      this.riseTime -= dt;
    } else if (this.form === 1) {
      this.wander(dt);
      this.attackForm1(dt);
    } else {
      this.swayBehindLawyer();
      this.attackForm2(dt);
    }
    if (this.risen && player.canBeHitAt(this.x, this.y - 24, 14)) {
      if (this.contains(player.x, player.y - 10, 2)) this.scene.hurtPlayer();
    }
    this.updateSprite();
  }

  wander(dt) {
    const speed = MC.Config.COUNT.wanderSpeed;
    if (MC.Utils.dist(this.x, this.y, this.target.x, this.target.y) < 4) {
      this.target = { x: MC.Utils.rnd(90, 390), y: MC.Utils.rnd(130, 185) };
    }
    const len = MC.Utils.dist(this.x, this.y, this.target.x, this.target.y) || 1;
    this.x += (this.target.x - this.x) / len * speed * dt;
    this.y += (this.target.y - this.y) / len * speed * dt;
  }

  swayBehindLawyer() {
    this.x = MC.Config.COFFIN.x + Math.sin(this.time * 0.6) * 120;
    this.y = MC.Config.COFFIN.y + 34 + Math.sin(this.time * 1.1) * 10;
  }

  angleToPlayer() {
    const p = this.scene.player;
    return Math.atan2(p.y - 12 - (this.y - 30), p.x - this.x);
  }

  attackForm1(dt) {
    this.attackTimer -= dt;
    if (this.attackTimer > 0) return;
    this.attackCount++;
    if (this.attackCount % MC.Config.BOTTLE.everyNthAttack === 2) {
      const a = this.angleToPlayer();
      const { perThrow, spread } = MC.Config.BOTTLE;
      for (let i = 0; i < perThrow; i++) this.scene.spawnBottle(this.x, this.y - 30, a + (i - (perThrow - 1) / 2) * spread);
      this.attackTimer = 1.6;
      MC.sound.play('shoot');
      return;
    }
    if (this.attackCount % 3 === 0) {
      for (let i = 0; i < 10; i++) this.scene.spawnBat(this.x, this.y - 30, i / 10 * Math.PI * 2 + this.time, 62);
      this.attackTimer = 1.8;
    } else {
      const a = this.angleToPlayer();
      for (let i = -2; i <= 2; i++) this.scene.spawnBat(this.x, this.y - 30, a + i * 0.24, 82);
      this.attackTimer = 1.4;
    }
    MC.sound.play('bat');
  }

  attackForm2(dt) {
    this.attackTimer -= dt;
    if (this.attackTimer > 0) return;
    const a = this.angleToPlayer();
    for (let i = -1; i <= 1; i++) this.scene.spawnBat(this.x, this.y - 30, a + i * 0.3, 75);
    this.attackTimer = 3.0;
    MC.sound.play('bat');
  }

  takeDamage(amount) {
    this.hp -= amount;
    this.sprite.setTintFill(0xffffff);
    this.scene.time.delayedCall(80, () => this.sprite.active && this.sprite.clearTint());
    return this.hp <= 0;
  }

  updateSprite() {
    const anim = 'count-idle-' + this.facing;
    if (this.sprite.anims.getName() !== anim) this.sprite.play(anim, true);
    this.sprite.setPosition(Math.round(this.x), Math.round(this.y)).setDepth(this.y);
    this.shadow.setPosition(Math.round(this.x), Math.round(this.y)).setDepth(this.y - 0.5);
    if (!this.risen) {
      const shown = Math.round(64 * MC.Utils.clamp(1 - this.riseTime / MC.Config.COUNT.riseTime, 0, 1));
      this.sprite.setCrop(0, 0, 48, shown);
      this.sprite.y = Math.round(this.y) + 64 - shown;
    } else {
      this.sprite.setCrop();
    }
    this.bubble.follow(this.x, this.y - 66);
    this.bubble.setVisible(this.risen);
  }

  hide() { this.sprite.setVisible(false); this.shadow.setVisible(false); this.bubble.hide(); }

  destroy() { this.sprite.destroy(); this.shadow.destroy(); this.bubble.destroy(); }
};

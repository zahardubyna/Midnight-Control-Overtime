MC.GameScene = class GameScene extends Phaser.Scene {
  constructor() { super('Game'); }

  create(data) {
    this.form = (data && data.form) || MC.Config.FORMS.COUNT;
    this.run = MC.getRun(this);
    this.controls = new MC.InputController(this);
    this.effects = new MC.Effects(this);
    this.bubbles = [];
    this.garlics = [];
    this.enemyShots = [];
    this.count = null;
    this.lawyer = null;
    this.swarm = null;
    this.ball = null;

    MC.Arena.create(this);
    this.coffin = new MC.Coffin(this);
    this.run.tombs.forEach(t => new MC.Tombstone(this, t.x, t.y, t.epitaph, false));
    this.player = new MC.Player(this, 240, 236);
    this.hud = new MC.Hud(this);
    new MC.Crosshair(this);

    this.state = 'play';
    this.startForm(this.form, { first: true });
    if (this.form === MC.Config.FORMS.COUNT && !this.run.tipsShown) this.showTips();

    this.cameras.main.fadeIn(300, 16, 10, 19);
    const onBlur = () => { if (this.state === 'play' && this.scene.isActive()) this.pauseGame(); };
    this.game.events.on('blur', onBlur);
    this.events.once('shutdown', () => this.game.events.off('blur', onBlur));
  }

  startForm(form, { first = false, respawn = false } = {}) {
    const FORMS = MC.Config.FORMS, lines = MC.Strings.count;
    this.form = form;
    this.coffin.setOpen(form === FORMS.BALL);

    if (form === FORMS.BALL) {
      this.ball = new MC.CountBall(this);
      this.ball.say(lines.ballIntro, 3);
      MC.sound.music('boss2');
      return;
    }

    if (form === FORMS.SWARM) {
      this.swarm = new MC.CountSwarm(this);
      this.swarm.say(respawn ? MC.Utils.pick(lines.afterPlayerDeath) : lines.swarmIntro, 3);
      this.coffin.setOpen(true);
      this.time.delayedCall(900, () => this.form === FORMS.SWARM && this.coffin.setOpen(false));
      MC.sound.play('poof');
      MC.sound.music('boss2');
      return;
    }

    this.count = new MC.Count(this, form);
    if (respawn) {
      this.count.riseTime = 0.6;
      this.count.say(MC.Utils.pick(lines.afterPlayerDeath), 2.2);
    } else if (form === FORMS.COUNT) {
      this.count.say(first ? lines.firstGreeting : MC.Utils.pick(lines.form1Again), 3.2);
    } else {
      this.count.say(lines.form2Intro, 3.4);
    }
    if (form === FORMS.LAWYER) this.lawyer = new MC.Lawyer(this, this.count);
    MC.sound.music('boss');
  }

  get boss() { return this.count || this.swarm; }

  clearForm() {
    [this.count, this.lawyer, this.swarm, this.ball].forEach(e => e && e.destroy());
    this.count = this.lawyer = this.swarm = this.ball = null;
    this.bubbles = this.bubbles.filter(b => b.container.active);
    this.clearProjectiles();
  }

  clearProjectiles() {
    this.garlics.forEach(g => g.destroy());
    this.enemyShots.forEach(s => s.destroy());
    this.garlics = [];
    this.enemyShots = [];
  }

  spawnGarlic(x, y, dx, dy) { this.garlics.push(new MC.Garlic(this, x, y, dx, dy)); }
  spawnBat(x, y, angle, speed) { this.enemyShots.push(new MC.Bat(this, x, y, angle, speed)); }
  spawnLawsuit(x, y, angle, speed) { this.enemyShots.push(new MC.Lawsuit(this, x, y, angle, speed)); }
  spawnBottle(x, y, angle) { this.enemyShots.push(new MC.Bottle(this, x, y, angle)); }

  update(time, delta) {
    const dt = Math.min(delta / 1000, 1 / 30);
    this.bubbles.forEach(b => b.update(dt));

    if (this.state === 'play') {
      this.run.time += dt;
      this.player.update(dt, this.controls);
      this.updateGarlic(dt);
      if (this.count) this.count.update(dt);
      if (this.lawyer) this.lawyer.update(dt);
      if (this.swarm) this.swarm.update(dt);
      if (this.ball && this.ball.update(dt)) this.startWin();
      this.enemyShots.forEach(s => s.update(dt));
      this.enemyShots = this.enemyShots.filter(s => s.alive);
      if (this.controls.pausePressed()) this.pauseGame();
    } else if (this.state === 'winDone' && this.controls.confirmPressed()) {
      this.scene.start('Report');
    }

    this.hud.update(this.player, this.boss, this.ball, this.run);
    this.controls.endFrame();
  }

  updateGarlic(dt) {
    const C = MC.Config.COLORS;
    for (const g of this.garlics) {
      g.update(dt);
      if (!g.alive) continue;

      if (this.lawyer && this.lawyer.blocks(g.x, g.y)) this.lawyer.onGarlicBlocked(g);

      if (this.count && this.count.risen && this.count.contains(g.x, g.y)) {
        this.garlicHit(g);
        if (this.count.takeDamage(g.damage)) { this.countDefeated(this.count.x, this.count.y - 30); return; }
        continue;
      }

      const mini = this.swarm && this.swarm.hitAt(g.x, g.y);
      if (mini) {
        this.garlicHit(g);
        if (mini.takeDamage(g.damage) && this.miniDefeated(mini)) return;
        continue;
      }

      if (this.ball && MC.Utils.dist(g.x, g.y, this.ball.x, this.ball.y) < this.ball.r + 3) {
        this.ball.pushedBy(g);
        this.run.addDamage(1, g.bounces > 0);
        this.effects.burst(g.x, g.y, 5, [C.white, C.gold], 50, 0.3);
        g.destroy();
      }
    }
    this.garlics = this.garlics.filter(g => g.alive);
  }

  garlicHit(g) {
    const C = MC.Config.COLORS, dmg = g.damage;
    this.run.addDamage(dmg, g.bounces > 0);
    MC.sound.play('hit');
    this.effects.burst(g.x, g.y, 4 + g.bounces * 2, [C.white, C.silver, C.gold], 50 + g.bounces * 15, 0.35);
    this.effects.floater(g.x + MC.Utils.rnd(-4, 4), g.y - 6, '-' + dmg, g.bounces ? C.gold : C.white, 0.6);
    if (g.bounces >= 2) this.effects.shake(2, 100);
    g.destroy();
  }

  miniDefeated(mini) {
    const C = MC.Config.COLORS, lines = MC.Strings.count;
    const left = this.swarm.hp;
    this.run.countDeaths++;
    MC.sound.play('squeak');
    this.effects.burst(mini.x, mini.bodyY, 14, [C.white, C.red, C.wine], 70, 0.5);
    if (left === 0) {
      this.countDefeated(mini.x, mini.bodyY);
      return true;
    }
    this.swarm.say(left === 1 ? lines.swarmLast : MC.Utils.pick(lines.swarmLosses), 1.6);
    return false;
  }

  hurtPlayer() {
    if (this.state !== 'play' || !this.player.takeHit()) return;
    const C = MC.Config.COLORS;
    this.run.hitsTaken++;
    MC.sound.play('hurt');
    this.effects.shake(4);
    this.effects.flash();
    this.effects.burst(this.player.x, this.player.y - 12, 10, [C.brightRed, C.white, C.red], 70, 0.5);
    if (this.player.hp <= 0) this.playerDied();
  }

  playerDied() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH, H = MC.Config.HEIGHT, A = MC.Config.ARENA;
    this.state = 'dead';
    this.run.playerDeaths++;
    MC.sound.play('sad');
    const x = MC.Utils.clamp(this.player.x, A.left + 10, A.right - 10);
    const y = MC.Utils.clamp(this.player.y, A.top + 16, A.bottom - 2);
    const epitaph = MC.Utils.pick(MC.Strings.epitaphs);
    this.run.tombs.push({ x, y, epitaph });
    new MC.Tombstone(this, x, y, epitaph, true);
    this.player.hide();

    const overlay = this.add.rectangle(0, 0, W, H, C.wine, 0).setOrigin(0).setDepth(1900);
    this.tweens.add({ targets: overlay, fillAlpha: 0.5, duration: 500 });
    const title = MC.text(this, W / 2, 100, 'YOU DIED. ON THE CLOCK.', { align: 'center', scale: 2, color: C.cream, depth: 1950 });
    const sub = MC.text(this, W / 2, 124, 'BUT YOU BOUNCE BACK TOO...', { align: 'center', color: C.gold, depth: 1950 }).setVisible(false);
    this.time.delayedCall(800, () => sub.setVisible(true));
    this.time.delayedCall(2400, () => {
      [overlay, title, sub].forEach(o => o.destroy());
      this.respawn();
    });
  }

  respawn() {
    const form = this.form;
    this.clearForm();
    this.player.destroy();
    this.player = new MC.Player(this, 240, 236);
    this.player.invuln = MC.Config.PLAYER.respawnInvuln;
    this.startForm(form, { respawn: form !== MC.Config.FORMS.BALL });
    this.state = 'play';
  }

  countDefeated(x, y) {
    const C = MC.Config.COLORS, FORMS = MC.Config.FORMS;
    this.state = 'bounce';
    if (this.form !== FORMS.SWARM) this.run.countDeaths++;
    MC.sound.play('poof');
    this.effects.shake(5, 300);
    this.effects.burst(x, y, 40, [C.white, C.silver, C.red, C.gold, C.wine], 110, 0.9, 60);
    this.clearProjectiles();
    this.time.delayedCall(600, () => [this.count, this.lawyer, this.swarm].forEach(e => e && e.hide()));
    let card = null;
    this.time.delayedCall(700, () => { card = MC.BounceCard.show(this, this.run.countDeaths + 1); });
    this.time.delayedCall(3000, () => {
      if (card) card.destroy();
      if (this.form < FORMS.SWARM) {
        const next = this.form + 1;
        this.clearForm();
        this.startForm(next);
        this.state = 'play';
      } else {
        MC.sound.music('none');
        this.scene.start('Transform');
      }
    });
  }

  startWin() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH, coffin = MC.Config.COFFIN;
    this.state = 'win';
    MC.sound.music('none');
    MC.sound.play('drop');
    this.clearProjectiles();
    const ball = this.ball;
    ball.bubble.hide();
    this.tweens.add({ targets: ball.sprite, x: coffin.x, y: coffin.y, scale: 0.4, duration: 850, ease: 'Cubic.easeIn', onComplete: () => ball.hide() });
    ball.shadow.setVisible(false);

    this.time.delayedCall(1000, () => { MC.sound.play('slam'); this.effects.shake(4); this.coffin.setOpen(false); });
    [1600, 2000, 2400].forEach(ms => this.time.delayedCall(ms, () => {
      MC.sound.play('nail');
      this.effects.shake(1.5, 100);
      this.effects.burst(coffin.x + MC.Utils.rnd(-6, 6), coffin.y + MC.Utils.rnd(-10, 10), 6, [C.gold, C.white], 40, 0.3);
    }));
    this.time.delayedCall(3000, () => this.showPestRemovedStamp());
    this.time.delayedCall(5500, () => {
      this.state = 'winDone';
      const prompt = MC.text(this, W / 2, 200, 'CLICK TO FILE YOUR OVERTIME REPORT', { align: 'center', color: C.cream, depth: 3000 });
      this.time.addEvent({ delay: 500, loop: true, callback: () => prompt.setVisible(!prompt.visible) });
    });
    this.time.delayedCall(9000, () => { if (this.state === 'winDone') this.scene.start('Report'); });
  }

  showPestRemovedStamp() {
    const C = MC.Config.COLORS;
    MC.sound.play('stamp');
    this.effects.shake(4);
    const stamp = this.add.container(MC.Config.WIDTH / 2, 120).setDepth(2800).setRotation(-0.12).setScale(2);
    const g = this.add.graphics();
    g.fillStyle(C.brightRed).fillRect(-130, -24, 260, 48);
    g.fillStyle(C.cream).fillRect(-126, -20, 252, 40);
    g.fillStyle(C.brightRed).fillRect(-122, -16, 244, 32);
    stamp.add([g, MC.text(this, 0, -10, 'PEST REMOVED', { align: 'center', scale: 3, color: C.cream, shadow: false })]);
    this.tweens.add({ targets: stamp, scale: 1, duration: 150, ease: 'Quad.easeIn' });
  }

  showTips() {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH;
    this.run.tipsShown = true;
    const tips = [
      MC.text(this, W / 2, 240, MC.Strings.tips[0], { align: 'center', color: C.cream, depth: 2000 }),
      MC.text(this, W / 2, 250, MC.Strings.tips[1], { align: 'center', color: C.gold, depth: 2000 }),
    ];
    this.time.delayedCall(6000, () => this.tweens.add({ targets: tips, alpha: 0, duration: 80, yoyo: true, repeat: 4,
      onComplete: () => tips.forEach(t => t.destroy()) }));
  }

  pauseGame() {
    this.scene.launch('Pause');
    this.scene.pause();
  }
};

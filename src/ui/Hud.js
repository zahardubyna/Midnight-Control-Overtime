MC.Hud = class Hud {
  constructor(scene) {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH;
    this.scene = scene;
    this.hearts = [0, 1, 2].map(i => scene.add.sprite(6 + i * 9, 7, 'heart', 0).setOrigin(0).setDepth(2000));
    this.bossName = MC.text(scene, W / 2, 3, 'COUNT DRACULA (TWICE DIVORCED)', { align: 'center', color: C.pink, depth: 2000 });
    this.bar = scene.add.graphics().setDepth(2000);
    this.ballHint = MC.text(scene, W / 2, 7, 'THE BALL - INVULNERABLE. PUSH IT HOME.', { align: 'center', color: C.gold, depth: 2000 });
    this.countDeaths = MC.text(scene, W - 6, 3, '', { align: 'right', color: C.silver, depth: 2000 });
    this.playerDeaths = MC.text(scene, W - 6, 12, '', { align: 'right', color: C.rose, depth: 2000 });
  }

  update(player, boss, ball, run) {
    this.hearts.forEach((h, i) => h.setFrame(i < player.hp ? 0 : 1));
    const showBoss = !!boss && boss.risen;
    this.bossName.setVisible(showBoss);
    if (showBoss) this.bossName.setText(boss.name);
    this.ballHint.setVisible(!!ball);
    this.bar.clear();
    if (showBoss) {
      const w = 180, x = MC.Config.WIDTH / 2 - w / 2;
      this.bar.fillStyle(0x000004).fillRect(x - 1, 12, w + 2, 6);
      this.bar.fillStyle(MC.Config.COLORS.wine).fillRect(x, 13, w, 4);
      this.bar.fillStyle(MC.Config.COLORS.brightRed).fillRect(x, 13, Math.round(w * MC.Utils.clamp(boss.hp / boss.maxHp, 0, 1)), 4);
    }
    this.countDeaths.setText('COUNT DEATHS: ' + run.countDeaths);
    this.playerDeaths.setText('YOUR DEATHS: ' + run.playerDeaths);
  }
};

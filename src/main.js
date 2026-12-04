MC.sound = new MC.SoundManager();

MC.game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: MC.Config.WIDTH,
  height: MC.Config.HEIGHT,
  backgroundColor: '#100a13',
  pixelArt: true,
  roundPixels: true,
  audio: { noAudio: true },
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [
    MC.BootScene, MC.TitleScene, MC.MenuScene, MC.IntroScene, MC.GameScene,
    MC.PauseScene, MC.TransformScene, MC.ReportScene, MC.OutroScene,
  ],
});

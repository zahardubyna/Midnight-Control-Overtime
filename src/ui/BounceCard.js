MC.BounceCard = {
  show(scene, attempt) {
    const C = MC.Config.COLORS, W = MC.Config.WIDTH;
    const card = scene.add.container(W / 2, -60).setDepth(2500);
    const bg = scene.add.graphics();
    bg.fillStyle(0x000004).fillRect(-160, -2, 320, 52);
    bg.fillStyle(C.red).fillRect(-158, 0, 316, 48);
    bg.fillStyle(C.wine).fillRect(-158, 44, 316, 4);
    const title = MC.text(scene, 0, 8, 'HE BOUNCED BACK!', { align: 'center', scale: 3, color: C.cream });
    const sub = MC.text(scene, 0, 34, '(ATTEMPT ' + attempt + ')', { align: 'center', color: C.gold });
    card.add([bg, title, sub]);
    scene.tweens.add({ targets: card, y: 90, duration: 220, ease: 'Back.easeOut' });
    return card;
  },
};

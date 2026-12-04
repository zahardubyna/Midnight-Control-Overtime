MC.Tombstone = class Tombstone {
  constructor(scene, x, y, epitaph, showEpitaph) {
    this.sprite = scene.add.image(x, y, 'tomb').setOrigin(0.5, 11 / 12).setDepth(y);
    if (showEpitaph) {
      const bubble = new MC.SpeechBubble(scene, { textColor: 0x32323f });
      bubble.show(epitaph, 3.5);
      bubble.follow(x, y - 16);
      scene.bubbles.push(bubble);
    }
  }
};

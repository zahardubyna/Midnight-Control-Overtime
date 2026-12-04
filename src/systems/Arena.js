MC.Arena = {
  create(scene) {
    return scene.add.image(0, 0, 'bg-arena').setOrigin(0).setDepth(-1000);
  },
  clampToFloor(obj, marginX = 7, marginTop = 10, marginBottom = 2) {
    const A = MC.Config.ARENA;
    obj.x = MC.Utils.clamp(obj.x, A.left + marginX, A.right - marginX);
    obj.y = MC.Utils.clamp(obj.y, A.top + marginTop, A.bottom - marginBottom);
  },
  depthFor(feetY) { return feetY; },
  addShadow(scene, width) {
    return scene.add.ellipse(0, 0, width, 4, 0x100a13, 0.45);
  },
};

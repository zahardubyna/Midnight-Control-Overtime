MC.InputController = class InputController {
  constructor(scene) {
    this.scene = scene;
    this.keys = scene.input.keyboard.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,SPACE,SHIFT,ESC,ENTER,E,J,P,Q');
    this.pointer = scene.input.activePointer;
    scene.input.mouse.disableContextMenu();
    this.clicked = false;
    this.rightClicked = false;
    this.pointerMoved = false;
    this.pressedCodes = new Set();
    scene.input.keyboard.on('keydown', e => this.pressedCodes.add(e.code));
    scene.events.on('resume', () => this.pressedCodes.clear());
    scene.input.on('pointerdown', p => {
      MC.sound.unlock();
      if (p.rightButtonDown()) this.rightClicked = true; else this.clicked = true;
    });
    scene.input.on('pointermove', () => { this.pointerMoved = true; });
    scene.input.keyboard.on('keydown', () => MC.sound.unlock());
  }

  endFrame() { this.clicked = false; this.rightClicked = false; this.pointerMoved = false; this.pressedCodes.clear(); }

  justDown(name) { return MC.InputController.CODES[name].some(code => this.pressedCodes.has(code)); }

  moveVector() {
    const k = this.keys;
    let x = (k.D.isDown || k.RIGHT.isDown ? 1 : 0) - (k.A.isDown || k.LEFT.isDown ? 1 : 0);
    let y = (k.S.isDown || k.DOWN.isDown ? 1 : 0) - (k.W.isDown || k.UP.isDown ? 1 : 0);
    const len = Math.hypot(x, y) || 1;
    return { x: x / len, y: y / len, moving: x !== 0 || y !== 0 };
  }

  get aimX() { return this.pointer.worldX; }
  get aimY() { return this.pointer.worldY; }
  isFiring() { return this.pointer.leftButtonDown() || this.keys.J.isDown; }
  rollPressed() { return this.justDown('SPACE') || this.justDown('SHIFT') || this.rightClicked; }
  confirmPressed() { return this.justDown('ENTER') || this.justDown('SPACE') || this.justDown('E') || this.clicked; }
  upPressed() { return this.justDown('W') || this.justDown('UP'); }
  downPressed() { return this.justDown('S') || this.justDown('DOWN'); }
  leftPressed() { return this.justDown('A') || this.justDown('LEFT'); }
  rightPressed() { return this.justDown('D') || this.justDown('RIGHT'); }
  backPressed() { return this.justDown('ESC'); }
  pausePressed() { return this.justDown('ESC') || this.justDown('P'); }
};

MC.InputController.CODES = {
  W: ['KeyW'], A: ['KeyA'], S: ['KeyS'], D: ['KeyD'],
  UP: ['ArrowUp'], DOWN: ['ArrowDown'], LEFT: ['ArrowLeft'], RIGHT: ['ArrowRight'],
  SPACE: ['Space'], SHIFT: ['ShiftLeft', 'ShiftRight'], ESC: ['Escape'], ENTER: ['Enter', 'NumpadEnter'],
  E: ['KeyE'], J: ['KeyJ'], P: ['KeyP'], Q: ['KeyQ'],
};

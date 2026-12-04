MC.PixelFont = {
  KEY: 'pixel-font',
  CELL_W: 6,
  CELL_H: 8,
  glyphs: {
    'A':[" ### ","#   #","#   #","#####","#   #","#   #","#   #"],
    'B':["#### ","#   #","#   #","#### ","#   #","#   #","#### "],
    'C':[" ### ","#   #","#    ","#    ","#    ","#   #"," ### "],
    'D':["#### ","#   #","#   #","#   #","#   #","#   #","#### "],
    'E':["#####","#    ","#    ","#### ","#    ","#    ","#####"],
    'F':["#####","#    ","#    ","#### ","#    ","#    ","#    "],
    'G':[" ### ","#   #","#    ","# ###","#   #","#   #"," ####"],
    'H':["#   #","#   #","#   #","#####","#   #","#   #","#   #"],
    'I':[" ### ","  #  ","  #  ","  #  ","  #  ","  #  "," ### "],
    'J':["  ###","   # ","   # ","   # ","   # ","#  # "," ##  "],
    'K':["#   #","#  # ","# #  ","##   ","# #  ","#  # ","#   #"],
    'L':["#    ","#    ","#    ","#    ","#    ","#    ","#####"],
    'M':["#   #","## ##","# # #","# # #","#   #","#   #","#   #"],
    'N':["#   #","##  #","# # #","#  ##","#   #","#   #","#   #"],
    'O':[" ### ","#   #","#   #","#   #","#   #","#   #"," ### "],
    'P':["#### ","#   #","#   #","#### ","#    ","#    ","#    "],
    'Q':[" ### ","#   #","#   #","#   #","# # #","#  # "," ## #"],
    'R':["#### ","#   #","#   #","#### ","# #  ","#  # ","#   #"],
    'S':[" ####","#    ","#    "," ### ","    #","    #","#### "],
    'T':["#####","  #  ","  #  ","  #  ","  #  ","  #  ","  #  "],
    'U':["#   #","#   #","#   #","#   #","#   #","#   #"," ### "],
    'V':["#   #","#   #","#   #","#   #","#   #"," # # ","  #  "],
    'W':["#   #","#   #","#   #","# # #","# # #","# # #"," # # "],
    'X':["#   #","#   #"," # # ","  #  "," # # ","#   #","#   #"],
    'Y':["#   #","#   #"," # # ","  #  ","  #  ","  #  ","  #  "],
    'Z':["#####","    #","   # ","  #  "," #   ","#    ","#####"],
    '0':[" ### ","#   #","#  ##","# # #","##  #","#   #"," ### "],
    '1':["  #  "," ##  ","  #  ","  #  ","  #  ","  #  "," ### "],
    '2':[" ### ","#   #","    #","   # ","  #  "," #   ","#####"],
    '3':["#####","   # ","  #  ","   # ","    #","#   #"," ### "],
    '4':["   # ","  ## "," # # ","#  # ","#####","   # ","   # "],
    '5':["#####","#    ","#### ","    #","    #","#   #"," ### "],
    '6':["  ## "," #   ","#    ","#### ","#   #","#   #"," ### "],
    '7':["#####","    #","   # ","  #  "," #   "," #   "," #   "],
    '8':[" ### ","#   #","#   #"," ### ","#   #","#   #"," ### "],
    '9':[" ### ","#   #","#   #"," ####","    #","   # "," ##  "],
    '.':["     ","     ","     ","     ","     "," ##  "," ##  "],
    ',':["     ","     ","     ","     "," ##  ","  #  "," #   "],
    '!':["  #  ","  #  ","  #  ","  #  ","  #  ","     ","  #  "],
    '?':[" ### ","#   #","    #","   # ","  #  ","     ","  #  "],
    ':':["     "," ##  "," ##  ","     "," ##  "," ##  ","     "],
    ';':["     "," ##  "," ##  ","     "," ##  ","  #  "," #   "],
    "'":["  #  ","  #  ","     ","     ","     ","     ","     "],
    '"':[" # # "," # # ","     ","     ","     ","     ","     "],
    '-':["     ","     ","     ","#####","     ","     ","     "],
    '+':["     ","  #  ","  #  ","#####","  #  ","  #  ","     "],
    '(':["   # ","  #  "," #   "," #   "," #   ","  #  ","   # "],
    ')':[" #   ","  #  ","   # ","   # ","   # ","  #  "," #   "],
    '#':[" # # "," # # ","#####"," # # ","#####"," # # "," # # "],
    '/':["    #","   # ","   # ","  #  "," #   "," #   ","#    "],
    '%':["##  #","##  #","   # ","  #  "," #   ","#  ##","#  ##"],
    '*':["     ","# # #"," ### ","#####"," ### ","# # #","     "],
    '<':["   # ","  #  "," #   ","#    "," #   ","  #  ","   # "],
    '>':[" #   ","  #  ","   # ","    #","   # ","  #  "," #   "],
    '=':["     ","     ","#####","     ","#####","     ","     "],
    '_':["     ","     ","     ","     ","     ","     ","#####"],
    '&':[" ##  ","#  # ","# #  "," #   ","# # #","#  # "," ## #"],
    '@':[" ### ","#   #","# ###","# # #","# ###","#    "," ### "],
    '~':["     ","     "," #  #","# ## ","     ","     ","     "],
    ' ':["     ","     ","     ","     ","     ","     ","     "]
  },

  install(scene) {
    if (scene.cache.bitmapFont.exists(this.KEY)) return;
    const chars = Object.keys(this.glyphs).join('');
    const canvas = document.createElement('canvas');
    canvas.width = chars.length * this.CELL_W;
    canvas.height = this.CELL_H;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    [...chars].forEach((ch, i) => {
      this.glyphs[ch].forEach((row, y) => {
        for (let x = 0; x < 5; x++) if (row[x] === '#') ctx.fillRect(i * this.CELL_W + x, y, 1, 1);
      });
    });
    scene.textures.addCanvas(this.KEY + '-img', canvas);
    const font = Phaser.GameObjects.RetroFont.Parse(scene, {
      image: this.KEY + '-img',
      width: this.CELL_W,
      height: this.CELL_H,
      chars,
      charsPerRow: chars.length,
      spacing: { x: 0, y: 0 },
      offset: { x: 0, y: 0 },
      lineSpacing: 1,
    });
    scene.cache.bitmapFont.add(this.KEY, font);
  },

  width(text, scale = 1) { return String(text).length * this.CELL_W * scale - scale; },
};

MC.PixelText = class PixelText extends Phaser.GameObjects.Container {
  constructor(scene, x, y, text, opts = {}) {
    super(scene, Math.round(x), Math.round(y));
    const scale = opts.scale || 1;
    const originX = { left: 0, center: 0.5, right: 1 }[opts.align || 'left'];
    this.label = scene.add.bitmapText(0, 0, MC.PixelFont.KEY, '', MC.PixelFont.CELL_W * scale).setOrigin(originX, 0);
    if (opts.shadow !== false) {
      this.shadowLabel = scene.add.bitmapText(scale, scale, MC.PixelFont.KEY, '', MC.PixelFont.CELL_W * scale)
        .setOrigin(originX, 0).setTint(opts.shadowColor !== undefined ? opts.shadowColor : 0x000004);
      this.add(this.shadowLabel);
    }
    this.add(this.label);
    if (opts.maxWidth) this.each(t => t.setMaxWidth(opts.maxWidth));
    this.setColor(opts.color !== undefined ? opts.color : MC.Config.COLORS.white);
    this.setText(text);
    if (opts.depth !== undefined) this.setDepth(opts.depth);
    scene.add.existing(this);
  }
  setText(text) {
    text = String(text).toUpperCase();
    this.label.setText(text);
    if (this.shadowLabel) this.shadowLabel.setText(text);
    return this;
  }
  setColor(color) { this.label.setTint(color); return this; }
  get textWidth() { return this.label.width; }
  get textHeight() { return this.label.height; }
};

MC.text = (scene, x, y, text, opts) => new MC.PixelText(scene, x, y, text, opts);

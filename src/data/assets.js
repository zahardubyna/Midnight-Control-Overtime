MC.Assets = {
  images: {
    'bg-title': 'assets/backgrounds/title.png',
    'bg-menu': 'assets/backgrounds/menu.png',
    'bg-arena': 'assets/backgrounds/arena.png',
    'garlic': 'assets/projectiles/garlic.png',
    'garlic-glow': 'assets/projectiles/garlic_glow.png',
    'bottle': 'assets/projectiles/bottle.png',
    'lawsuit': 'assets/projectiles/lawsuit.png',
    'tomb': 'assets/props/tomb.png',
    'crosshair': 'assets/ui/crosshair.png',
  },
  sheets: {
    'bat': { path: 'assets/projectiles/bat.png', w: 16, h: 9 },
    'coffin': { path: 'assets/props/coffin.png', w: 26, h: 44 },
    'heart': { path: 'assets/ui/heart.png', w: 7, h: 7 },
    'ball': { path: 'assets/characters/count/ball.png', w: 28, h: 24 },
  },
};
for (const dir of ['south', 'north', 'east', 'west']) {
  MC.Assets.sheets['hero-idle-' + dir] = { path: 'assets/characters/hero/idle_' + dir + '.png', w: 32, h: 32 };
  MC.Assets.sheets['hero-run-' + dir] = { path: 'assets/characters/hero/run_' + dir + '.png', w: 32, h: 32 };
  MC.Assets.sheets['count-idle-' + dir] = { path: 'assets/characters/count/idle_' + dir + '.png', w: 48, h: 64 };
  MC.Assets.sheets['lawyer-idle-' + dir] = { path: 'assets/characters/lawyer/idle_' + dir + '.png', w: 32, h: 32 };
}

MC.Config = {
  WIDTH: 480,
  HEIGHT: 270,

  ARENA: { left: 12, right: 468, top: 86, bottom: 262 },
  COFFIN: { x: 240, y: 118 },
  HUD_HEIGHT: 22,

  PLAYER: {
    speed: 92,
    rollSpeed: 210,
    rollTime: 0.32,
    rollCooldown: 0.55,
    maxHp: 3,
    hurtInvuln: 1.1,
    respawnInvuln: 1.5,
    hitRadius: 8,
  },

  GARLIC: {
    speed: 230,
    fireDelay: 0.2,
    maxBounces: 3,
    lifetime: 3,
  },

  FORMS: { COUNT: 1, LAWYER: 2, SWARM: 3, BALL: 4 },

  COUNT: {
    hp: { 1: 140, 2: 120 },
    wanderSpeed: 32,
    riseTime: 1,
  },

  BOTTLE: { speed: 115, maxBounces: 2, everyNthAttack: 4, perThrow: 5, spread: 0.3 },

  SWARM: { size: 8, hp: 9, speed: 58, enragedSpeed: 95, hover: 9, burstTime: 0.9, shotDelay: [2.6, 4.6] },

  LAWYER: { speed: 78, throwDelay: 1.9, guardDistance: 34 },

  BALL: { radius: 11, cruiseSpeed: 125, minSpeed: 80, maxSpeed: 260, pullRadius: 24, captureRadius: 12 },

  COLORS: {
    ink: 0x170f2c,
    paperInk: 0x271515,
    red: 0x9f1222,
    brightRed: 0xe4080c,
    gold: 0xefca28,
    cream: 0xfaf4cc,
    white: 0xf0eeff,
    silver: 0xc1c6dc,
    grey: 0x9f95a1,
    night: 0x100a13,
    wine: 0x640d31,
    purple: 0x53315f,
    pink: 0xe1b293,
    rose: 0xcf7670,
  },
};

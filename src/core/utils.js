MC.Utils = {
  rnd(a, b) { return a + Math.random() * (b - a); },
  clamp(v, a, b) { return Math.max(a, Math.min(b, v)); },
  pick(list) { return list[Math.floor(Math.random() * list.length)]; },
  dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1); },
  easeOutCubic(k) { k = MC.Utils.clamp(k, 0, 1); return 1 - Math.pow(1 - k, 3); },

  dir4(dx, dy) {
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'east' : 'west';
    return dy > 0 ? 'south' : 'north';
  },

  bounceOffWalls(obj, radius) {
    const A = MC.Config.ARENA;
    let hit = false;
    if (obj.x < A.left + radius) { obj.x = A.left + radius; obj.vx = Math.abs(obj.vx); hit = true; }
    if (obj.x > A.right - radius) { obj.x = A.right - radius; obj.vx = -Math.abs(obj.vx); hit = true; }
    if (obj.y < A.top + radius - 6) { obj.y = A.top + radius - 6; obj.vy = Math.abs(obj.vy); hit = true; }
    if (obj.y > A.bottom - radius) { obj.y = A.bottom - radius; obj.vy = -Math.abs(obj.vy); hit = true; }
    return hit;
  },

  formatTime(sec) {
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
  },
};

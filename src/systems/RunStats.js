MC.RunStats = class RunStats {
  constructor() {
    this.time = 0;
    this.playerDeaths = 0;
    this.countDeaths = 0;
    this.hitsTaken = 0;
    this.damageTotal = 0;
    this.damageFromRicochet = 0;
    this.tombs = [];
    this.tipsShown = false;
  }

  addDamage(amount, bounced) {
    this.damageTotal += amount;
    if (bounced) this.damageFromRicochet += amount;
  }

  get ricochetShare() { return this.damageTotal ? this.damageFromRicochet / this.damageTotal : 0; }

  grade() {
    let score = 0;
    const t = this.time;
    score += t < 200 ? 40 : t < 300 ? 32 : t < 420 ? 24 : t < 600 ? 16 : 8;
    const h = this.hitsTaken;
    score += h === 0 ? 30 : h <= 3 ? 24 : h <= 7 ? 17 : h <= 12 ? 11 : 6;
    const r = this.ricochetShare;
    score += r >= 0.6 ? 30 : r >= 0.4 ? 24 : r >= 0.2 ? 16 : 8;
    score -= Math.min(10, this.playerDeaths * 1.5);
    const letter = score >= 88 ? 'S' : score >= 72 ? 'A' : score >= 52 ? 'B' : score >= 36 ? 'C' : 'D';
    return { letter, remark: MC.Strings.grades[letter], score: Math.round(score) };
  }
};

MC.getRun = scene => {
  let run = scene.registry.get('run');
  if (!run) { run = new MC.RunStats(); scene.registry.set('run', run); }
  return run;
};
MC.newRun = scene => { const run = new MC.RunStats(); scene.registry.set('run', run); return run; };

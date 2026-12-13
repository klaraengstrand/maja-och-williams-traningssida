/* Bygger ett pass till en lista med tidssegment. Används av appen och av testet. */
(function (root) {
  function buildTimeline(w, ex) {
    const segs = [];
    w.warm.forEach(id => segs.push({ type: 'warm', ex: id, dur: w.warmSec }));
    w.parts.forEach((p, pi) => {
      for (let r = 0; r < p.rounds; r++) {
        p.ex.forEach((id, i) => {
          const extra = i === 0 && r > 0 ? p.roundRest : 0;
          segs.push({ type: 'rest', ex: id, dur: p.rest + extra, part: pi, round: r, newRound: i === 0, swap: (r + i) % 2 });
          segs.push({ type: 'work', ex: id, dur: p.work, part: pi, round: r, idx: i, swap: (r + i) % 2, sides: !!(ex && ex[id] && ex[id].sides) });
        });
      }
    });
    w.cool.forEach(id => segs.push({ type: 'cool', ex: id, dur: w.coolSec, sides: !!(ex && ex[id] && ex[id].sides) }));
    w.warm.forEach((id, i) => { segs[i].sides = !!(ex && ex[id] && ex[id].sides); });
    return segs;
  }
  function totalSec(w) {
    return buildTimeline(w).reduce((s, x) => s + x.dur, 0);
  }
  function exerciseIds(w) {
    return [...new Set([...w.warm, ...w.parts.flatMap(p => p.ex), ...w.cool])];
  }
  root.Engine = { buildTimeline, totalSec, exerciseIds };
})(typeof window !== 'undefined' ? window : globalThis);

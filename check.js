// Kör: node check.js  – kontrollerar att varje pass tar exakt den tid det säger
// och att alla övningar som passen använder finns och är kompletta.
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(__dirname + '/data.js', 'utf8'), ctx);
vm.runInContext(fs.readFileSync(__dirname + '/engine.js', 'utf8'), ctx);
const D = ctx.window.TRAINING, E = ctx.window.Engine;
let bad = 0;
const fail = m => { bad++; console.log('  FEL: ' + m); };

for (const [id, x] of Object.entries(D.exercises)) {
  for (const k of ['name', 'kind', 'equip', 'setup', 'miss', 'easier', 'harder', 'yt'])
    if (!x[k]) fail(`${id} saknar ${k}`);
  if (!Array.isArray(x.steps) || x.steps.length !== 3) fail(`${id} ska ha exakt 3 steg`);
  if (x.kind === 'rep') {
    if (x.band == null) fail(`${id} saknar bandfärg`);
    if (!x.alt || !D.exercises[x.alt]) fail(`${id} saknar giltig partnerövning (alt)`);
    else if (D.exercises[x.alt].kind === 'rep') fail(`${id}: partnerövningen får inte använda gummirep`);
  }
  if (x.kind === 'mini' && !x.mini) fail(`${id} saknar miniband (light/heavy)`);
}

const counts = {};
console.log('Pass                                   utlovat   faktiskt  press/drag');
for (const w of D.workouts) {
  const ids = E.exerciseIds(w);
  ids.forEach(id => { if (!D.exercises[id]) fail(`${w.id} använder okänd övning "${id}"`); });
  const t = E.totalSec(w);
  const ok = t === w.min * 60;
  if (!ok) fail(`${w.id} tar ${t} s men ska ta ${w.min * 60} s`);
  const main = w.parts.flatMap(p => p.ex);
  const push = ['brostpress', 'flyes', 'axelpress', 'sidolyft', 'tricepspress', 'armhavning', 'smalarmhavning'].filter(i => main.includes(i)).length;
  const pull = ['rodd', 'latsdrag', 'facepull', 'omvflyes', 'bicepscurl', 'pullapart'].filter(i => main.includes(i)).length;
  const key = w.focus + w.min; counts[key] = (counts[key] || 0) + 1;
  console.log(`${(w.name + ' (' + w.id + ')').padEnd(40)}${String(w.min).padStart(4)} min  ${(Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')).padStart(6)}  ${ok ? 'OK' : 'FEL'}   ${push}/${pull}`);
}
for (const f of ['hel', 'over', 'ben', 'bal']) for (const m of [10, 20, 30])
  if (!counts[f + m]) fail(`saknar pass för ${f} ${m} min`);
if (D.workouts.filter(w => w.min === 45).length < 2) fail('behöver minst två 45-minuterspass');

console.log(bad ? `\n${bad} fel hittades.` : '\nAllt stämmer: varje pass tar exakt den tid det säger.');
process.exit(bad ? 1 : 0);

// Data + logic checks. Run: node tests/validate.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

const root = new URL('..', import.meta.url).pathname;
const store = new Map();
const el = () => ({ innerHTML:'', onclick:null, querySelectorAll:()=>[], querySelector:()=>null, style:{} });
const sandbox = {
  console, setTimeout, clearTimeout, URL, Blob, Image: class {},
  localStorage: {
    getItem: k => store.has(k) ? store.get(k) : null,
    setItem: (k,v) => store.set(k, String(v)),
    removeItem: k => store.delete(k)
  },
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener(){}, createElement: () => el(), body:{appendChild(){}} },
  navigator: {}
};
sandbox.window = sandbox;
sandbox.window.addEventListener = () => {};
sandbox.window.scrollTo = () => {};
vm.createContext(sandbox);
vm.runInContext(readFileSync(root+'data.js','utf8'), sandbox);
const appSrc = readFileSync(root+'app.js','utf8') +
  '\n;globalThis.__t={buildSvg,buildTxt,buildExample,keywordProposal,solutionWarning,saveDiagram,loadLibrary,duplicateDiagram,queueDelete,starredCauses,selectedCauses,' +
  'setDiagram:d=>{diagram=d;},getDiagram:()=>diagram,setWizard:w=>{wizard=w;},freshWizard,templateById};';
vm.runInContext(appSrc, sandbox);
const T = sandbox.window.FISHBONE_TEMPLATES, t = sandbox.__t;

// counts
assert.equal(T.length, 8, '8 templates');
assert.equal(T.reduce((n,x)=>n+x.bones.length,0), 46, '46 bones');
assert.equal(T.reduce((n,x)=>n+x.bones.reduce((m,b)=>m+b.causes.length,0),0), 196, '196 causes');
assert.equal(T[0].id, 'anp', 'ANP first');
// no duplicate bones/causes inside a template; every cause has why + sub-causes
for (const tpl of T){
  const boneNames = tpl.bones.map(b=>b.name);
  assert.equal(new Set(boneNames).size, boneNames.length, tpl.id+' duplicate bone');
  for (const b of tpl.bones){
    const names = b.causes.map(c=>c.name);
    assert.equal(new Set(names).size, names.length, tpl.id+'/'+b.name+' duplicate cause');
    for (const c of b.causes){
      assert.ok(c.why && c.why.length>10, tpl.id+' cause why: '+c.name);
      assert.ok(Array.isArray(c.sub) && c.sub.length>=1, tpl.id+' cause sub: '+c.name);
    }
  }
}
// corrected science wording
const all = JSON.stringify(T);
for (const s of ['Solid-state check (PXRD/DSC)','none detected by that method',
  'Shelf life needs formal long-term stability testing',
  'Above the CMC, micelles may dissolve drug','more polymer often means',
  'Tg′ / collapse temperature (freeze-drying)',
  'degradation can happen without mass loss; confirm with impurity assay (HPLC)',
  '(spray drying only)','Amorphous–amorphous phase separation check',
  'One Tg does not rule out small domains','Often raises Tg and may improve stability',
  'distort size in either direction','Isolation / concentration step',
  'Drug lost to liquid, walls or washing','Drug content assay method',
  'Hold time right after precipitation','Waiting time before solvent removal',
  'choose no causes here'])
  assert.ok(all.includes(s), 'missing wording: '+s);
for (const s of ['prove shelf-life','Phase separation (AAPS)','usually means smaller',
  'Mark Not applicable','Small particle size, narrow distribution','PXRD/DSC check for crystals'])
  assert.ok(!all.includes(s), 'stale wording still present: '+s);

// example: filled, 14 selected, 3 stars, footer + stars in SVG, txt sections
for (const mode of ['goal','problem']){
  const d = t.buildExample(mode);
  assert.equal(t.selectedCauses(d).length, 14, mode+' example selected');
  assert.equal(t.starredCauses(d).length, 3, mode+' example stars');
  const svg = t.buildSvg(d);
  assert.ok(svg.includes('Possible causes, not proven. ★ = check first.'), 'svg footer');
  assert.ok(svg.includes('★'), 'svg star');
  const txt = t.buildTxt(d);
  assert.ok(txt.includes('## Check first (not proven yet)'), 'txt check-first');
  assert.ok(txt.includes('## Suggested ideas I did not choose'), 'txt unchosen');
  assert.ok(txt.includes('Look closer at:'), 'txt look closer');
}
assert.ok(t.buildExample('goal').note.includes('polymer-stabilised particles can be stable with lower |zeta|'), 'zeta qualifier');

// keyword proposal: only when it proposes a change; misspellings tolerated
let w = t.freshWizard(); t.setWizard(w);
assert.equal(t.keywordProposal('Uniform particle size (low PDI)'), null, 'chip = no proposal');
let p = t.keywordProposal('tablat capping problem during compression');
assert.ok(p && p.templateId==='tablet' && p.mode==='problem', 'misspelled tablet proposal: '+JSON.stringify(p));
w = t.freshWizard(); w.templateId='tablet'; w.mode='problem'; t.setWizard(w);
assert.equal(t.keywordProposal('tablet capping problem'), null, 'already matching = no box');
assert.ok(t.solutionWarning('Size is large because we need more polymer'), 'solution warning');
assert.ok(!t.solutionWarning('Increase dissolution to 80% in 30 minutes'), 'no false solution warning');

// explicit Save only: nothing stored until saveDiagram; open/duplicate/delete
assert.equal(t.loadLibrary().length, 0, 'library starts empty');
const d = t.buildExample('goal'); t.setDiagram(d);
assert.equal(t.loadLibrary().length, 0, 'draft not autosaved');
assert.equal(t.saveDiagram(), '', 'save ok');
assert.equal(t.loadLibrary().length, 1, 'saved once');
const savedId = t.getDiagram().id;
t.duplicateDiagram(savedId);
assert.equal(t.loadLibrary().length, 2, 'duplicate creates copy');
assert.ok(t.loadLibrary().some(x=>x.title.includes('(copy)')), 'copy title');
const copyId = t.loadLibrary().find(x=>x.id!==savedId).id;
t.queueDelete(copyId); t.queueDelete(savedId);
await new Promise(r=>setTimeout(r,700));
assert.equal(t.loadLibrary().length, 0, 'queued deletes removed both, one at a time');

console.log('All Fishbone validation checks passed: 8 templates, 46 bones, 196 causes.');

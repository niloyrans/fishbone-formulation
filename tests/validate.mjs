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
  'buildMapSvg,buildMapTxt,mapSteps,mapOutput,setMapOutput,mapIsSequential,buildAiPrompt,startFreshLibrary,' +
  'getLibraryError:()=>libraryError,getView:()=>view,' +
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
// Duplicate opens an UNSAVED copy: storage must not change until Save.
const storedBeforeDuplicate = store.get('fishbone-formulation:v1');
t.duplicateDiagram(savedId);
assert.equal(store.get('fishbone-formulation:v1'), storedBeforeDuplicate, 'duplicate does not write storage');
assert.equal(t.loadLibrary().length, 1, 'duplicate not saved yet');
assert.equal(t.getDiagram().id, null, 'duplicate copy is unsaved (no id)');
assert.ok(t.getDiagram().title.includes('(copy)'), 'copy title');
assert.equal(t.saveDiagram(), '', 'saving the duplicate works');
assert.equal(t.loadLibrary().length, 2, 'duplicate saved only after Save');
const copyId = t.loadLibrary().find(x=>x.id!==savedId).id;
t.queueDelete(copyId); t.queueDelete(savedId);
await new Promise(r=>setTimeout(r,700));
assert.equal(t.loadLibrary().length, 0, 'queued deletes removed both, one at a time');

// ---- process map: every template, honest sequence ----
function diagramFor(tpl){
  return { id:null, title:'Test head', titleManual:false, head:'Test head', note:'', mode:'goal',
    formulation:tpl.name, templateId:tpl.id, createdAt:null, updatedAt:null,
    bones:tpl.bones.map((b,bi)=>({ key:tpl.id+':bone:'+bi, name:b.name, prompt:b.prompt, na:false,
      causes:b.causes.map((c,ci)=>({ id:tpl.id+'-'+bi+'-'+ci, name:c.name, why:c.why, sub:[...c.sub],
        selected:ci===0, star:false, status:'', evidence:'', custom:false })) })) };
}
for (const tpl of T){
  const d = diagramFor(tpl);
  const steps = t.mapSteps(d);
  assert.ok(steps.length>=1, tpl.id+' map has steps/areas');
  const svg = t.buildMapSvg(d), txt = t.buildMapTxt(d);
  assert.ok(svg.includes('<svg'), tpl.id+' map svg');
  assert.ok(txt.includes('Possible causes') || txt.includes('Inputs:'), tpl.id+' map txt inputs');
  if (tpl.id==='sixm' || tpl.id==='blank'){
    assert.equal(t.mapIsSequential(d), false, tpl.id+' map is not sequential');
    assert.ok(svg.includes('not a sequence'), tpl.id+' map labelled not a sequence');
    assert.ok(!svg.includes('>Start<') && !svg.includes('>Stop<'), tpl.id+' map has no Start/Stop');
    assert.ok(txt.includes('Areas to check (not a sequence'), tpl.id+' map txt not a sequence');
  } else {
    assert.equal(t.mapIsSequential(d), true, tpl.id+' map sequential');
    assert.ok(svg.includes('>Start<') && svg.includes('>Stop<'), tpl.id+' map Start/Stop');
    assert.ok(txt.includes('Process map (input / output, in order)'), tpl.id+' map txt ordered');
  }
}
// ANP material bones merge into one preparation step
{
  const steps = t.mapSteps(diagramFor(T[0]));
  assert.deepEqual(steps.map(x=>x.name),
    ['Prepare materials','Mixing / precipitation','Solvent removal & drying','Storage & measurement'],
    'ANP map steps merge materials');
  assert.equal(steps[0].bones.length, 3, 'ANP prepare step holds Drug+Polymer+Solvent');
}
// ASD alternatives merge into one OR step, never two sequential steps
{
  const d = diagramFor(T.find(x=>x.id==='asd'));
  const steps = t.mapSteps(d);
  const make = steps.filter(x=>/spray drying|hot-melt/i.test(x.name));
  assert.equal(make.length, 1, 'ASD alternatives are one merged step');
  assert.ok(make[0].name.includes('OR'), 'ASD merged step labelled OR: '+make[0].name);
  assert.equal(make[0].bones.length, 2, 'ASD merged step holds both alternative bones');
  assert.ok(t.buildMapTxt(d).includes('spray drying OR hot-melt extrusion'), 'ASD map txt OR');
  assert.ok(!t.buildMapTxt(d).includes('Step: Spray drying'), 'ASD spray drying is not its own step');
  // marking one alternative N/A narrows the label honestly
  d.bones[2].na = true;
  assert.ok(t.mapSteps(d).some(x=>x.name==='Make ASD — Hot-melt extrusion'), 'ASD N/A alternative narrows step name');
}
// map outputs are keyed by step, not bone position: remove/rename cannot shift them
{
  const d = diagramFor(T[0]);
  t.setMapOutput(d, 'anp:drying', 'MY DRIED OUTPUT');
  d.bones.splice(0,1);                       // remove Drug bone entirely
  d.bones[0].name = 'Renamed polymer bone';  // rename another bone
  const drying = t.mapSteps(d).find(x=>x.key==='anp:drying');
  assert.ok(drying, 'drying step still exists after bone removal');
  assert.equal(t.mapOutput(d, drying), 'MY DRIED OUTPUT', 'output did not shift after remove/rename');
  // legacy array format must not crash and keeps an output
  const legacy = diagramFor(T[0]);
  legacy.mapOutputs = ['old0','old1','old2','old3','old4','old5'];
  assert.ok(t.buildMapSvg(legacy).includes('<svg'), 'legacy mapOutputs array does not crash');
  assert.ok(t.buildMapTxt(legacy).length>0, 'legacy mapOutputs txt does not crash');
  t.setMapOutput(legacy, 'anp:mixing', 'new mixing output');
  assert.equal(t.mapOutput(legacy, t.mapSteps(legacy).find(x=>x.key==='anp:mixing')),
    'new mixing output', 'legacy outputs migrate to step keys on edit');
}

// ---- AI copy-prompt: safeguards + process map included ----
{
  const prompt = t.buildAiPrompt(t.buildExample('goal'));
  for (const s of ['Never give a final verdict','Do not invent references, DOIs, or numbers',
                   'No DoE / experiment design','Missing causes','Check first',
                   'Process map (input / output, in order)','Prepare materials'])
    assert.ok(prompt.includes(s), 'AI prompt missing: '+s);
}

// ---- wording consistency: no false "no AI / nothing sent" claims ----
{
  const readme = readFileSync(root+'README.md','utf8');
  const index = readFileSync(root+'index.html','utf8');
  const app = readFileSync(root+'app.js','utf8');
  for (const [name,text] of [['README',readme],['index.html',index],['app.js',app]]){
    assert.ok(!/\bNo AI\b/.test(text), name+' still claims "No AI"');
    assert.ok(!/uses no AI/i.test(text), name+' still claims "uses no AI"');
    assert.ok(!/nothing is sent anywhere/i.test(text), name+' still claims "nothing is sent anywhere"');
  }
  assert.ok(readme.includes('No built-in AI'), 'README honest AI wording');
  assert.ok(readme.includes('## Process map'), 'README process map section');
  assert.ok(readme.includes('## Optional AI check (copy-paste)'), 'README AI check section');
  assert.ok(readme.includes('only what you paste'), 'README paste-only privacy wording');
  assert.ok(index.includes('no built-in AI'), 'footer honest AI wording');
  assert.ok(index.includes('only what you paste'), 'footer paste-only privacy wording');
  assert.ok(app.includes('simple keyword matching, not AI'), 'keyword matching still labelled not AI');
}

// ---- fishbone picture geometry: labels clear of head, note clear of footer ----
{
  const svg = t.buildSvg(t.buildExample('goal'));
  const headX = +svg.match(/<rect x="(\d+)" y="\d+" width="260" height="124"/)[1];
  const labelXs = [...svg.matchAll(/<text x="(\d+(?:\.\d+)?)" y="[^"]+" font-family="system-ui,sans-serif" font-size="14" fill="#17323b">/g)]
    .map(m=>+m[1]);
  assert.ok(labelXs.length>0, 'cause labels found');
  // widest label is 19 chars at 14px (~8px/char upper bound)
  assert.ok(Math.max(...labelXs)+19*8 < headX,
    'last-bone labels clear the head box (max label x '+Math.max(...labelXs)+', head x '+headX+')');
  const footerY = +svg.match(/<text x="28" y="(\d+)"[^>]*>Possible causes, not proven/)[1];
  const noteYs = [...svg.matchAll(/<text x="24" y="(\d+)"[^>]*>(?:Note: |[^<]*)<\/text>/g)].map(m=>+m[1]);
  assert.ok(noteYs.length>0, 'note lines found');
  assert.ok(footerY-Math.max(...noteYs) >= 28,
    'note clear of footer (note y '+Math.max(...noteYs)+', footer y '+footerY+')');
}

// ---- corrupt library: warn, never silently overwrite ----
{
  const corrupt = '{broken json,,,';
  store.set('fishbone-formulation:v1', corrupt);
  assert.equal(t.loadLibrary().length, 0, 'corrupt library opens empty');
  assert.ok(t.getLibraryError().includes('damaged'), 'corrupt library warns visibly');
  t.setDiagram(t.buildExample('goal'));
  const saveResult = t.saveDiagram();
  assert.ok(saveResult.includes('blocked'), 'save blocked while library damaged: '+saveResult);
  assert.equal(store.get('fishbone-formulation:v1'), corrupt, 'corrupt data not overwritten by save');
  t.queueDelete('anything');
  await new Promise(r=>setTimeout(r,300));
  assert.equal(store.get('fishbone-formulation:v1'), corrupt, 'corrupt data not overwritten by delete');
  t.startFreshLibrary();
  assert.equal(store.has('fishbone-formulation:v1'), false, 'start fresh only on explicit choice');
  assert.equal(t.loadLibrary().length, 0, 'library empty after start fresh');
  assert.equal(t.getLibraryError(), '', 'library error cleared after start fresh');
}


console.log('All Fishbone validation checks passed: 8 templates, 46 bones, 196 causes.');

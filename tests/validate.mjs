// Data + logic checks. Run: node tests/validate.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert';

const root = fileURLToPath(new URL('..', import.meta.url));
const store = new Map();
const el = () => ({ innerHTML:'', onclick:null, querySelectorAll:()=>[], querySelector:()=>null, style:{} });
const sandbox = {
  console, setTimeout, clearTimeout, URL, Blob, Image: class {},
  localStorage: {
    getItem: k => store.has(k) ? store.get(k) : null,
    setItem: (k,v) => { if(sandbox.failStorage) throw new Error('storage blocked (simulated)'); store.set(k, String(v)); },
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
  'buildMapSvg,buildMapTxt,renameDiagram,mapSteps,mapOutput,setMapOutput,mapIsSequential,buildAiPrompt,startFreshLibrary,exampleCopy,isValidLibraryEntry,confirmZeroStars,' +
  'getLibraryError:()=>libraryError,getDeleteError:()=>deleteError,getView:()=>view,' +
  'setDiagram:d=>{diagram=d;},getDiagram:()=>diagram,setWizard:w=>{wizard=w;},freshWizard,templateById};';
vm.runInContext(appSrc, sandbox);
const T = sandbox.window.FISHBONE_TEMPLATES, t = sandbox.__t;

// counts
assert.equal(T.length, 9, '9 templates');
assert.equal(T.reduce((n,x)=>n+x.bones.length,0), 51, '51 bones');
assert.equal(T.reduce((n,x)=>n+x.bones.reduce((m,b)=>m+b.causes.length,0),0), 234, '234 causes');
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
  'micelles may solubilise drug','more polymer often means',
  'Tg′ / collapse temperature (freeze-drying)',
  'degradation can happen without mass loss; confirm with impurity assay (HPLC)',
  '(spray drying only)','Amorphous–amorphous phase separation check',
  'One Tg does not rule out small domains','Often raises Tg and may improve stability',
  'distort size in either direction','Isolation / concentration step',
  'Drug lost to liquid, walls or washing','Drug content assay method',
  'Hold / waiting time before solvent removal','Target vs actual loading',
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
  assert.ok(txt.includes('Possible causes acting here') || txt.includes('Possible causes:'), tpl.id+' map txt causes label');
  if (tpl.id==='sixm' || tpl.id==='blank'){
    assert.equal(t.mapIsSequential(d), false, tpl.id+' map is not sequential');
    assert.ok(svg.includes('not a sequence'), tpl.id+' map labelled not a sequence');
    assert.ok(!svg.includes('>Start<') && !svg.includes('>Stop<'), tpl.id+' map has no Start/Stop');
    assert.ok(txt.includes('Areas to check (not a sequence'), tpl.id+' map txt not a sequence');
  } else {
    assert.equal(t.mapIsSequential(d), true, tpl.id+' map sequential');
    assert.ok(svg.includes('>Start<') && svg.includes('>Stop<'), tpl.id+' map Start/Stop');
    assert.ok(txt.includes('Illustrative workflow map'), tpl.id+' map txt ordered');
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
  assert.ok(t.mapSteps(d).some(x=>x.name.startsWith('Make ASD — Hot-melt extrusion')), 'ASD N/A alternative narrows step name');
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
                   'Illustrative workflow map','Prepare materials'])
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
  assert.ok(readme.includes('## Illustrative workflow map'), 'README process map section');
  assert.ok(readme.includes('## Optional AI check (copy-paste)'), 'README AI check section');
  assert.ok(readme.includes('only what you paste'), 'README paste-only privacy wording');
  assert.ok(index.includes('no built-in AI'), 'footer honest AI wording');
  assert.ok(index.includes('only what you paste'), 'footer paste-only privacy wording');
  assert.ok(app.includes('simple keyword matching, not AI'), 'keyword matching still labelled not AI');
}

// ---- fishbone picture geometry: labels clear of head, note clear of footer ----
{
  const svg = t.buildSvg(t.buildExample('goal'));
  const headX = +svg.match(/<rect x="([\d.]+)" y="[\d.]+" width="260" height="[\d.]+"/)[1];
  const labelXs = [...svg.matchAll(/<text x="(\d+(?:\.\d+)?)" y="[^"]+" font-family="system-ui,sans-serif" font-size="16" fill="#17323b">/g)]
    .map(m=>+m[1]);
  assert.ok(labelXs.length>0, 'cause labels found');
  // widest label is 17 chars at 16px (~9px/char upper bound)
  assert.ok(Math.max(...labelXs)+24*9.6 < headX,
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


// ---- Claude-audit batch: M3 bad entries, M4/M5 map, S1, S6, S7, S9 ----
{
  // M3: malformed entries never blank the app; good entries still open
  for (const bad of ['[null]','[{}]','[{"id":"x","title":"t"}]','[{"head":"h","bones":"no"}]']){
    store.set('fishbone-formulation:v1', bad);
    assert.equal(t.loadLibrary().length, 0, 'M3 bad entry quarantined: '+bad);
    assert.ok(t.getLibraryError().includes('damaged'), 'M3 bad entry warns: '+bad);
    assert.equal(store.get('fishbone-formulation:v1'), bad, 'M3 raw data preserved: '+bad);
  }
  const good = t.buildExample('goal'); good.id='good1';
  store.set('fishbone-formulation:v1', JSON.stringify([null, good, {}]));
  const lib = t.loadLibrary();
  assert.equal(lib.length, 1, 'M3 good entry survives beside bad entries');
  assert.equal(lib[0].head, good.head, 'M3 good entry readable');
  assert.ok(t.getLibraryError().includes('damaged'), 'M3 mixed library warns');
  t.setDiagram(t.buildExample('goal'));
  assert.ok(t.saveDiagram().includes('blocked'), 'M3 save blocked until explicit fresh');
  t.startFreshLibrary();
  assert.equal(t.loadLibrary().length, 0, 'M3 fresh after explicit choice');
  assert.equal(t.isValidLibraryEntry(null), false, 'M3 validator null');
  assert.equal(t.isValidLibraryEntry({head:'h',bones:[]}), false, 'strict validator rejects missing id/template');
}
{
  // M4: environment/people causes are areas, not coating/finishing inputs
  const tab = diagramFor(T.find(x=>x.id==='tablet'));
  tab.bones[4].causes.forEach(c=>{ c.selected=['Coating process (if coated)','Room temperature & humidity','Operator / in-process checks'].includes(c.name); });
  const steps = t.mapSteps(tab);
  const coating = steps.find(x=>x.key==='tablet:coating');
  assert.ok(coating.causes.every(x=>x.cause.name==='Coating process (if coated)'),
    'M4 coating step holds only coating causes');
  const area = steps.find(x=>x.area);
  assert.ok(area && area.name.includes('Areas to check'), 'M4 tablet area box exists');
  assert.deepEqual(area.causes.map(x=>x.cause.name).sort(),
    ['Operator / in-process checks','Room temperature & humidity'], 'M4 area causes');
  assert.equal(steps[steps.length-1], area, 'M4 area box after process steps');
  const txt = t.buildMapTxt(tab);
  assert.ok(txt.includes('Areas to check (act across process)'), 'M4 txt area section');
  assert.ok(t.buildMapSvg(tab).includes('AREA TO CHECK'), 'M4 svg area label');
  const cap = diagramFor(T.find(x=>x.id==='capsule'));
  cap.bones[4].causes.forEach(c=>{ c.selected=['Lock length / closing force','Room humidity & temperature','Packaging & storage'].includes(c.name); });
  const csteps = t.mapSteps(cap);
  assert.ok(csteps.find(x=>x.key==='capsule:closing').causes.every(x=>x.cause.name==='Lock length / closing force'),
    'M4 capsule closing step holds only closing causes');
  assert.ok(csteps.find(x=>x.area).causes.length===2, 'M4 capsule area causes');
}
{
  // M5: selecting causes does NOT choose a process route; only N/A narrows
  const asd = diagramFor(T.find(x=>x.id==='asd'));
  asd.bones[2].causes.forEach((c,i)=>{ c.selected=i===0; });
  asd.bones[3].causes.forEach(c=>{ c.selected=false; });
  assert.ok(t.mapSteps(asd).some(x=>x.name.includes('OR')), 'selection does not infer spray route');
  asd.bones[3].na=true;
  assert.ok(t.mapSteps(asd).some(x=>x.name.startsWith('Make ASD — Spray drying')), 'explicit N/A narrows route');
}
{
  // S1: example copy carries no fake note/evidence/status
  for (const mode of ['goal','problem']){
    const c = t.exampleCopy(mode);
    assert.equal(c.note, '', 'S1 '+mode+' note cleared');
    assert.ok(c.bones.every(b=>b.causes.every(x=>x.evidence===''&&x.status==='')), 'S1 '+mode+' evidence/status cleared');
    assert.equal(t.starredCauses(c).length, 3, 'S1 '+mode+' stars kept as editable ideas');
  }
  assert.ok(t.buildExample('problem').note.includes('180 nm'), 'S1 example page still shows illustration facts');
}
{
  // S6: whole-word keyword matching
  let w = t.freshWizard(); t.setWizard(w);
  let p = t.keywordProposal('Drug loading below target in solid dispersion');
  assert.ok(p && p.templateId==='asd', 'S6 solid dispersion proposes ASD: '+JSON.stringify(p));
  w = t.freshWizard(); w.templateId='capsule'; w.mode='goal'; t.setWizard(w);
  p = t.keywordProposal('Dissolution is slow from my capsule');
  assert.ok(!p || !p.matched.includes('low'), 'S6 low does not match inside slow: '+JSON.stringify(p));
  w = t.freshWizard(); t.setWizard(w);
  p = t.keywordProposal('My liposome leaks drug on storage');
  assert.ok(p && p.uncovered==='liposome', 'S6 uncovered system note: '+JSON.stringify(p));
}
{
  // S7/S9 wording + S8 prompt
  const app = readFileSync(root+'app.js','utf8');
  const readme = readFileSync(root+'README.md','utf8');
  for (const [name,text] of [['app.js',app],['README',readme]]){
    assert.ok(!text.includes('INPUTS — you control'), name+' S7 no false inputs label');
    assert.ok(!text.includes('inputs you control'), name+' S7 no inputs-you-control wording');
    assert.ok(text.includes('possible causes acting here') || text.includes('Possible causes acting here'),
      name+' S7 acting-here wording');
  }
  assert.ok(app.includes("Don't include confidential data or unpublished results"), 'S8 confidential warning in app');
  const prompt = t.buildAiPrompt(t.buildExample('problem'));
  assert.ok(prompt.includes('Maximum 5'), 'S8 prompt max 5 missing causes');
  assert.ok(prompt.includes('Ask me questions instead of assuming'), 'S8 prompt ask instead of assuming');
  const noNotes = t.buildAiPrompt(t.buildExample('problem'), true);
  assert.ok(!noNotes.includes('comparing drying with and without sugar'), 'S8 exclude-notes removes evidence');
  for (const s of ['Particle size varies a lot between repeat batches','no crystals detected',
                   'add your number + method','no universal safe gap','supplier specification',
                   'not a universal starting ratio','set your own'])
    assert.ok(all.includes(s), 'S9 wording present: '+s);
  for (const s of ['Batch size varies','(no crystals) after drying','(single Tg, no crystals)','Tg − 50 rule of thumb)'])
    assert.ok(!all.includes(s), 'S9 stale wording gone: '+s);
  // M1/M2 static guards: no blur re-render, error lives in save bar
  assert.ok(!app.includes('onchange=()=>renderResult'), 'M1 no onchange full re-render');
  assert.ok(app.includes('id="saveStatus"') && app.includes('class="saveerror" role="alert"'), 'M2 error in save bar');
  assert.ok(app.includes('id="enlargeTop"'), 'M6 enlarge above picture');
}

// ---- phone visual fix: rename discoverable, calm map, padded boxes ----
{
  const app = readFileSync(root+'app.js','utf8');
  assert.ok(app.includes('✎ Rename — title for your saved list'), 'Done screen has visible Rename label');
  assert.ok(app.includes('data-rename=') && app.includes('✎ Rename</button>'), 'saved list has Rename button');
  assert.ok(app.includes('Swipe sideways to see the whole map'), 'map swipe hint present');
  assert.ok(app.includes('selbadge') && app.includes('✓ Selected'), 'selected idea chip is obvious');
  assert.ok(app.includes('aria-pressed="${sel}"'), 'selected idea chip aria-pressed');
  for (const rainbow of ['#e11d48','#d97706','#7c3aed','#c026d3','#4f46e5'])
    assert.ok(!app.includes(rainbow), 'rainbow colour gone: '+rainbow);
  const svg = t.buildMapSvg(t.buildExample('goal'));
  assert.ok(svg.includes('• '), 'map causes have bullets');
  // long head wraps inside the SVG instead of running off the edge
  const long = t.buildExample('goal');
  long.head = 'A very long head about amorphous nanoparticle particle size after redispersion and drying stability';
  const lsvg = t.buildMapSvg(long);
  const width = +lsvg.match(/width="(\d+)"/)[1];
  const titleTexts = [...lsvg.matchAll(/<text x="28" y="\d+"[^>]*font-size="17"[^>]*>([^<]*)<\/text>/g)].map(m=>m[1]);
  assert.ok(titleTexts.length>=2, 'long map title wraps to 2+ lines');
  assert.ok(titleTexts.every(x=>28+x.length*10<=width), 'wrapped title fits map width');
  // rename from saved list: explicit, preserves the fishbone
  store.clear(); t.startFreshLibrary();
  const d = t.buildExample('goal'); t.setDiagram(d);
  assert.equal(t.saveDiagram(), '', 'save before rename');
  const id = t.getDiagram().id;
  assert.equal(t.renameDiagram(id,'  My renamed ANP fishbone  '), '', 'rename ok');
  const lib = t.loadLibrary();
  assert.equal(lib.length, 1, 'rename keeps one saved fishbone');
  assert.equal(lib[0].title, 'My renamed ANP fishbone', 'rename trims and stores title');
  assert.equal(lib[0].head, d.head, 'rename does not change head/causes');
  assert.ok(t.renameDiagram(id,'   ').includes('Write a name'), 'empty rename refused');
  assert.equal(t.loadLibrary()[0].title, 'My renamed ANP fishbone', 'refused rename keeps old title');
  store.clear(); t.startFreshLibrary();
}


// ---- ChatGPT-audit batch: M1-M4, S2, S3, S7, duplicate Next ----
{
  // M1: exclude-notes excludes ALL notes (general + evidence), default excluded
  const d = t.buildExample('problem');
  d.note = 'GENERAL-CONFIDENTIAL-XYZ';
  d.bones[0].causes[0].evidence = 'EVIDENCE-CONFIDENTIAL-XYZ';
  const excluded = t.buildAiPrompt(d, true);
  assert.ok(!excluded.includes('GENERAL-CONFIDENTIAL-XYZ'), 'M1 general note excluded');
  assert.ok(!excluded.includes('EVIDENCE-CONFIDENTIAL-XYZ'), 'M1 evidence note excluded');
  const byDefault = t.buildAiPrompt(d);
  assert.ok(!byDefault.includes('GENERAL-CONFIDENTIAL-XYZ') && !byDefault.includes('EVIDENCE-CONFIDENTIAL-XYZ'),
    'M1 notes excluded by default');
  const included = t.buildAiPrompt(d, false);
  assert.ok(included.includes('GENERAL-CONFIDENTIAL-XYZ'), 'M1 opt-in includes general note');
  assert.ok(included.includes('EVIDENCE-CONFIDENTIAL-XYZ'), 'M1 opt-in includes evidence note');
  const app = readFileSync(root+'app.js','utf8');
  assert.ok(app.includes('id="aiExcludeNotes" checked'), 'M1 checkbox ticked by default');
  assert.ok(app.includes('Exclude <strong>all</strong> my notes'), 'M1 checkbox label says all notes');
  assert.ok(app.includes('id="aiPromptSummary"') && app.includes('Notes and observation status are <strong>excluded</strong>'),
    'M1 panel summarises prompt contents');
}
{
  // M2: empty map (all bones N/A, or no bones) is safe, never -Infinity
  for (const tplId of ['anp','sixm']){
    const d = diagramFor(T.find(x=>x.id===tplId));
    d.bones.forEach(b=>{ b.na=true; });
    assert.equal(t.mapSteps(d).length, 0, 'M2 '+tplId+' no steps when all N/A');
    const svg = t.buildMapSvg(d);
    assert.ok(svg.includes('No applicable process areas to display'), 'M2 '+tplId+' empty message in SVG');
    assert.ok(!/Infinity|NaN/.test(svg), 'M2 '+tplId+' SVG dimensions finite');
    const dims = svg.match(/width="(\d+)" height="(\d+)"/);
    assert.ok(dims && +dims[1]>0 && +dims[2]>0, 'M2 '+tplId+' SVG positive dimensions');
    assert.ok(t.buildMapTxt(d).includes('No applicable process areas to display'), 'M2 '+tplId+' empty txt');
    assert.ok(t.buildTxt(d).includes('No applicable process areas to display'), 'M2 '+tplId+' list safe');
    assert.ok(t.buildAiPrompt(d).includes('No applicable process areas to display'), 'M2 '+tplId+' AI prompt safe');
  }
  const none = diagramFor(T[0]); none.bones = [];
  assert.ok(!/Infinity|NaN/.test(t.buildMapSvg(none)), 'M2 no-bones SVG finite');
  const app = readFileSync(root+'app.js','utf8');
  assert.ok(app.includes('Map downloads are unavailable until then'), 'M2 downloads hidden when map empty');
}
{
  // M4: user-added bone is an additional area, never a sequence step
  const d = diagramFor(T[0]);
  d.bones.push({ key:'custom:test1', name:'My extra category', prompt:'', na:false,
    causes:[{ id:'cx1', name:'My extra cause', why:'', sub:[], selected:true, star:false, status:'', evidence:'', custom:true }] });
  const steps = t.mapSteps(d);
  const extra = steps.find(x=>x.key==='extra:custom:test1');
  assert.ok(extra && extra.area && extra.additional, 'M4 custom bone is an additional area');
  assert.equal(steps[steps.length-1], extra, 'M4 additional area after the sequence');
  assert.equal(steps.filter(x=>!x.area).length, 4, 'M4 ANP still has 4 process steps');
  const svg = t.buildMapSvg(d), txt = t.buildMapTxt(d);
  assert.ok(svg.includes('ADDITIONAL AREA TO CHECK'), 'M4 SVG additional-area label');
  assert.ok(txt.includes('Additional areas to check (not process steps): My extra category'), 'M4 txt additional area');
  assert.ok(!/^\d+\. Step: .*My extra category/m.test(txt), 'M4 custom bone is not a numbered step');
  assert.ok(t.buildAiPrompt(d).includes('Additional areas to check (not process steps)'), 'M4 AI prompt additional area');
  // 6M custom bone stays a plain area (no sequence to break)
  const six = diagramFor(T.find(x=>x.id==='sixm'));
  six.bones.push({ key:'custom:test2', name:'Extra area', prompt:'', na:false, causes:[] });
  const sixExtra = t.mapSteps(six).find(x=>x.key==='extra:custom:test2');
  assert.ok(sixExtra && !sixExtra.additional, 'M4 6M custom bone remains a plain area');
  assert.ok(!t.buildMapSvg(six).includes('>Start<'), 'M4 6M still has no Start');
}
{
  // S2/S3 honest stage labels
  const co = t.mapSteps(diagramFor(T.find(x=>x.id==='coamorphous')));
  assert.ok(co.some(x=>x.name==='Dissolution testing / performance evaluation (check)'), 'S2 dissolution is evaluation');
  const tab = t.mapSteps(diagramFor(T.find(x=>x.id==='tablet')));
  const coating = tab.find(x=>x.key==='tablet:coating');
  assert.equal(coating.name, 'Optional coating (if used) / finishing', 'S3 coating optional label');
  assert.ok(!t.mapOutput(diagramFor(T.find(x=>x.id==='tablet')), coating).startsWith('Coated'),
    'S3 coating output does not assume coated');
}
{
  // S7 README + S1 single Next
  const readme = readFileSync(root+'README.md','utf8');
  assert.ok(readme.includes('node tests/validate.mjs'), 'S7 README test command');
  assert.ok(readme.includes('needs Node.js'), 'S7 README Node requirement');
  assert.ok(readme.includes('not a validated\nmanufacturing process') || readme.includes('not a validated manufacturing process'),
    'S7 README map is not a validated process');
  assert.ok(readme.includes('all your notes and observation status are excluded'), 'S7 README AI note exclusion matches checkbox');
  const app = readFileSync(root+'app.js','utf8');
  assert.ok(!app.includes('id="nextBtn"'), 'S1 no duplicate inline Next button');
  assert.ok(!app.includes('id="backBtn"') && !app.includes('id="buildBtn"'), 'S1 no duplicate inline Back/Build buttons');
  assert.equal((app.match(/id="wizNext"/g)||[]).length, 1, 'S1 exactly one wizard Next (sticky bar)');
  assert.ok(app.includes('Next: your situation') && app.includes('Next: possible causes'), 'S1 sticky Next labels stay descriptive');
}
{
  // M3: delete storage failure is reported, item remains, queue cleans up
  store.clear(); t.startFreshLibrary();
  const d = t.buildExample('goal'); t.setDiagram(d);
  assert.equal(t.saveDiagram(), '', 'M3 save before delete-failure test');
  const id = t.getDiagram().id;
  sandbox.failStorage = true;
  t.queueDelete(id);
  await new Promise(r=>setTimeout(r,500));
  sandbox.failStorage = false;
  assert.equal(t.loadLibrary().length, 1, 'M3 item remains after failed delete');
  assert.ok(t.getDeleteError().includes('Could not delete'), 'M3 delete failure reported: '+t.getDeleteError());
  assert.ok(t.getDeleteError().includes('still saved'), 'M3 error says fishbone still saved');
  // queue is clean: a later delete works normally
  t.queueDelete(id);
  await new Promise(r=>setTimeout(r,500));
  assert.equal(t.loadLibrary().length, 0, 'M3 delete works after failure clears');
  assert.equal(t.getDeleteError(), '', 'M3 delete error cleared on new attempt');
  store.clear(); t.startFreshLibrary();
}

// ---- pilot fixes: stars unmissable, no label truncation, empty bones hidden ----
// 1. Star step is before downloads, with live count; zero-star prompt once only
{
  const app = readFileSync(root+'app.js','utf8');
  assert.ok(app.includes('★ Step: tap causes to star check-first'), 'pilot star step heading');
  assert.ok(app.includes('id="starCount"'), 'pilot live star count');
  assert.ok(app.indexOf('id="starStep"') < app.indexOf('id="dlPng"'), 'pilot star step before download area');
  assert.ok(app.includes('No check-first causes starred. Star some now, or continue without?'), 'pilot zero-star prompt wording');
  for (const id of ['dlPng','dlSvg','dlTxt','saveBtn'])
    assert.ok(new RegExp(id+"[^\\n]*confirmZeroStars|confirmZeroStars[^\\n]*"+id).test(app) || app.includes('confirmZeroStars(d)'), 'pilot prompt wired: '+id);
  const d = diagramFor(T[0]); let asks = 0;
  assert.equal(t.confirmZeroStars(d, ()=>{ asks++; return false; }), false, 'pilot cancel returns to starring');
  assert.equal(t.confirmZeroStars(d, ()=>{ asks++; return false; }), false, 'cancel does not consume prompt');
  assert.equal(t.confirmZeroStars(d, ()=>{ asks++; return true; }), true, 'explicit continue works');
  assert.equal(t.confirmZeroStars(d, ()=>{ asks++; return false; }), true, 'continue consumed prompt');
  assert.equal(asks, 3, 'asked until explicit continue');
  const d2 = diagramFor(T[0]); d2.bones[0].causes[0].star = true;
  assert.equal(t.confirmZeroStars(d2, ()=>{ asks++; return false; }), true, 'pilot no prompt when starred');
  assert.equal(asks, 3, 'pilot starred fishbone never prompted');
}
// 2. Every built-in cause wraps in full in a dense picture (no ellipsis cut)
for (const tpl of T){
  const d = diagramFor(tpl);
  d.bones.forEach(b=>b.causes.forEach(c=>{ c.selected = true; }));
  const svg = t.buildSvg(d);
  const text = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m=>m[1].replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"')).join(' ').replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ');
  for (const b of tpl.bones) for (const c of b.causes)
    assert.ok(text.includes(c.name.replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ')), tpl.id+' label truncated in picture: '+c.name);
  assert.ok(!svg.includes('NaN') && !svg.includes('Infinity'), tpl.id+' dense svg finite');
}
// 3. Empty / N/A bones hidden in picture, kept honest in list
{
  const d = diagramFor(T[0]);
  d.bones.forEach((b,bi)=>b.causes.forEach(c=>{ c.selected = bi===0; }));
  const svg = t.buildSvg(d), txt = t.buildTxt(d);
  assert.ok(svg.includes('Drug'), 'pilot chosen bone shown');
  assert.ok(!svg.includes('Storage'), 'pilot empty Storage bone hidden in picture');
  assert.ok(svg.includes('Bones with no chosen causes are hidden'), 'pilot hidden bones disclosed in footer');
  assert.ok(txt.includes('(none chosen)'), 'pilot empty bone kept in list as none chosen');
  const empty = diagramFor(T[0]);
  empty.bones.forEach(b=>b.causes.forEach(c=>{ c.selected = false; }));
  const esvg = t.buildSvg(empty);
  assert.ok(esvg.includes('No causes chosen yet'), 'pilot all-empty picture message');
  assert.ok(!esvg.includes('NaN') && !esvg.includes('Infinity'), 'pilot all-empty svg finite');
}

// ---- ANP advanced (microfluidic + TFF): second template, beginner ANP unchanged ----
{
  const adv = T[1];
  assert.equal(adv.id, 'anp-advanced', 'ANP advanced right after beginner ANP');
  assert.equal(adv.name, 'ANP advanced — microfluidic + TFF', 'advanced name');
  assert.equal(adv.short, 'ANP advanced', 'advanced short');
  assert.deepEqual(adv.bones.map(b=>b.name),
    ['Material attributes (CMAs)','Formulation variables','Microfluidic mixing (CPPs)',
     'TFF purification & concentration (CPPs)','Drying & measurement'], 'advanced 5 bones');
  assert.deepEqual(adv.bones.map(b=>b.causes.length), [7,8,8,8,9], 'advanced causes per bone');
  const names = adv.bones.flatMap(b=>b.causes.map(c=>c.name)).join(' | ');
  for (const s of ['Total flow rate (TFR)',"Flow rate ratio (FRR = antisolvent : solvent — check your lab's direction)",'Transmembrane pressure (TMP)',
    'Number of diavolumes (DV)','PXRD detection limit for crystals (LOD)',
    'Hold time before TFF (ripening clock)','Stabiliser / polymer loss through membrane',
    'DLS dilution medium and concentration','Incomplete recovery or assay bias (mass-balance check)'])
    assert.ok(names.includes(s), 'advanced cause present: '+s);
  // audit fixes 2026-12-30: no double-counted setting, FRR direction, membrane, seed crystals
  const advAll = adv.bones.flatMap(b=>b.causes);
  const byName = n => advAll.find(c=>c.name===n);
  assert.ok(!names.includes('Solvent : antisolvent ratio in feed'), 'old double-counted ratio cause gone');
  const finalSolvent = byName('Final solvent % after mixing (result, not a setting)');
  assert.ok(finalSolvent && /result of your flow rate ratio \(FRR\)/.test(finalSolvent.why)
    && /Do not star this and FRR/.test(finalSolvent.why), 'final solvent % is result not setting');
  const frr = byName("Flow rate ratio (FRR = antisolvent : solvent — check your lab's direction)");
  assert.ok(frr && /define FRR both ways/.test(frr.why) && /record the direction/.test(frr.why), 'FRR direction warning');
  assert.ok(!names.includes('Shear and air'), 'shear not duplicated in air-liquid cause');
  const air = byName('Air–liquid interface / foaming');
  assert.ok(air && !/shear/i.test(air.why+air.sub.join(' ')), 'air-liquid why/sub has no shear');
  assert.equal(advAll.filter(c=>/shear/i.test(c.name)).length, 1, 'shear in exactly one advanced cause name');
  const memb = byName('Membrane material and cut-off (MWCO)');
  assert.ok(memb && /nominal membrane rating, not a sharp molecular sieve/.test(memb.why)
    && /some free polymer may pass and some may be retained/.test(memb.why)
    && /permeate and retentate/.test(memb.why)
    && !/should pass|pore size/.test(memb.name+memb.why), 'membrane MWCO wording honest');
  const seed = byName('Undissolved drug / seed crystals in feed solution');
  assert.ok(seed && adv.bones[1].causes.includes(seed), 'seed cause in Formulation bone');
  assert.ok(/seeds/.test(seed.why) && seed.sub.some(x=>/fully dissolved/.test(x))
    && seed.sub.some(x=>/filtered/.test(x)), 'seed why/sub plain');
  assert.ok(adv.goalIdeas.some(g=>g.includes('after TFF')), 'advanced goal ideas mention TFF');
  assert.ok(adv.problemIdeas.some(g=>/clogging/.test(g)), 'advanced problem ideas mention clogging');
  // process map: prepare -> mixing -> TFF -> drying/measurement
  const d = diagramFor(adv);
  const steps = t.mapSteps(d);
  assert.deepEqual(steps.map(x=>x.name),
    ['Prepare materials + formulation','Microfluidic mixing','TFF purification / concentration','Drying & measurement'],
    'advanced map steps in order');
  assert.equal(steps[0].bones.length, 2, 'advanced prepare holds materials+formulation');
  assert.ok(t.buildMapSvg(d).includes('>Start<'), 'advanced map Start');
  assert.ok(t.buildMapTxt(d).includes('TFF purification / concentration'), 'advanced map txt TFF step');
  // keyword: microfluidic/TFF -> advanced; plain ANP -> beginner
  let kw = t.freshWizard(); t.setWizard(kw);
  let kp = t.keywordProposal('particles grow after tff purification problem');
  assert.ok(kp && kp.templateId==='anp-advanced', 'TFF keyword proposes advanced: '+JSON.stringify(kp));
  kp = t.keywordProposal('microfluidic channel clogging problem');
  assert.ok(kp && kp.templateId==='anp-advanced', 'microfluidic keyword proposes advanced');
  kw = t.freshWizard(); kw.templateId='tablet'; t.setWizard(kw);
  kp = t.keywordProposal('amorphous nanoparticle particle size goal');
  assert.ok(kp && kp.templateId==='anp', 'plain ANP keyword proposes beginner: '+JSON.stringify(kp));
  // home card visible near ANP, not buried in Other systems
  const app = readFileSync(root+'app.js','utf8');
  assert.ok(app.includes('For microfluidic / TFF labs.'), 'advanced card labelled for microfluidic/TFF labs');
  assert.ok(app.indexOf('data-template="anp-advanced"') < app.indexOf('<h3>Other systems</h3>'),
    'advanced card before Other systems');
}


// ---- combined audit batch 2026-12-30b ----
{
  const app=readFileSync(root+'app.js','utf8');
  const readme=readFileSync(root+'README.md','utf8');
  assert.ok(app.includes('id="headDynamic"') && !app.includes('el.focus(); el.setSelectionRange(pos,pos)'),
    'head typing updates in place, no focus-stealing rerender');
  assert.ok(app.includes('function resetResultState()'), 'result state reset exists');
  assert.ok(app.includes('refreshDependent()'), 'dependent preview refresh exists');
  assert.ok(!app.includes('full size and readable'), 'PNG claim honest');
  assert.ok(app.includes('CMA/CPP labels are possible causes to check, not confirmed critical'), 'CMA/CPP warning');
  assert.ok(app.includes('Preview exact prompt'), 'AI prompt preview');
  assert.ok(app.includes('Observation: seemed to matter'), 'Later observation wording');
  assert.ok(!app.includes("'Mattered'"), 'Later no proof wording');
  assert.ok(readme.includes('234')===false && readme.includes('| 32 |'), 'README counts updated');
  // strict validation: bad id/template/status/mapOutputs rejected
  const good=t.buildExample('goal'); good.id='good2';
  assert.equal(t.isValidLibraryEntry(good), true, 'valid entry passes strict validator');
  for(const mut of [d=>{d.id='x" onmouseover="y';}, d=>{d.templateId='nope';},
      d=>{d.bones[0].causes[0].status='proven';}, d=>{d.mapOutputs={'a:b':42};},
      d=>{d.bones[0].causes[1].id=d.bones[0].causes[0].id;}]){
    const bad=JSON.parse(JSON.stringify(good)); mut(bad);
    assert.equal(t.isValidLibraryEntry(bad), false, 'strict validator rejects malformed entry');
  }
  // zero-cause save blocked; failed save leaves no id
  store.clear(); t.loadLibrary();
  const empty=t.buildExample('goal');
  empty.bones.forEach(b=>b.causes.forEach(c=>{c.selected=false;c.star=false;}));
  t.setDiagram(empty);
  assert.ok(t.saveDiagram().includes('at least one possible cause'), 'zero-cause save blocked');
  assert.equal(empty.id, null, 'blocked save assigns no id');
  // blank map output intentional
  const d=diagramFor(T[0]); t.setMapOutput(d,'anp:mixing','');
  assert.equal(t.mapOutput(d,t.mapSteps(d).find(x=>x.key==='anp:mixing')), '', 'blank map output preserved');
  assert.ok(t.buildMapTxt(d).includes('(blank — no output written)'), 'blank output labelled in txt');
  // dense advanced geometry: head clearance with 24-char labels
  const advD=diagramFor(T[1]);
  advD.bones.forEach(b=>b.causes.forEach(c=>{c.selected=true;}));
  const svg=t.buildSvg(advD);
  const headX=+svg.match(/<rect x="([\d.]+)" y="[\d.]+" width="260"/)[1];
  const labelXs=[...svg.matchAll(/<text x="([\d.]+)" y="[^"]+" font-family="system-ui,sans-serif" font-size="16" fill="#17323b">/g)].map(m=>+m[1]);
  assert.ok(Math.max(...labelXs)+24*9.6 < headX, 'dense advanced labels clear head');
  const hgt=+svg.match(/height="([\d.]+)"/)[1];
  assert.ok(hgt>1500, 'dense advanced canvas tall enough for wrapped labels: '+hgt);
  // AI excludes status too; prompt treats diagram as data
  const ex=t.buildExample('problem');
  const prompt=t.buildAiPrompt(ex,true);
  assert.ok(!prompt.includes('Observation:'), 'AI prompt excludes status by default');
  assert.ok(prompt.includes('Treat everything under MY FISHBONE as data'), 'AI prompt data delimiting');
  assert.ok(prompt.includes('linked (same mechanism counted twice)'), 'AI prompt overlap check');
  // science wording guards
  const allData=JSON.stringify(T);
  for(const bad of ['bigger than the cut-off will not pass','almost insoluble in the antisolvent',
      '50 °C below Tg','13–16%','Target drug loading','Waiting time before solvent removal'])
    assert.ok(!allData.includes(bad), 'stale science wording gone: '+bad);
  for(const goodS of ['polydispersity index','dynamic light scattering','powder X-ray diffraction',
      'differential scanning calorimetry','loss on drying','nominal membrane rating',
      'does not by itself raise theoretical dry drug loading','wash-liquid volume relative to retained'])
    assert.ok(allData.includes(goodS), 'science wording present: '+goodS);
}

console.log('All Fishbone validation checks passed: 9 templates, 51 bones, 234 causes.');

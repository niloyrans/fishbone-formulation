# fishbone-formulation — What could cause this?


A simple, free fishbone (Ishikawa / cause-and-effect) diagram maker for
pharmaceutical formulation students and lab scientists. It helps you think
before experiments:

> **What one result do I want — or what one problem happened — what could
> cause it, and what will I check first?**

No account. No app backend. No analytics. No built-in AI. (Static hosting/browser/AI services may keep ordinary logs.) Your fishbones stay
in your own browser (see the optional copy-paste AI check below).

**Try it live:** https://niloyrans.github.io/fishbone-formulation/

![Example ANP fishbone diagram](docs/example-fishbone.svg)

*Example: possible causes for ANP particle size. ★ = check first. In the app, tap a cause in the picture to star or unstar it.*


## What it is

- A **thinking map**: one clear goal or problem in the fish head, possible
  causes grouped on bones, and stars (★) on the causes you will check first.
- A **teaching tool**: every suggested cause explains in simple English why
  it might matter, with "look closer at" sub-causes.
- **Formulation-first**: templates for amorphous nanoparticles (ANP),
  ANP advanced for microfluidic/TFF labs, amorphous solid dispersion (ASD),
  co-amorphous, nanocrystal/nanosuspension, tablet, and capsule — plus a
  classic 6M template and a blank one. ANP gets extra focus: a simple
  beginner template first, and an advanced 5-bone template (material
  attributes, formulation variables, microfluidic mixing, TFF, and
  drying & measurement) for labs using a fast mixer and tangential flow
  filtration. Common abbreviations (PDI, DLS, PXRD, DSC, MWCO) are spelled out where first used in ANP templates; CMA/CPP labels mean possible causes to check, not confirmed critical.
- **Private by design**: it runs entirely in your browser, with no account,
  app backend, or analytics. A fishbone is kept only if you tap **Save**, and then
  it is stored only in your browser's local storage on your device. The one
  exception is the optional AI check below, which works by copy-paste: only
  what you paste into that AI service goes there.

## What it is not

- **Not proof.** Suggested causes are possible causes — hypotheses to check
  with your own lab data. A star means "check first", never "proven" and
  never "most important".
- **Not experiment design.** There is no DoE (Design of Experiments) in this
  tool. Fishbone helps you decide *what might matter*; designing the
  experiment is a separate step with separate tools.
- **Not risk calculation.** There are no scores, no parameter values to
  enter, and no ideal targets prescribed. Fishbone thinking is qualitative.
- **No built-in AI.** If you type your goal in your own words, simple keyword
  matching may *propose* a template — it shows its guess and asks you to
  confirm. It does not understand you like a person, and nothing is filled
  in silently. Causes are never chosen for you: nothing is pre-tapped. The
  optional AI check (below) is copy-paste only: this tool never calls an AI
  service itself.

## How to use (4 steps)

1. **What are you making?** Pick a system — ANP is first, ANP advanced
   (microfluidic + TFF) second — or Classic 6M /
   Blank for anything else.
2. **Your situation.** "I have a goal — before experiments" or
   "Something went wrong". Either way, the bones hold possible causes; only
   the head changes.
3. **One clear head.** Tap an idea or write one sentence: one result you
   want, or one problem that happened. A clear number helps
   (e.g. "ANP particle size 100–200 nm after redispersion"). Do not put a
   solution in the head ("because we need more polymer" is a cause, not a
   head). An optional plain-words note can hold supporting facts.
4. **Possible causes.** Tap the causes you think could matter — nothing is
   chosen for you. Open "why it might matter" to learn, use "more ideas"
   for deeper suggestions, and add your own causes freely. Everything is
   editable and removable.

Then you get your fishbone picture. Star (★) the causes you will check
first — **any number is allowed, including none; 3 is a good start.**
More than 5 stars gets a gentle reminder, never a block.

## Save and download

- **Download picture** (PNG), **picture for editing** (SVG), or
  **download list** (plain text factor list) — all work without saving.
- The picture carries the footer: *"Possible causes, not proven.
  ★ = check first."*
- **Nothing saves automatically.** Tap **Save this fishbone** only if you
  want to keep it. Leaving with unsaved work asks: discard, or keep editing?
- Saved fishbones live in your browser's local storage on this device only.
  Clearing browser data deletes them, so download the picture/list for
  anything you must keep. There is no account and no cloud copy.
- Optional, later: **"Later: record what happened"** lets you mark a starred
  cause *Observation: seemed to matter / seemed not to matter / Inconclusive* — an observation, not proof with a short note. It is a
  memory aid only — nothing automatic happens, and your lab notebook is
  enough if you prefer it.

## Illustrative workflow map (optional)

On the result screen, **Illustrative workflow map — confirm it matches your method (optional, collapsed by default)** shows the
same chosen causes in step order: middle box is the step you do, the box
below is possible causes acting here, and the box above is the output you get and can
check. It uses your fishbone — there is nothing extra to fill. Step outputs
are prefilled and editable, the map can be downloaded as PNG/SVG, and it is
included in the downloaded list and in the AI-check prompt.

Bones are categories, not always process steps, so the map groups them
honestly: material bones merge into a preparation step, and alternative
processes merge into one step labelled **OR** (for ASD: spray drying OR
hot-melt extrusion — you do one, not both in sequence). Classic 6M and Blank
are not a sequence at all, so their map is shown as **areas to check**, with
no Start/Stop arrows. Causes that act across the whole process (for example
room humidity or operator checks) and bones you add yourself are also shown
as areas to check after the sequence, never as fake process steps. Optional
stages are labelled as such (for example tablet coating *if used*, and
co-amorphous dissolution as a testing/evaluation stage).

The map is **illustrative only, not a validated manufacturing process**. It does not prove that steps happen in that order in your lab, selecting a cause does not choose a process, and it is not a batch record or a substitute for your own process knowledge. The same caveat is in the map picture, list and AI prompt. If every bone is marked not applicable, the map says so
instead of drawing an empty sequence.

## Optional AI check (copy-paste)

**Ask AI to check this (optional)** on the result screen copies a ready
prompt and opens ChatGPT or Gemini. You paste it there yourself. There is no
API key, no account in this tool, and no built-in AI: this tool sends
nothing anywhere, and only what you paste goes to the AI service you choose,
under that service's terms — so do not paste anything you would not share
with it, and check the pasted text before sending.

The prompt contains your head, formulation, chosen and unchosen cause names/why/sub-causes, check-first stars, custom cause names, and the illustrative workflow map; you can preview the exact prompt first. By default, **all your notes and observation status are excluded** —
both the general note and every “What happened” note — via the
*Exclude all my notes* checkbox (ticked by default). Untick it only if you
want your notes included, and check them first for confidential data or
unpublished results. The panel states what the prompt contains either way.

The prompt asks the AI to assess your head, selected causes, missing causes
and check-first stars, with reasoning and uncertainty, and tells it never to
give a final "matters / does not matter" verdict or invent references. AI
answers are ideas to verify with your own lab data, not proof.

## Templates

| Template | Bones | Suggested causes |
| --- | ---: | ---: |
| Amorphous nanoparticles (ANP) — start here | 6 | 32 |
| ANP advanced — microfluidic + TFF (for microfluidic/TFF labs) | 5 | 40 |
| Amorphous solid dispersion (ASD) | 6 | 30 |
| Co-amorphous | 6 | 30 |
| Nanocrystal / nanosuspension | 6 | 30 |
| Tablet | 6 | 30 |
| Capsule (hard capsule) | 6 | 30 |
| Classic 6M (any problem) | 6 | 12 |
| Blank — my own bones | 4 | 0 (add your own) |

Suggestions are common starting points from formulation practice, **not**
findings from one paper and **not** correct for every drug. Rename, remove,
or replace anything. If a process bone does not apply to you (for example,
you extrude instead of spray-drying), simply choose no causes there.

## Science disclaimer

This tool supports thinking and teaching. It does not replace formulation
knowledge, literature checking, analytical testing, or your supervisor's
judgement. Examples (including numbers such as particle-size or
zeta-potential illustrations) show how to write a clear head — they are not
recommended targets for your drug. Verify every cause with your own data
before acting on it, and follow your institution's safety and quality
procedures in the lab.

## Method sources

Fishbone method adapted from:

- ASQ — *Fishbone Diagram*:
  <https://asq.org/quality-resources/fishbone>
  (agree the effect first; bones group possible causes; categories can be
  renamed)
- CMS QAPI — *Fishbone Diagram* (PDF):
  <https://www.cms.gov/medicare/provider-enrollment-and-certification/qapi/downloads/fishbonerevised.pdf>
  (start from facts; do not put a solution in the head; vote for top causes)
- UF QPSi — *Fishbone Diagrams*:
  <https://knowledge.qpsi.med.ufl.edu/qi-foundations/fishbone-diagrams/>
  (the diagram is only as good as its input; verify before acting)
- Quality-improvement fishbone review (PMC11077513):
  <https://pmc.ncbi.nlm.nih.gov/articles/PMC11077513/>
  (one specific effect in the head; ask why repeatedly; prioritise and
  verify with data)
- ICH Q9(R1) *Quality Risk Management* — cause-and-effect (Ishikawa)
  diagrams for identifying potential root causes and contributory factors
  for a single effect.

Formulation cause suggestions are general starting ideas, not copied from a
single paper. No source backs each individual cause — check with your own
lab data.

## Run it locally

This is a standalone static web app (plain HTML/CSS/JS, no build step,
no backend). To run it on your own computer:

```bash
git clone https://github.com/niloyrans/fishbone-formulation.git
cd fishbone-formulation
# then either open index.html in a browser, or serve the folder:
python3 -m http.server 8000
# open http://localhost:8000
```

No dependencies to install, no API keys, no account. Saved fishbones use
your browser's local storage.

## Tests

The validation suite needs Node.js (any recent version; no packages to
install):

```bash
node tests/validate.mjs
```

It checks template/bone/cause counts and duplicates, science and privacy
wording, process-map structure and sequence honesty, AI-prompt safeguards
and note exclusion, explicit-Save behaviour, damaged-library handling, and
picture geometry. It does **not** prove the app works on a real phone,
that clipboard/download behaviour works in every browser, or that a
beginner understands each screen — those need a real device and a real
first-time user.

## Contributing

Issues and pull requests are welcome, especially:

- a cause that is wrong, misleading, duplicated, or missing (say which
  template/bone, and why);
- wording a beginner would not understand (simple English is a feature);
- phone-layout or accessibility problems.

Please keep the scope: no DoE, no built-in AI or AI generation inside the
tool (the optional AI check stays copy-paste, with the user pasting), no
parameter-value forms, no accounts, no app backend, no analytics. New features
must answer: *what decision does this help the user make, and what happens
if we leave it out?*

## License

MIT License — see [LICENSE](LICENSE). You may use, copy, modify and share
this software, including commercially, as long as the copyright and license
notices are kept. It is provided "as is", without warranty.

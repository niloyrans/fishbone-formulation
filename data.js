// Fishbone templates — starting ideas, not proof. Verify with your own lab data.
// 9 templates, 51 bones, 234 suggested causes.
window.FISHBONE_TEMPLATES = [
 {
  "id": "anp",
  "name": "Amorphous nanoparticles (ANP)",
  "short": "ANP",
  "desc": "Drug-rich amorphous particles made by precipitation (antisolvent method) — high loading, redispersion is key. Other ANP methods: use Blank/6M and rename bones.",
  "goalIdeas": [
   "Particle size after redispersion within my target (add your number + method)",
   "Uniform particle size (low PDI (polydispersity index — size-distribution width))",
   "High drug loading with good recovery",
   "Particles stay amorphous (no crystals detected) after drying",
   "Redisperses to original size after storage"
  ],
  "problemIdeas": [
   "Particles grow within hours after precipitation",
   "Dried powder will not redisperse to nano size",
   "Crystals appear during drying or storage",
   "Particle size varies a lot between repeat batches",
   "Recovery / yield is low"
  ],
  "bones": [
   {
    "name": "Drug",
    "prompt": "What about the drug itself could change the result?",
    "causes": [
     {
      "name": "Solubility in solvent vs antisolvent",
      "why": "Precipitation needs drug dissolved in the solvent and much less soluble in the final mixed liquid, enough to become supersaturated under these conditions. A small gap gives weak supersaturation and larger particles. The polymer need not be in the same stream as the drug.",
      "sub": [
       "Solubility in each liquid",
       "Salt form"
      ]
     },
     {
      "name": "Tg & crystallisation tendency",
      "why": "Glass transition temperature (Tg) and crystallisation tendency matter: a low-Tg or fast-crystallising drug, and the Tg of the actual mixture with residual liquid, affect mobility and how gently it must be dried/stored to stay amorphous.",
      "sub": [
       "Pure-drug and mixture Tg",
       "Time to crystallise in suspension"
      ]
     },
     {
      "name": "pKa / pH sensitivity",
      "why": "If the drug ionises with pH, antisolvent pH can change solubility, size and surface charge.",
      "sub": [
       "Antisolvent pH",
       "Zeta potential"
      ]
     },
     {
      "name": "Purity & starting form",
      "why": "Impurities or a different salt/polymorph can seed crystals and change precipitation batch to batch.",
      "sub": [
       "Supplier / lot",
       "Water content"
      ]
     }
    ]
   },
   {
    "name": "Polymer & stabilizer",
    "prompt": "What protects particles from joining or crystallising?",
    "causes": [
     {
      "name": "Polymer type & grade / MW",
      "why": "Polymer coats particles and can slow crystallisation; grade and molecular weight (MW) change viscosity and how well it stays at the surface.",
      "sub": [
       "HPMCAS / PVPVA / HPMC type",
       "Viscosity grade"
      ]
     },
     {
      "name": "Drug : polymer ratio",
      "why": "Central trade-off and where target loading belongs: the dry drug:polymer ratio sets theoretical loading. More polymer often means smaller, stabler particles but lower loading; too much can raise viscosity. Compare target vs actual loading — actual can differ if drug or polymer is lost.",
      "sub": [
       "Target vs actual loading",
       "Ratio",
       "Recovery at that loading"
      ]
     },
     {
      "name": "Surfactant type & HLB",
      "why": "Poor surface fit gives weak protection. HLB (hydrophilic–lipophilic balance) and CMC (critical micelle concentration) are context-dependent descriptors, not universal selection rules; CMC varies with composition, salt and temperature. Above CMC, micelles may solubilise drug.",
      "sub": [
       "HLB value",
       "Micelle formation (CMC)"
      ]
     },
     {
      "name": "Stabilizer amount",
      "why": "Too little allows aggregation; too much can lower recovery and change dissolution.",
      "sub": [
       "Amount vs drug",
       "Free vs bound stabilizer"
      ]
     },
     {
      "name": "Stabilizer loss in processing",
      "why": "Polymer lost in washing/transfer leaves dried particles unprotected, so they may not redisperse.",
      "sub": [
       "Washing steps",
       "Transfer losses"
      ]
     }
    ]
   },
   {
    "name": "Solvent system",
    "prompt": "What are the liquids doing during precipitation?",
    "causes": [
     {
      "name": "Solvent type",
      "why": "Must dissolve the drug, mix with antisolvent, and be removable; polymer may be in either stream. Each choice changes all three.",
      "sub": [
       "Drug solubility in it",
       "Boiling point / removability"
      ]
     },
     {
      "name": "Antisolvent type & pH",
      "why": "Nucleation and aggregation happen here, so composition and pH shift size and charge.",
      "sub": [
       "Water vs buffer",
       "pH before/after mixing"
      ]
     },
     {
      "name": "Solvent : antisolvent ratio",
      "why": "Sets supersaturation — how strongly drug is pushed out of solution — strongly influencing size.",
      "sub": [
       "Ratio range",
       "Final solvent %"
      ]
     },
     {
      "name": "Drug concentration",
      "why": "Higher concentration risks larger particles/aggregation but gives more product per batch.",
      "sub": [
       "mg/mL in solvent",
       "Total batch volume"
      ]
     },
     {
      "name": "Temperature of liquids",
      "why": "Changes solubility, supersaturation and particle growth rate during precipitation.",
      "sub": [
       "Solvent temp",
       "Antisolvent temp"
      ]
     }
    ]
   },
   {
    "name": "Mixing / precipitation",
    "prompt": "How do the two liquids meet?",
    "causes": [
     {
      "name": "Addition order & rate",
      "why": "Fast, even mixing usually gives smaller, uniform particles; slow addition lets early particles grow while new ones form.",
      "sub": [
       "Drug into antisolvent or reverse",
       "Addition time"
      ]
     },
     {
      "name": "Mixing energy / stirring",
      "why": "Even mixing evens supersaturation; weak mixing creates zones where particles grow large.",
      "sub": [
       "Stirrer speed",
       "Vessel size/shape"
      ]
     },
     {
      "name": "Hold / waiting time before solvent removal",
      "why": "One clock from precipitation until solvent removal: extra waiting lets particles grow, coalesce or ripen. Record the whole interval and temperature — a hidden variable between batches.",
      "sub": [
       "Time from mixing to solvent removal",
       "Temperature while waiting"
      ]
     },
     {
      "name": "Batch scale",
      "why": "Same recipe can behave differently at larger scale because mixing patterns change.",
      "sub": [
       "Lab vs larger vessel",
       "Addition point"
      ]
     }
    ]
   },
   {
    "name": "Solvent removal & drying",
    "prompt": "How does liquid leave without harming particles?",
    "causes": [
     {
      "name": "Removal method & time",
      "why": "Leftover solvent plasticises particles and can cause growth/fusion; removal must be complete but gentle.",
      "sub": [
       "Evaporation / dialysis / TFF (tangential flow filtration)",
       "Time & vacuum"
      ]
     },
     {
      "name": "Drying temperature vs wet Tg",
      "why": "Drying near/above wet Tg (glass transition temperature of the wet particles) can fuse particles into agglomerates that won't redisperse. Tg′ is the freeze-concentrated glass transition used in freeze-drying.",
      "sub": [
       "Wet Tg estimate",
       "Product temperature",
       "Tg′ / collapse temperature (freeze-drying)"
      ]
     },
     {
      "name": "Lyophilise vs spray-dry",
      "why": "Drying method can decide redispersion; compare early at small scale.",
      "sub": [
       "Freezing rate (lyo)",
       "Inlet/outlet temp (spray)"
      ]
     },
     {
      "name": "Sugar / cryoprotectant",
      "why": "Sucrose/trehalose etc. can separate particles during freezing/drying and help redispersion — at cost of loading.",
      "sub": [
       "Type & amount",
       "Loading after adding"
      ]
     },
     {
      "name": "Residual solvent / moisture",
      "why": "Leftovers lower Tg and can trigger crystallisation in storage; also safety limits apply.",
      "sub": [
       "Residual solvent test",
       "Moisture (KF = Karl Fischer water test / LOD = loss on drying)"
      ]
     },
     {
      "name": "Isolation / concentration step",
      "why": "Centrifugation, filtration or TFF packs particles together and can stop redispersion.",
      "sub": [
       "Method used",
       "Force / pressure / time"
      ]
     },
     {
      "name": "Drug lost to liquid, walls or washing",
      "why": "Drug lost during processing lowers recovery even if particles form well.",
      "sub": [
       "Supernatant / filtrate assay",
       "Washing steps"
      ]
     }
    ]
   },
   {
    "name": "Storage & measurement",
    "prompt": "Could storage or the test mislead you?",
    "causes": [
     {
      "name": "Storage temperature & humidity",
      "why": "Heat/moisture speed amorphous-to-crystal change; storage is part of the formulation.",
      "sub": [
       "Packaging / desiccant",
       "40°C/75%RH vs room"
      ]
     },
     {
      "name": "Time before testing",
      "why": "Size drifts after preparation; different test times make batches incomparable.",
      "sub": [
       "Fresh vs aged",
       "Same time point each batch"
      ]
     },
     {
      "name": "DLS medium & dilution",
      "why": "DLS (dynamic light scattering) size depends on dilution and medium; wrong dilution gives wrong size. Keep identical dilution/medium, temperature and viscosity settings for honest comparison. PDI (polydispersity index) describes distribution width.",
      "sub": [
       "Dilution medium and factor",
       "Temperature / viscosity setting",
       "PDI (distribution width)"
      ]
     },
     {
      "name": "Filtration before DLS",
      "why": "Filtering before DLS (dynamic light scattering) removes large particles and can hide a real problem instead of fixing it.",
      "sub": [
       "Filter pore size",
       "Size before vs after filter"
      ]
     },
     {
      "name": "Redispersion method",
      "why": "Shaking/sonication/sampling must be identical, or differences are method, not formulation.",
      "sub": [
       "Sonication time/power",
       "Sampling position"
      ]
     },
     {
      "name": "Solid-state check (PXRD/DSC)",
      "why": "Staying amorphous must be checked, not assumed. PXRD (powder X-ray diffraction) and DSC (differential scanning calorimetry): no crystal peaks/signals means none detected by that method — very small amounts can hide.",
      "sub": [
       "PXRD (powder X-ray diffraction) peaks?",
       "DSC (differential scanning calorimetry) melting / Tg"
      ]
     },
     {
      "name": "Drug content assay method",
      "why": "Loading and recovery depend on how they are measured; a weak assay gives wrong numbers.",
      "sub": [
       "Extraction / dissolution of sample",
       "Calibration / recovery check"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "anp-advanced",
  "name": "ANP advanced — microfluidic + TFF",
  "short": "ANP advanced",
  "desc": "For microfluidic mixing + TFF labs. CMA/CPP labels are possible causes to check, not confirmed critical — criticality must be shown with your own data.",
  "goalIdeas": [
   "Particle size and PDI (polydispersity index — size-distribution width) after redispersion within my target (add number + method)",
   "High drug loading with good recovery after TFF",
   "Particles stay amorphous (no crystals detected) after drying",
   "Redisperses to original size after drying and storage",
   "Good yield after TFF purification and concentration",
   "Particle size repeats well between batches"
  ],
  "problemIdeas": [
   "Particles grow after TFF purification",
   "Crystals appear during drying or storage",
   "Recovery / yield after TFF is low",
   "Microfluidic channel keeps clogging",
   "Particle size changes when the sample is diluted for measurement",
   "Dried powder will not redisperse to nano size"
  ],
  "bones": [
   {
    "name": "Material attributes (CMAs)",
    "prompt": "What about the starting materials themselves could change the result?",
    "causes": [
     {
      "name": "Drug glass/melting behaviour and crystallisation tendency (Tg/Tm)",
      "why": "Crystallisation tendency and mixture Tg (glass transition temperature) affect mobility; low pure-drug Tg may contribute, but low melting point (Tm) alone does not prove poor glass-forming ability or instability. Residual liquid and process conditions matter too.",
      "sub": [
       "Pure-drug Tg/Tm and mixture Tg",
       "Crystallisation tendency",
       "Residual liquid"
      ]
     },
     {
      "name": "Polymer type, molecular weight and Tg",
      "why": "Polymer protects particles from joining and crystallising; type, molecular weight and its own Tg change viscosity, surface coverage and stability.",
      "sub": [
       "Polymer grade / MW",
       "Polymer Tg",
       "Viscosity of feed solution"
      ]
     },
     {
      "name": "Surfactant type, HLB and CMC",
      "why": "Surfactant can stabilise the new surface, but too little may not cover it. HLB (hydrophilic–lipophilic balance) and CMC (critical micelle concentration) are contextual descriptors, not universal rules; CMC varies with composition, salt and temperature, and not every surfactant has a simple CMC. Micelles may solubilise drug.",
      "sub": [
       "HLB value",
       "Concentration vs CMC",
       "Micelle formation"
      ]
     },
     {
      "name": "Cryoprotectant (sugar) type",
      "why": "Sugar can protect particles during freezing/drying and help redispersion; the wrong sugar or amount can also leave a sticky, slow-dissolving cake.",
      "sub": [
       "Sucrose / trehalose / other",
       "Cake appearance",
       "Redispersion after drying"
      ]
     },
     {
      "name": "Solvent and antisolvent pair",
      "why": "Precipitation needs drug dissolved in the solvent and much less soluble in the final mixed liquid, enough to become supersaturated under these conditions. Solvent-removal demand also depends on recipe, flows and purification endpoint. Polymer need not be in the same stream as drug.",
      "sub": [
       "Solubility in each liquid",
       "Miscibility of the pair",
       "Residual solvent risk"
      ]
     },
     {
      "name": "Membrane material and cut-off (MWCO)",
      "why": "MWCO (molecular weight cut-off) is a nominal membrane rating, not a sharp molecular sieve. Polymer size, shape, interactions, solvent and membrane conditions affect what passes: some free polymer may pass and some may be retained. Measure drug/polymer in permeate and retentate rather than assuming. Do not equate Da/kDa with nanoparticle diameter.",
      "sub": [
       "MWCO nominal rating",
       "Membrane + solvent compatibility",
       "Drug/polymer in permeate and retentate"
      ]
     },
     {
      "name": "Drug solubility gap, pKa and purity / lot",
      "why": "A small solubility gap gives weak precipitation; pKa makes solubility pH-sensitive; impurities or a new lot can seed crystals and change batches.",
      "sub": [
       "Solubility gap",
       "pKa vs process pH",
       "Supplier / lot / water content"
      ]
     }
    ]
   },
   {
    "name": "Formulation variables",
    "prompt": "What about the recipe amounts and ratios could change the result?",
    "causes": [
     {
      "name": "Drug concentration in feed",
      "why": "A more concentrated feed changes amount processed, supersaturation, viscosity and clogging chance. At the same dry drug-to-excipient ratio, higher feed concentration does not by itself raise theoretical dry drug loading; actual loading can change with selective loss or retention.",
      "sub": [
       "mg/mL in solvent stream",
       "Viscosity",
       "Clogging frequency"
      ]
     },
     {
      "name": "Undissolved drug / seed crystals in feed solution",
      "why": "Tiny undissolved drug crystals entering the mixer can act as seeds and grow into bigger crystals, making it look like the formulation failed when the feed was the problem.",
      "sub": [
       "Feed fully dissolved before mixing",
       "Feed filtered before mixing",
       "Visual / assay check of feed"
      ]
     },
     {
      "name": "Drug : polymer ratio",
      "why": "Central trade-off: more polymer often means smaller, stabler particles but lower drug loading; too much can raise viscosity.",
      "sub": [
       "Ratio by mass",
       "Loading achieved",
       "Particle size at each ratio"
      ]
     },
     {
      "name": "Drug : surfactant ratio",
      "why": "Too little surfactant may leave surface uncovered; too much can form micelles, change size measurement and add purification burden.",
      "sub": [
       "Ratio by mass",
       "Free surfactant after TFF",
       "Size vs ratio"
      ]
     },
     {
      "name": "pH and ionic strength",
      "why": "pH and salt can change drug solubility, surface charge and polymer behaviour, so size and stability can shift during mixing and TFF.",
      "sub": [
       "pH of each stream",
       "Salt / buffer strength",
       "Zeta potential"
      ]
     },
     {
      "name": "Sugar : ANP ratio",
      "why": "Too little sugar may not protect during drying; too much dilutes drug loading and can slow redispersion.",
      "sub": [
       "Ratio by mass",
       "Loading after drying",
       "Redispersion time"
      ]
     },
     {
      "name": "Final solvent % after mixing (result, not a setting)",
      "why": "Final solvent % is the result of your flow rate ratio (FRR) and what is in each feed stream, not a separate setting. It affects supersaturation, size and PDI, and how much solvent TFF must remove. Do not star this and FRR as if they were two different causes.",
      "sub": [
       "Final solvent % after mixing",
       "Worked out from FRR + feed composition",
       "Size vs final solvent %"
      ]
     },
     {
      "name": "Total solids concentration",
      "why": "Feed total solids/viscosity can affect yield, fouling and aggregation. It is related to stream concentrations and flows — and different from post-TFF solids — so do not star it as a separate vote for the same mechanism as drug concentration/ratios.",
      "sub": [
       "Feed total solids / viscosity",
       "Post-TFF solids",
       "Related: drug concentration and ratios"
      ]
     }
    ]
   },
   {
    "name": "Microfluidic mixing (CPPs)",
    "prompt": "What about how the streams mix could change the result?",
    "causes": [
     {
      "name": "Total flow rate (TFR)",
      "why": "Total flow rate changes mixing and residence time in a mixer-dependent way: higher flow can improve mixing for a particular mixer, but may shorten residence time or change regime, and raises pressure. Do not assume faster is always more uniform.",
      "sub": [
       "TFR setting",
       "Pressure at mixer",
       "Size vs TFR"
      ]
     },
     {
      "name": "Flow rate ratio (FRR = antisolvent : solvent — check your lab's direction)",
      "why": "Here FRR means antisolvent flow divided by solvent flow. Labs and papers define FRR both ways, so always record the direction together with the value. FRR sets dilution and supersaturation at mixing, so it can strongly change size and PDI.",
      "sub": [
       "FRR value + direction recorded",
       "Your lab's FRR definition",
       "Size vs FRR"
      ]
     },
     {
      "name": "Mixing temperature",
      "why": "Temperature changes solubility, viscosity and crystallisation speed during the short mixing moment.",
      "sub": [
       "Stream temperatures",
       "Room vs controlled",
       "Size vs temperature"
      ]
     },
     {
      "name": "Pump pulsation / flow stability",
      "why": "Pulsing or drifting flow makes the ratio at the mixer wander, so one batch can contain particles made under different conditions.",
      "sub": [
       "Pump type",
       "Flow trace stability",
       "PDI vs pump setting"
      ]
     },
     {
      "name": "Channel clogging / fouling",
      "why": "Build-up in the channel narrows it during a run, changing mixing and pressure until particles grow or the run stops.",
      "sub": [
       "Pressure rise over run",
       "Run length before clog",
       "Cleaning method"
      ]
     },
     {
      "name": "Hold time before TFF (ripening clock)",
      "why": "Fresh particles can grow or crystallise while waiting; the clock starts at mixing, not at TFF.",
      "sub": [
       "Minutes mix-to-TFF",
       "Size vs hold time",
       "Temperature while waiting"
      ]
     },
     {
      "name": "Mixer geometry / channel size",
      "why": "Channel shape and size set how fast and evenly streams mix; results from one mixer may not transfer to another.",
      "sub": [
       "Mixer type",
       "Channel dimensions",
       "Scale-up comparability"
      ]
     },
     {
      "name": "Which stream carries polymer / surfactant",
      "why": "Stabiliser must reach the new particle surface quickly; putting it in the solvent or antisolvent stream can change coverage and size.",
      "sub": [
       "Polymer in which stream",
       "Surfactant in which stream",
       "Size by stream choice"
      ]
     }
    ]
   },
   {
    "name": "TFF purification & concentration (CPPs)",
    "prompt": "What about tangential flow filtration (TFF) could change the result?",
    "causes": [
     {
      "name": "Transmembrane pressure (TMP)",
      "why": "Higher TMP can raise flux but also compact particles/fouling layer on the membrane and stress the suspension; too low makes the step very long.",
      "sub": [
       "TMP setting",
       "Flux over time",
       "Size before vs after TFF"
      ]
     },
     {
      "name": "Crossflow rate / shear",
      "why": "Crossflow sweeps the membrane and limits fouling, but high shear and repeated pumping can aggregate fragile particles.",
      "sub": [
       "Crossflow rate",
       "Pump passes",
       "Size vs crossflow"
      ]
     },
     {
      "name": "Number of diavolumes (DV)",
      "why": "One diavolume is wash-liquid volume relative to retained liquid volume (for constant-volume washing). More wash can clear things that pass the membrane, but need not clear a retained stabiliser, and may change stability or recovery. Diafiltration liquid composition (pH, salt, solvent, stabiliser) matters too.",
      "sub": [
       "Diavolumes and washing mode",
       "Wash liquid composition",
       "Solvent/stabiliser in permeate"
      ]
     },
     {
      "name": "Concentration factor / final concentration",
      "why": "Concentrating raises particle crowding and viscosity, which can drive aggregation and fouling near the end of TFF.",
      "sub": [
       "Start vs final volume",
       "Final mg/mL",
       "Size vs concentration"
      ]
     },
     {
      "name": "Air–liquid interface / foaming",
      "why": "Foam and air surfaces in the reservoir and tubing can collect particles and surfactant, causing aggregation and loss, which changes size and recovery.",
      "sub": [
       "Foaming observed",
       "Air in reservoir / tubing",
       "Recovery after TFF"
      ]
     },
     {
      "name": "Time and temperature during TFF",
      "why": "A long, warm TFF step gives particles time to grow or crystallise before drying.",
      "sub": [
       "TFF duration",
       "Suspension temperature",
       "Size vs TFF time"
      ]
     },
     {
      "name": "Stabiliser / polymer loss through membrane",
      "why": "If protective polymer or surfactant passes into permeate, particles can lose protection and grow during or after TFF.",
      "sub": [
       "Polymer in permeate",
       "Surfactant in permeate",
       "Size after each DV"
      ]
     },
     {
      "name": "Membrane fouling / flux decay",
      "why": "Fouling is a possible mechanism and flux decay is a clue/sign, linked to TMP/crossflow — not automatically a separate cause. It slows purification, lengthens the step and can trap particles, lowering yield.",
      "sub": [
       "Flux vs time (clue)",
       "Related: TMP and crossflow",
       "Particles/drug left in membrane/tubing"
      ]
     }
    ]
   },
   {
    "name": "Drying & measurement",
    "prompt": "What about drying, or how you measure, could change the result you see?",
    "causes": [
     {
      "name": "Drying temperature vs wet Tg / collapse",
      "why": "Product temperature vs formulation wet Tg (glass transition of wet particles), Tg′ (glass transition of maximally freeze-concentrated solution, freeze-drying) and collapse temperature are different things. Exceeding them risks structural collapse/fusion; collapse is not proof of crystallisation. Spray drying and freeze-drying stresses differ — say which you use. Residual solvent lowers wet Tg.",
      "sub": [
       "Product temperature",
       "Wet Tg vs Tg′ vs collapse temperature",
       "Spray-dry or freeze-dry?"
      ]
     },
     {
      "name": "Freezing rate / shelf temperature (if lyophilised)",
      "why": "Freezing speed and shelf temperature set ice structure and concentration stress, which can aggregate particles before drying even starts.",
      "sub": [
       "Freezing rate",
       "Shelf temperature",
       "Size after freeze–thaw"
      ]
     },
     {
      "name": "Residual solvent / moisture",
      "why": "Leftover solvent or water plasticises the amorphous drug, lowering Tg and speeding crystallisation during storage.",
      "sub": [
       "Residual solvent assay",
       "Moisture (KF = Karl Fischer / loss on drying)",
       "Tg of dried powder"
      ]
     },
     {
      "name": "DLS dilution medium and concentration",
      "why": "Diluting for DLS (dynamic light scattering) can dissolve micelles, desorb stabiliser or change ionic strength, so measured size/PDI (polydispersity index) may not match the real suspension. Sampling, dust/large aggregates and intensity bias matter.",
      "sub": [
       "Dilution medium and factor",
       "Viscosity / temperature setting",
       "Representative sampling"
      ]
     },
     {
      "name": "Filtration before measurement (pore / adsorption)",
      "why": "Filtering can remove large particles you needed to see, or adsorb drug/polymer, making size and assay look better than reality.",
      "sub": [
       "Filter pore size",
       "Filtered vs unfiltered",
       "Recovery through filter"
      ]
     },
     {
      "name": "PXRD detection limit for crystals (LOD)",
      "why": "PXRD (powder X-ray diffraction) only shows crystals above its detection limit (LOD): “no peaks” means none detected by that method, not proof of zero crystals. LOD here is detection limit, not loss on drying.",
      "sub": [
       "Detection limit with spiked crystals",
       "Sample amount",
       "DSC (differential scanning calorimetry) as second check"
      ]
     },
     {
      "name": "DSC Tg measurement conditions",
      "why": "DSC (differential scanning calorimetry) heating rate, pan type and moisture change measured Tg, so values are only comparable under stated conditions.",
      "sub": [
       "Heating rate",
       "Pan type",
       "Moisture before DSC"
      ]
     },
     {
      "name": "Redispersion method / energy",
      "why": "How you redisperse (shaking, vortex, sonication, time) decides the size you measure; gentle and harsh methods answer different questions.",
      "sub": [
       "Method and time",
       "Energy input",
       "Size vs method"
      ]
     },
     {
      "name": "Incomplete recovery or assay bias (mass-balance check)",
      "why": "Incomplete recovery or assay bias can look like low loading. Mass balance is the check that distinguishes them: drug in product, permeate, washes, membrane/tubing and filter. A selective assay also distinguishes intact drug from degradants.",
      "sub": [
       "Drug in product + permeate + washes",
       "Assay specificity / degradation",
       "Recovery %"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "asd",
  "name": "Amorphous solid dispersion (ASD)",
  "short": "ASD",
  "desc": "Drug dispersed in polymer by spray drying or hot-melt extrusion.",
  "goalIdeas": [
   "Fully amorphous (no crystals detected) after manufacture",
   "Faster dissolution than crystalline drug, supersaturation maintained",
   "Stays amorphous on storage (hot/humid)",
   "Good powder flow and compactibility for tableting",
   "High drug loading without phase separation"
  ],
  "problemIdeas": [
   "Crystals appear on storage",
   "Dissolution is fast then crashes (precipitation)",
   "Powder flow is poor / sticky",
   "Extrudate is cloudy or has unmelted drug",
   "Residual solvent too high"
  ],
  "bones": [
   {
    "name": "Drug",
    "prompt": "What about the drug could change the result?",
    "causes": [
     {
      "name": "Drug loading vs solubility in polymer",
      "why": "Above the drug's solubility in the polymer, the ASD is supersaturated and crystallisation/phase separation risk rises.",
      "sub": [
       "Loading %",
       "Estimated solubility in polymer"
      ]
     },
     {
      "name": "Tg, melting point & crystallisation tendency",
      "why": "Sets heat/moisture tolerance and whether HME temperatures are safe.",
      "sub": [
       "Drug Tg / Tm",
       "Crystallisation speed"
      ]
     },
     {
      "name": "Thermal & chemical stability",
      "why": "TGA onset is a first screen — degradation can happen without mass loss; confirm with impurity assay (HPLC).",
      "sub": [
       "Degradation onset (TGA)",
       "Impurities after process"
      ]
     },
     {
      "name": "Solubility in spray-drying solvent (spray drying only)",
      "why": "Drug and polymer need a common solvent for uniform dispersion; poor solubility gives uneven particles.",
      "sub": [
       "Solvent choice",
       "Solution clarity"
      ]
     },
     {
      "name": "Drug–polymer interaction",
      "why": "H-bonding/ionic interaction can stabilise amorphous state and inhibit crystallisation in solution.",
      "sub": [
       "FTIR shifts",
       "Miscibility estimate"
      ]
     }
    ]
   },
   {
    "name": "Polymer & excipients",
    "prompt": "What keeps drug amorphous and dissolving?",
    "causes": [
     {
      "name": "Polymer type (HPMCAS, PVPVA, Soluplus…)",
      "why": "Polymers differ in dissolution pH, moisture uptake, Tg and crystallisation inhibition ('parachute').",
      "sub": [
       "Dissolution pH of polymer",
       "Polymer Tg"
      ]
     },
     {
      "name": "Polymer grade / viscosity",
      "why": "Grade changes spray solution viscosity and melt viscosity/processability.",
      "sub": [
       "Viscosity grade",
       "Molecular weight"
      ]
     },
     {
      "name": "Surfactant / plasticizer",
      "why": "Can improve dissolution/processability but may lower Tg and physical stability.",
      "sub": [
       "Type & %",
       "Effect on Tg"
      ]
     },
     {
      "name": "Moisture uptake (hygroscopicity)",
      "why": "Absorbed water plasticises ASD (lowers Tg) and invites crystals.",
      "sub": [
       "Moisture sorption",
       "Storage RH"
      ]
     },
     {
      "name": "Other excipients in final dosage form",
      "why": "Fillers/disintegrants/lubricant can help or harm ASD dissolution and stability in tablet/capsule.",
      "sub": [
       "Disintegrant level",
       "Lubricant mixing"
      ]
     }
    ]
   },
   {
    "name": "Spray drying (if used)",
    "prompt": "What happens in the dryer? If you use extrusion instead, choose no causes here.",
    "causes": [
     {
      "name": "Inlet / outlet temperature",
      "why": "Outlet temp drives residual solvent/moisture; too hot risks degradation, too cool leaves solvent.",
      "sub": [
       "Outlet temp",
       "Product temp"
      ]
     },
     {
      "name": "Feed rate & solids content",
      "why": "Changes droplet size, drying load and residual solvent.",
      "sub": [
       "Solids %",
       "Feed mL/min"
      ]
     },
     {
      "name": "Atomisation (nozzle, gas flow)",
      "why": "Sets droplet/particle size, surface area, flow and moisture uptake.",
      "sub": [
       "Nozzle type",
       "Atomising gas rate"
      ]
     },
     {
      "name": "Solvent system",
      "why": "Mixed solvents evaporate at different rates, causing uneven precipitation/phase separation.",
      "sub": [
       "Solvent ratio",
       "Evaporation rates"
      ]
     },
     {
      "name": "Chamber / cyclone recovery",
      "why": "Fine particles lost or stuck on walls change yield and particle size of collected powder.",
      "sub": [
       "Yield %",
       "Wall deposition"
      ]
     }
    ]
   },
   {
    "name": "Hot-melt extrusion (if used)",
    "prompt": "What happens in the extruder? If you spray-dry instead, choose no causes here.",
    "causes": [
     {
      "name": "Barrel temperature profile",
      "why": "Must soften polymer/dissolve drug without degrading either.",
      "sub": [
       "Zone temperatures",
       "Die temp"
      ]
     },
     {
      "name": "Screw speed, design & residence time",
      "why": "Controls mixing, shear and time at heat; kneading blocks improve dispersion but add heat/shear.",
      "sub": [
       "rpm",
       "Residence time"
      ]
     },
     {
      "name": "Feed rate & feed consistency",
      "why": "Uneven feeding changes fill, torque, melt temp and uniformity.",
      "sub": [
       "kg/h",
       "Feeder type"
      ]
     },
     {
      "name": "Torque / melt pressure",
      "why": "Signals processability; high torque can mean too cold/viscous, low can mean degradation/plasticisation.",
      "sub": [
       "Torque %",
       "Die pressure"
      ]
     },
     {
      "name": "Cooling of extrudate",
      "why": "Slow cooling gives crystals time to form; fast cooling freezes amorphous state.",
      "sub": [
       "Cooling belt/air",
       "Time to room temp"
      ]
     }
    ]
   },
   {
    "name": "Milling, handling & downstream",
    "prompt": "What happens after ASD is made?",
    "causes": [
     {
      "name": "Milling method & particle size",
      "why": "Milling adds heat/surface area; size affects dissolution, flow and moisture uptake.",
      "sub": [
       "Mill type/screen",
       "Particle size D90"
      ]
     },
     {
      "name": "Humidity exposure during handling",
      "why": "Even short humid exposure can start surface crystallisation, esp. spray-dried high-surface powder.",
      "sub": [
       "Room RH",
       "Open time"
      ]
     },
     {
      "name": "Residual solvent / moisture",
      "why": "Lowers Tg, threatens stability and must meet safety (ICH Q3C) limits.",
      "sub": [
       "GC residual solvent",
       "KF moisture (Karl Fischer water test)"
      ]
     },
     {
      "name": "Blending / compression into tablet",
      "why": "Compression force/heat and excipients can induce crystallisation or slow dissolution.",
      "sub": [
       "Compression force",
       "Tablet dissolution vs powder"
      ]
     },
     {
      "name": "Packaging & storage",
      "why": "Moisture-barrier packaging/desiccant often decide ASD shelf life.",
      "sub": [
       "Blister/bottle type",
       "Desiccant"
      ]
     }
    ]
   },
   {
    "name": "Storage & measurement",
    "prompt": "Could storage or testing mislead you?",
    "causes": [
     {
      "name": "Storage temperature vs Tg",
      "why": "Storing well below Tg (glass transition temperature) slows mobility; close to Tg, crystallisation can accelerate. How far below is enough depends on formulation, humidity and time — there is no universal safe gap; check stability data for your system.",
      "sub": [
       "ASD Tg (DSC)",
       "Storage condition"
      ]
     },
     {
      "name": "PXRD / DSC detection limit",
      "why": "Small crystal amounts hide below detection — 'amorphous' means 'none detected' by that method.",
      "sub": [
       "PXRD sensitivity",
       "Single Tg? (phase separation)"
      ]
     },
     {
      "name": "Dissolution medium & pH",
      "why": "ASD advantage appears/disappears with medium; supersaturation can precipitate — test biorelevant conditions.",
      "sub": [
       "Medium pH/volume",
       "Precipitation observed?"
      ]
     },
     {
      "name": "Amorphous–amorphous phase separation check",
      "why": "Two Tg values may suggest drug-rich/polymer-rich domains, a stability warning. Cloudiness is nonspecific — bubbles, crystals or domains can scatter light — so it is not diagnostic alone. One Tg does not rule out small domains.",
      "sub": [
       "DSC: one or two Tg",
       "Microscopy"
      ]
     },
     {
      "name": "Time points & sample handling",
      "why": "Fresh vs aged answers different questions; protect samples before testing.",
      "sub": [
       "Pull points",
       "Sample storage"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "coamorphous",
  "name": "Co-amorphous (drug + coformer)",
  "short": "Co-amorphous",
  "desc": "Drug + small-molecule coformer (no polymer) — interaction and molar ratio are central.",
  "goalIdeas": [
   "Co-amorphous with no crystals detected (check single Tg + PXRD)",
   "Higher solubility/dissolution than crystalline drug",
   "Stays amorphous on storage",
   "Good dissolution without rapid precipitation",
   "Acceptable powder flow for capsule/tablet"
  ],
  "problemIdeas": [
   "Two Tg values / phase separation",
   "Crystallises within weeks",
   "Dissolution gain disappears (precipitates)",
   "Sticky / hygroscopic powder",
   "Coformer separates or forms cocrystal/salt instead"
  ],
  "bones": [
   {
    "name": "Drug",
    "prompt": "What about the drug could change the result?",
    "causes": [
     {
      "name": "Tg & crystallisation tendency",
      "why": "Co-amorphous Tg is often different than polymer ASD, so drug mobility/crystallisation risk is higher.",
      "sub": [
       "Drug Tg",
       "Crystallisation speed"
      ]
     },
     {
      "name": "Functional groups for interaction",
      "why": "H-bond donors/acceptors or ionisable groups decide if a coformer can interact strongly.",
      "sub": [
       "Donors/acceptors",
       "pKa"
      ]
     },
     {
      "name": "Dose & drug loading need",
      "why": "Coformer adds mass; high dose may make tablet/capsule too large at some ratios.",
      "sub": [
       "Dose mg",
       "Total unit weight"
      ]
     },
     {
      "name": "Melting point & thermal stability",
      "why": "Melt/quench and HME routes need drug to survive heating with coformer.",
      "sub": [
       "Tm",
       "Degradation temp"
      ]
     },
     {
      "name": "Solubility in preparation solvent",
      "why": "Both components must dissolve together for solvent routes, or mix uniformly for milling.",
      "sub": [
       "Common solvent",
       "Solution clarity"
      ]
     }
    ]
   },
   {
    "name": "Coformer choice",
    "prompt": "Who is the partner molecule?",
    "causes": [
     {
      "name": "Coformer type",
      "why": "Amino acid, organic acid, another drug, sugar… — coformer chemistry drives interaction strength, Tg, solubility and safety/regulatory acceptability.",
      "sub": [
       "GRAS / known excipient?",
       "Coformer Tg"
      ]
     },
     {
      "name": "Interaction strength (H-bond / salt formation)",
      "why": "Often raises Tg and may improve stability; weak interaction risks phase separation.",
      "sub": [
       "FTIR shifts",
       "Tg vs Gordon–Taylor prediction"
      ]
     },
     {
      "name": "Coformer solubility & pH effect",
      "why": "Soluble coformer can raise local pH/solubility and speed dissolution — or cause precipitation on dilution.",
      "sub": [
       "Coformer solubility",
       "Microenvironmental pH"
      ]
     },
     {
      "name": "Hygroscopicity of coformer",
      "why": "Moisture-loving coformer plasticises system and can trigger crystallisation.",
      "sub": [
       "Moisture sorption",
       "Deliquescence RH"
      ]
     },
     {
      "name": "Coformer safety / amount per dose",
      "why": "Coformer is taken by patient too; amount and known safety limits matter, esp. another drug as coformer.",
      "sub": [
       "mg per dose",
       "Known daily limit"
      ]
     }
    ]
   },
   {
    "name": "Molar ratio & composition",
    "prompt": "How much of each molecule?",
    "causes": [
     {
      "name": "Drug : coformer molar ratio",
      "why": "Ratio is governed by drug–coformer interactions and composition, not a universal starting ratio. Changing ratio can change Tg, stability and dissolution, so screen ratios rather than assuming one is right.",
      "sub": [
       "Ratios screened",
       "Highest Tg ratio"
      ]
     },
     {
      "name": "Excess component crystallising",
      "why": "Too much of either component can leave leftover crystals of that component.",
      "sub": [
       "PXRD leftover peaks",
       "DSC melting endotherm"
      ]
     },
     {
      "name": "Single Tg vs two Tg",
      "why": "Single Tg suggests one mixed phase; two Tg suggests phase separation and higher risk.",
      "sub": [
       "DSC Tg count",
       "Tg value vs storage temp"
      ]
     },
     {
      "name": "Ternary addition (polymer/surfactant)",
      "why": "Small polymer/surfactant addition can stabilise co-amorphous — but then it is no longer purely co-amorphous.",
      "sub": [
       "Third component %",
       "Stability gain"
      ]
     },
     {
      "name": "Water content of starting materials",
      "why": "Hydrates/wet coformer change effective ratio and mobility.",
      "sub": [
       "KF water test of each",
       "Hydrate form"
      ]
     }
    ]
   },
   {
    "name": "Preparation method",
    "prompt": "How is it made?",
    "causes": [
     {
      "name": "Preparation method",
      "why": "Milling, melt-quench, solvent evaporation, spray drying or HME — method decides mixing intimacy, residual solvent, particle size and whether interaction forms.",
      "sub": [
       "Method chosen",
       "Scale"
      ]
     },
     {
      "name": "Milling time, energy & temperature",
      "why": "Ball milling: longer/harder improves amorphisation but heats sample and can degrade or form cocrystal.",
      "sub": [
       "Time/frequency",
       "Jar temperature"
      ]
     },
     {
      "name": "Solvent evaporation conditions",
      "why": "Solvent choice/rate can favour co-amorphous, cocrystal, salt or separate crystals.",
      "sub": [
       "Solvent",
       "Evaporation rate/temp"
      ]
     },
     {
      "name": "Melt temperature & cooling rate",
      "why": "Overheating degrades; slow cooling can crystallise instead of forming glass.",
      "sub": [
       "Melt temp/time",
       "Cooling rate"
      ]
     },
     {
      "name": "Post-processing (sieving/milling powder)",
      "why": "Particle size affects dissolution/flow; extra milling adds heat/moisture exposure.",
      "sub": [
       "Sieve size",
       "Yield"
      ]
     }
    ]
   },
   {
    "name": "Dissolution behaviour",
    "prompt": "What happens in liquid?",
    "causes": [
     {
      "name": "Supersaturation & precipitation",
      "why": "Co-amorphous can dissolve fast then precipitate drug crystals — 'spring' without 'parachute'.",
      "sub": [
       "Peak concentration",
       "Time to precipitate"
      ]
     },
     {
      "name": "Incongruent dissolution",
      "why": "Drug and coformer may dissolve at different rates, changing surface composition.",
      "sub": [
       "Both measured?",
       "Residue solid form"
      ]
     },
     {
      "name": "Medium pH & buffer capacity",
      "why": "pH changes ionisation, interaction and precipitation risk.",
      "sub": [
       "pH 1.2 vs 6.8",
       "Buffer type"
      ]
     },
     {
      "name": "Wettability / particle size",
      "why": "Fine/hydrophobic powder may float/agglomerate and dissolve slowly despite amorphous advantage.",
      "sub": [
       "Particle size",
       "Surfactant in medium?"
      ]
     },
     {
      "name": "Conversion during dissolution",
      "why": "Surface may convert to cocrystal/salt/hydrate with slower dissolution.",
      "sub": [
       "Residue PXRD",
       "Dissolution shape"
      ]
     }
    ]
   },
   {
    "name": "Storage & measurement",
    "prompt": "Could storage or testing mislead you?",
    "causes": [
     {
      "name": "Storage temp/RH vs Tg",
      "why": "Low Tg systems need cool/dry storage and barrier packaging; humidity is a common killer.",
      "sub": [
       "Tg − storage temp",
       "Packaging"
      ]
     },
     {
      "name": "PXRD + DSC + FTIR together",
      "why": "No single test proves co-amorphous: PXRD (no crystals), DSC (single Tg), FTIR (interaction) together are stronger.",
      "sub": [
       "All three done?",
       "Detection limits"
      ]
     },
     {
      "name": "Moisture sorption (DVS)",
      "why": "Shows RH where system absorbs water, plasticises or crystallises.",
      "sub": [
       "Critical RH",
       "Hysteresis"
      ]
     },
     {
      "name": "Recrystallisation pathway",
      "why": "May revert to drug, coformer, cocrystal or salt — pathway tells you what to fix.",
      "sub": [
       "What crystals form?",
       "Time to appear"
      ]
     },
     {
      "name": "Stability time points",
      "why": "Early checks catch fast failure. Shelf life needs formal long-term stability testing — a few weeks cannot prove it.",
      "sub": [
       "Example pull points (e.g. 1/2/4/12 weeks — set your own)",
       "Open vs closed dish"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "nanocrystal",
  "name": "Nanocrystal / nanosuspension",
  "short": "Nanocrystal",
  "desc": "Pure drug crystals reduced to nano size by milling or homogenisation.",
  "goalIdeas": [
   "Particle size within my target (add your number + method)",
   "Redisperses after drying without size growth",
   "No crystal-form change during milling",
   "Stable size in suspension",
   "Faster dissolution than micronised drug"
  ],
  "problemIdeas": [
   "Size grows on storage (Ostwald ripening)",
   "Milling reaches a limit, won't go smaller",
   "Aggregates after drying",
   "Crystal form changes / amorphous content rises",
   "Contamination from milling beads"
  ],
  "bones": [
   {
    "name": "Drug crystal",
    "prompt": "What about the drug crystal could change the result?",
    "causes": [
     {
      "name": "Hardness / brittleness & fracture behaviour",
      "why": "Hard/tough crystals mill slowly; brittle ones break faster. Crystal habit matters.",
      "sub": [
       "Starting particle size",
       "Crystal habit"
      ]
     },
     {
      "name": "Solubility in milling medium",
      "why": "Even slight solubility drives Ostwald ripening: small crystals dissolve, regrow on large ones.",
      "sub": [
       "Solubility in medium",
       "Temperature effect"
      ]
     },
     {
      "name": "Polymorph / crystal form",
      "why": "Milling energy/heat can convert polymorph or create amorphous surface, changing solubility/stability.",
      "sub": [
       "PXRD before/after",
       "DSC"
      ]
     },
     {
      "name": "Melting point",
      "why": "Low-melting drugs soften from milling heat and stick/agglomerate.",
      "sub": [
       "Tm",
       "Milling temp"
      ]
     },
     {
      "name": "Dose & drug concentration needed",
      "why": "Nanocrystals allow high loading; concentration affects milling and final dosage form size.",
      "sub": [
       "% w/w suspension",
       "Dose mg"
      ]
     }
    ]
   },
   {
    "name": "Stabilizer",
    "prompt": "What stops nanocrystals joining/ripening?",
    "causes": [
     {
      "name": "Stabilizer type (polymer/surfactant)",
      "why": "Must adsorb on crystal surface; best choice depends on drug surface chemistry — often screened.",
      "sub": [
       "HPMC/poloxamer/TPGS etc",
       "Adsorption strength"
      ]
     },
     {
      "name": "Stabilizer amount / drug:stabilizer ratio",
      "why": "Too little: aggregation. Too much: viscosity, ripening via micelles, lower loading.",
      "sub": [
       "Ratio range",
       "Free stabilizer"
      ]
     },
     {
      "name": "Zeta potential / surface charge",
      "why": "Charge repulsion helps in suspension; near-zero zeta risks aggregation (steric stabilizers differ).",
      "sub": [
       "Zeta value",
       "pH of suspension"
      ]
     },
     {
      "name": "Stabilizer effect on dissolution",
      "why": "Stabilizer can wet/improve dissolution or form gel layer slowing it.",
      "sub": [
       "Dissolution vs micronised",
       "Wetting"
      ]
     },
     {
      "name": "Compatibility with drying/final form",
      "why": "Stabilizer must also protect during drying and in tablet/capsule/liquid final product.",
      "sub": [
       "Redispersion",
       "Final form"
      ]
     }
    ]
   },
   {
    "name": "Milling / homogenisation",
    "prompt": "How is size reduced?",
    "causes": [
     {
      "name": "Size-reduction method",
      "why": "Wet media milling vs high-pressure homogenisation — different energy, scale, contamination and temperature profiles.",
      "sub": [
       "Equipment",
       "Scale"
      ]
     },
     {
      "name": "Milling time / cycles / passes",
      "why": "Longer gives smaller size to a limit, then aggregation, form change or contamination can rise.",
      "sub": [
       "Time curve",
       "Size vs time plateau"
      ]
     },
     {
      "name": "Bead size, material & loading (wet milling)",
      "why": "Bead size affects attainable particle size and milling energy; it does not uniquely set a minimum size. Bead wear can contaminate product.",
      "sub": [
       "Bead µm/material",
       "Bead fill %"
      ]
     },
     {
      "name": "Pressure & gap (homogenisation)",
      "why": "Higher pressure/more passes reduce size but add heat and wear.",
      "sub": [
       "Pressure bar",
       "Passes"
      ]
     },
     {
      "name": "Temperature during processing",
      "why": "Heat raises solubility/ripening and can change form; cooling often needed.",
      "sub": [
       "Product temp",
       "Cooling jacket"
      ]
     }
    ]
   },
   {
    "name": "Suspension handling",
    "prompt": "What happens while it is liquid?",
    "causes": [
     {
      "name": "Drug concentration / viscosity",
      "why": "Thick suspensions mill/flow differently and can clog or settle unevenly.",
      "sub": [
       "% solids",
       "Viscosity"
      ]
     },
     {
      "name": "pH & ionic strength",
      "why": "Changes surface charge, solubility and stabilizer performance.",
      "sub": [
       "pH",
       "Salts/buffer"
      ]
     },
     {
      "name": "Hold time before drying/filling",
      "why": "Ripening/aggregation continue while waiting; delays are hidden variables.",
      "sub": [
       "Hold hours",
       "Size at hold end"
      ]
     },
     {
      "name": "Microbial / preservative (liquid products)",
      "why": "Aqueous nanosuspensions need suitable microbiological quality and stability; oral products do not all require a preservative, while parenteral products require sterility and appropriate controls.",
      "sub": [
       "Preservative",
       "Bioburden"
      ]
     },
     {
      "name": "Foaming / air incorporation",
      "why": "Foam changes effective concentration, filling and size measurement.",
      "sub": [
       "Antifoam?",
       "Degassing"
      ]
     }
    ]
   },
   {
    "name": "Drying & redispersion",
    "prompt": "Can dried powder become nano again?",
    "causes": [
     {
      "name": "Drying method (freeze/spray/fluid bed)",
      "why": "Drying can fuse nanocrystals into aggregates that won't redisperse.",
      "sub": [
       "Method",
       "Cycle temps"
      ]
     },
     {
      "name": "Matrix former / cryoprotectant",
      "why": "Sugars/polymers separate crystals during drying, at cost of loading.",
      "sub": [
       "Type & %",
       "Loading after"
      ]
     },
     {
      "name": "Residual moisture",
      "why": "Moisture lets crystals grow/fuse in storage.",
      "sub": [
       "KF/LOD (water tests)",
       "Packaging"
      ]
     },
     {
      "name": "Redispersion energy needed",
      "why": "If sonication is needed in lab, patient/GI tract may not achieve same size.",
      "sub": [
       "Shake vs sonicate",
       "Size after gentle shake"
      ]
     },
     {
      "name": "Incorporation into tablet/capsule/granules",
      "why": "Compression/granulation can aggregate nanocrystals or slow release.",
      "sub": [
       "Granulation liquid",
       "Compression force"
      ]
     }
    ]
   },
   {
    "name": "Storage & measurement",
    "prompt": "Could storage or testing mislead you?",
    "causes": [
     {
      "name": "Storage temperature",
      "why": "Warm storage speeds ripening/size growth; freezing can aggregate some suspensions.",
      "sub": [
       "Temp",
       "Freeze-thaw"
      ]
     },
     {
      "name": "DLS dilution medium",
      "why": "Diluting in water can distort size in either direction; saturated medium/stabilizer solution is safer.",
      "sub": [
       "Dilution medium",
       "Dilution factor"
      ]
     },
     {
      "name": "Large-particle tail (D90 / microscopy)",
      "why": "Mean size can hide few large crystals that drive ripening and affect performance; check distribution tail.",
      "sub": [
       "D90 (laser diffraction) vs DLS Z-average/PDI — different measures",
       "Microscopy/laser diffraction"
      ]
     },
     {
      "name": "Sampling & settling",
      "why": "Large particles settle and are missed if sampling inconsistent.",
      "sub": [
       "Mix before sampling",
       "Sampling depth"
      ]
     },
     {
      "name": "Solid-state checks over time",
      "why": "Form change/amorphous recrystallisation may appear only on storage.",
      "sub": [
       "PXRD/DSC at pull points",
       "Dissolution trend"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "tablet",
  "name": "Tablet",
  "short": "Tablet",
  "desc": "Powder/granules compressed — flow, compaction and defects are central.",
  "goalIdeas": [
   "Hardness in target range without capping/lamination",
   "Fast disintegration (immediate-release)",
   "Content uniformity passes (low RSD)",
   "Fast, complete dissolution",
   "Weight variation within limits at press speed"
  ],
  "problemIdeas": [
   "Capping / lamination",
   "Sticking / picking on punches",
   "Weight variation too high",
   "Hardness varies during run",
   "Slow disintegration / dissolution"
  ],
  "bones": [
   {
    "name": "Drug & excipients",
    "prompt": "What about ingredients could change the result?",
    "causes": [
     {
      "name": "Drug particle size & dose proportion",
      "why": "Affects blending uniformity, segregation, dissolution; low dose = uniformity risk, high dose = flow/compaction risk.",
      "sub": [
       "Drug PSD",
       "% drug in tablet"
      ]
     },
     {
      "name": "Filler/binder type & amount (MCC, lactose…)",
      "why": "Sets compactibility, hardness, disintegration; plastic vs brittle fillers behave differently.",
      "sub": [
       "Filler ratio",
       "Binder %"
      ]
     },
     {
      "name": "Disintegrant type, amount & placement",
      "why": "Controls break-up; intra- vs extra-granular placement changes speed.",
      "sub": [
       "% disintegrant",
       "In/out of granules"
      ]
     },
     {
      "name": "Lubricant amount & mixing time",
      "why": "Too much/over-mixed lubricant coats particles: weaker tablets, slower dissolution, possible capping.",
      "sub": [
       "Mg stearate %",
       "Lube blend minutes"
      ]
     },
     {
      "name": "Glidant & flow aids",
      "why": "Colloidal silica etc. improve flow/die filling but excess can affect bonding.",
      "sub": [
       "Glidant %",
       "Flow test result"
      ]
     }
    ]
   },
   {
    "name": "Blending & granulation",
    "prompt": "How is powder made uniform and flowable?",
    "causes": [
     {
      "name": "Route: direct compression vs wet/dry granulation",
      "why": "Route decides flow, uniformity, moisture/heat exposure and defect risks.",
      "sub": [
       "Route chosen",
       "Why"
      ]
     },
     {
      "name": "Blending time & order of addition",
      "why": "Under-blending: hot spots. Over-blending: segregation or over-lubrication.",
      "sub": [
       "Blend minutes",
       "Geometric dilution for low dose"
      ]
     },
     {
      "name": "Granulation liquid amount & addition",
      "why": "Too little: weak granules/fines. Too much: hard, slow-dissolving granules.",
      "sub": [
       "Liquid %",
       "Addition rate"
      ]
     },
     {
      "name": "Granule size distribution & fines %",
      "why": "Wide distribution/fines segregate, trap air, cause weight variation and capping.",
      "sub": [
       "PSD",
       "Fines %"
      ]
     },
     {
      "name": "Drying temp & final moisture (LOD = loss on drying)",
      "why": "Too dry: brittle/capping. Too wet: sticking, instability.",
      "sub": [
       "LOD % target",
       "Drying temp/time"
      ]
     }
    ]
   },
   {
    "name": "Powder flow & die filling",
    "prompt": "Does powder fill each die the same?",
    "causes": [
     {
      "name": "Flowability (Carr index / Hausner ratio — tapped vs bulk density; flow rate)",
      "why": "Poor flow = variable die fill = weight/content variation, worse at speed. Carr index and Hausner ratio both derive from bulk/tapped density — related measures, not two unrelated causes.",
      "sub": [
       "Carr/Hausner (density-based flow indices)",
       "Angle of repose"
      ]
     },
     {
      "name": "Bulk/tapped density & compressibility",
      "why": "Decides fill depth and how powder consolidates.",
      "sub": [
       "Bulk density",
       "Tapped density"
      ]
     },
     {
      "name": "Segregation in hopper/feed frame",
      "why": "Size/density differences separate during handling/vibration, causing drift during run.",
      "sub": [
       "Hopper level",
       "Run start vs end assay"
      ]
     },
     {
      "name": "Moisture & electrostatic charge",
      "why": "Humidity/charge change flow and sticking; seasonal/room effects appear.",
      "sub": [
       "Room RH",
       "Charge issues"
      ]
     },
     {
      "name": "Feed frame / paddle speed",
      "why": "Affects die filling consistency, esp. at high turret speed.",
      "sub": [
       "Paddle speed",
       "Turret speed"
      ]
     }
    ]
   },
   {
    "name": "Compression",
    "prompt": "What happens on the press?",
    "causes": [
     {
      "name": "Compression force & hardness target",
      "why": "Sets hardness/porosity; too high can cap, slow dissolution; too low friable.",
      "sub": [
       "Main force kN",
       "Hardness/friability"
      ]
     },
     {
      "name": "Press speed / dwell time",
      "why": "Faster = less time to compact/expel air; defects often appear only at speed.",
      "sub": [
       "Tablets/min",
       "Dwell time"
      ]
     },
     {
      "name": "Pre-compression force",
      "why": "Removes air, can prevent capping/lamination.",
      "sub": [
       "Pre-comp kN",
       "Air entrapment signs"
      ]
     },
     {
      "name": "Tooling condition & design",
      "why": "Worn/rough/engraved punches cause sticking, picking, weight drift; shape affects capping.",
      "sub": [
       "Punch condition",
       "Embossing depth"
      ]
     },
     {
      "name": "Ejection force & die condition",
      "why": "High ejection suggests lubrication/die problems, can damage tablets.",
      "sub": [
       "Ejection force",
       "Die lubrication"
      ]
     }
    ]
   },
   {
    "name": "Coating, environment & people",
    "prompt": "What around compression matters?",
    "causes": [
     {
      "name": "Coating process (if coated)",
      "why": "Spray rate, bed temp, pan speed affect appearance, dissolution, moisture uptake.",
      "sub": [
       "Inlet/product temp",
       "Weight gain %"
      ]
     },
     {
      "name": "Room temperature & humidity",
      "why": "Hygroscopic blends pick moisture during long runs; sticking increases.",
      "sub": [
       "Room RH/temp",
       "Run duration"
      ]
     },
     {
      "name": "Operator / in-process checks",
      "why": "Sampling and adjustments vary; missed drift becomes failed batch.",
      "sub": [
       "IPC frequency",
       "Weight checks"
      ]
     },
     {
      "name": "Equipment cleaning / changeover",
      "why": "Residue is quality/safety risk; cleaning agents can affect next batch.",
      "sub": [
       "Cleaning verification",
       "Previous product"
      ]
     },
     {
      "name": "Handling after compression",
      "why": "Drops/dedusting/coating can chip edges and create fines.",
      "sub": [
       "Drop height",
       "Deduster settings"
      ]
     }
    ]
   },
   {
    "name": "Measurement & quality tests",
    "prompt": "Could the test mislead you?",
    "causes": [
     {
      "name": "Hardness/thickness/weight sampling plan",
      "why": "Testing only run start misses drift; sample across run and stations.",
      "sub": [
       "Samples per check",
       "Start/middle/end"
      ]
     },
     {
      "name": "Dissolution medium & apparatus",
      "why": "pH, paddle speed, sinkers can hide/exaggerate formulation differences.",
      "sub": [
       "Medium/volume",
       "rpm/apparatus"
      ]
     },
     {
      "name": "Disintegration vs dissolution",
      "why": "Fast disintegration does not guarantee fast dissolution (esp. poorly soluble drug).",
      "sub": [
       "Both tested?",
       "Granule dissolution"
      ]
     },
     {
      "name": "Content uniformity method",
      "why": "Sampling/assay variability can look like blend problem.",
      "sub": [
       "Assay RSD",
       "Stratified sampling"
      ]
     },
     {
      "name": "Stability & packaging",
      "why": "Moisture/oxygen/light in pack decide shelf life; blister vs bottle differ.",
      "sub": [
       "Pack type",
       "40/75 data"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "capsule",
  "name": "Capsule (hard capsule)",
  "short": "Capsule",
  "desc": "Powder/granules/pellets filled into shells — fill weight, shell and plug are central.",
  "goalIdeas": [
   "Fill weight variation within limits at machine speed",
   "Content uniformity passes",
   "Disintegration/dissolution meets target",
   "No cracked/dented/leaking capsules",
   "Stable on storage (no brittleness or slow release)"
  ],
  "problemIdeas": [
   "Fill weight varies too much",
   "Capsules crack / brittle shells",
   "Powder leaks / poor locking",
   "Slow dissolution (shell or plug problem)",
   "Dented / telescoped capsules"
  ],
  "bones": [
   {
    "name": "Drug & fill formulation",
    "prompt": "What is being filled?",
    "causes": [
     {
      "name": "Drug particle size & dose proportion",
      "why": "Low dose: uniformity/segregation risk. High dose: flow/plug risk.",
      "sub": [
       "Drug PSD",
       "% drug"
      ]
     },
     {
      "name": "Filler/diluent & bulk density",
      "why": "Fill weight = volume × density; density decides capsule size needed.",
      "sub": [
       "Bulk/tapped density",
       "Capsule size"
      ]
     },
     {
      "name": "Flow & compressibility of blend",
      "why": "Powder must flow into dosator/disc and form coherent plug that transfers cleanly.",
      "sub": [
       "Carr/Hausner (density-based flow indices)",
       "Plug formation"
      ]
     },
     {
      "name": "Lubricant/glidant amount",
      "why": "Helps flow/release from dosator; excess slows dissolution/wetting.",
      "sub": [
       "Lubricant %",
       "Glidant %"
      ]
     },
     {
      "name": "Disintegrant / wetting agent",
      "why": "Plug must break up in GI fluid; dense plug + no disintegrant = slow release.",
      "sub": [
       "Disintegrant %",
       "Surfactant?"
      ]
     }
    ]
   },
   {
    "name": "Shell (gelatin / HPMC)",
    "prompt": "What about the capsule shell?",
    "causes": [
     {
      "name": "Shell material: gelatin vs HPMC",
      "why": "Gelatin needs moisture, can cross-link; HPMC lower moisture, different dissolution/gelling.",
      "sub": [
       "Material",
       "Supplier/grade"
      ]
     },
     {
      "name": "Shell moisture content",
      "why": "Shell moisture depends on shell material, supplier specification, fill interactions and storage: too dry can mean brittle/cracked shells, too wet soft/sticky shells. Use your supplier specification, not a universal number.",
      "sub": [
       "Shell moisture",
       "Room RH"
      ]
     },
     {
      "name": "Capsule size & fill volume",
      "why": "Overfill causes locking/leak problems; underfill wastes and may affect uniformity checks.",
      "sub": [
       "Size 00–5",
       "Fill volume %"
      ]
     },
     {
      "name": "Shell–fill interaction",
      "why": "Hygroscopic fill pulls water from gelatin (brittle); liquids/PEG can plasticise shell.",
      "sub": [
       "Fill hygroscopicity",
       "PEG/liquid in fill"
      ]
     },
     {
      "name": "Cross-linking risk (gelatin)",
      "why": "Aldehydes, heat, humidity, UV can form pellicle slowing dissolution on storage.",
      "sub": [
       "Storage conditions",
       "Dissolution on stability"
      ]
     }
    ]
   },
   {
    "name": "Blending & granulation",
    "prompt": "How is fill made uniform?",
    "causes": [
     {
      "name": "Blending time & order",
      "why": "Under/over-blending causes uniformity or flow problems as with tablets.",
      "sub": [
       "Blend minutes",
       "Low-dose dilution steps"
      ]
     },
     {
      "name": "Granulation / pelletising (if used)",
      "why": "Granules/pellets flow and fill better but coating/granule dissolution must still release drug.",
      "sub": [
       "Granule PSD",
       "Pellet coating"
      ]
     },
     {
      "name": "Moisture content of fill",
      "why": "Affects flow, plug, shell moisture exchange and stability.",
      "sub": [
       "LOD/KF % (water tests)",
       "Drying conditions"
      ]
     },
     {
      "name": "Segregation during handling/hopper",
      "why": "Vibration/size differences separate blend before filling; drift during run.",
      "sub": [
       "Hopper level",
       "Start vs end assay"
      ]
     },
     {
      "name": "Electrostatic charge",
      "why": "Charged powder sticks to machine/shell, causes weight loss and dust.",
      "sub": [
       "RH control",
       "Grounding"
      ]
     }
    ]
   },
   {
    "name": "Filling machine & plug formation",
    "prompt": "How does the machine dose it?",
    "causes": [
     {
      "name": "System: dosator vs tamping-pin/dosing disc",
      "why": "Each responds differently to flow/compressibility; settings are not interchangeable.",
      "sub": [
       "Machine type",
       "Station count"
      ]
     },
     {
      "name": "Powder bed height / hopper level",
      "why": "Bed height strongly affects fill weight, esp. poorly flowing powders.",
      "sub": [
       "Bed height",
       "Level control"
      ]
     },
     {
      "name": "Tamping / piston settings & plug density",
      "why": "More compression raises fill weight, reduces variation — too much: poor transfer, slow dissolution.",
      "sub": [
       "Pin/piston settings",
       "Plug hardness"
      ]
     },
     {
      "name": "Machine speed",
      "why": "Speed changes filling time, plug formation, shell handling defects.",
      "sub": [
       "Capsules/min",
       "Defects vs speed"
      ]
     },
     {
      "name": "Dosing disc / dosator size",
      "why": "Volume setting is primary fill-weight control; wrong size cannot be fixed by tamping alone.",
      "sub": [
       "Disc thickness",
       "Dosator diameter"
      ]
     }
    ]
   },
   {
    "name": "Closing, finishing & environment",
    "prompt": "What happens after filling?",
    "causes": [
     {
      "name": "Lock length / closing force",
      "why": "Too tight dents/splits shells; too loose leaks/opens.",
      "sub": [
       "Lock length mm",
       "Closing settings"
      ]
     },
     {
      "name": "Polishing / dedusting / sorting",
      "why": "Removes powder outside capsules; aggressive handling cracks/dents.",
      "sub": [
       "Polisher settings",
       "Reject rate"
      ]
     },
     {
      "name": "Room humidity & temperature",
      "why": "Shell brittleness/stickiness swing with RH; control range for shell type.",
      "sub": [
       "Room RH/temp",
       "Seasonal change"
      ]
     },
     {
      "name": "Metal detection / checkweighing",
      "why": "Catches defects but rejects trend signals process drift.",
      "sub": [
       "Reject %",
       "Checkweigher limits"
      ]
     },
     {
      "name": "Packaging & storage",
      "why": "Moisture barrier protects shell+fill; desiccant can over-dry gelatin shells.",
      "sub": [
       "Blister/bottle",
       "Desiccant amount"
      ]
     }
    ]
   },
   {
    "name": "Measurement & quality tests",
    "prompt": "Could the test mislead you?",
    "causes": [
     {
      "name": "Fill weight sampling plan",
      "why": "Sample across run/stations; average alone hides variation.",
      "sub": [
       "Individual weights",
       "RSD %"
      ]
     },
     {
      "name": "Content uniformity",
      "why": "Weight uniform does not guarantee content uniform if blend segregated.",
      "sub": [
       "Assay per capsule",
       "Stratified sampling"
      ]
     },
     {
      "name": "Disintegration / dissolution method",
      "why": "Shell, plug density, medium pH/enzymes (gelatin) affect result; sinkers/method matter.",
      "sub": [
       "Medium",
       "Enzymes if cross-linked?"
      ]
     },
     {
      "name": "Shell integrity inspection",
      "why": "Cracks/dents/leaks may appear after storage/handling, not only at filling.",
      "sub": [
       "Visual AQL",
       "After stability"
      ]
     },
     {
      "name": "Stability: moisture exchange",
      "why": "Fill and shell exchange water over time, changing brittleness and dissolution.",
      "sub": [
       "Moisture trend",
       "Dissolution trend"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "sixm",
  "name": "Classic 6M (any problem)",
  "short": "Classic 6M",
  "desc": "People, Machine, Method, Material, Measurement, Environment.",
  "goalIdeas": [
   "Fewer failed batches",
   "Result varies less between runs",
   "A step takes less time without quality loss"
  ],
  "problemIdeas": [
   "Result varies too much between runs",
   "Batches keep failing the same test",
   "A step takes too long"
  ],
  "bones": [
   {
    "name": "People",
    "prompt": "Training, experience, technique — who does the work, and how were they prepared?",
    "causes": [
     {
      "name": "Training / experience",
      "why": "Different technique between people creates variation that looks like formulation effect.",
      "sub": [
       "Who ran each batch",
       "Training records"
      ]
     },
     {
      "name": "Workload / rushing",
      "why": "Rushed steps (short mixing, skipped checks) change results.",
      "sub": [
       "Time pressure",
       "Checklist used?"
      ]
     }
    ]
   },
   {
    "name": "Machine",
    "prompt": "Equipment condition, calibration, settings — is it behaving as intended?",
    "causes": [
     {
      "name": "Calibration / maintenance",
      "why": "Uncalibrated or worn equipment shifts every result.",
      "sub": [
       "Last calibration",
       "Maintenance log"
      ]
     },
     {
      "name": "Settings actually used",
      "why": "Set vs actual speed/temp/force can differ.",
      "sub": [
       "Recorded settings",
       "Verified?"
      ]
     }
    ]
   },
   {
    "name": "Method",
    "prompt": "Procedure steps and instructions — done the same way every time?",
    "causes": [
     {
      "name": "Procedure clarity",
      "why": "Vague steps are done differently each time.",
      "sub": [
       "SOP version",
       "Ambiguous step"
      ]
     },
     {
      "name": "Step order / timing",
      "why": "Order and hold times are hidden variables.",
      "sub": [
       "Hold times",
       "Order changes"
      ]
     }
    ]
   },
   {
    "name": "Material",
    "prompt": "Ingredients and supplies — has anything changed?",
    "causes": [
     {
      "name": "Supplier / lot change",
      "why": "New lot can differ in PSD, moisture, impurities.",
      "sub": [
       "Lot numbers",
       "CoA comparison"
      ]
     },
     {
      "name": "Storage of materials",
      "why": "Heat/humidity before use changes material.",
      "sub": [
       "Storage condition",
       "Age"
      ]
     }
    ]
   },
   {
    "name": "Measurement",
    "prompt": "Instruments and sampling — could the reading be the problem?",
    "causes": [
     {
      "name": "Instrument method",
      "why": "Method settings change the number without changing product.",
      "sub": [
       "Method version",
       "Settings"
      ]
     },
     {
      "name": "Sampling plan",
      "why": "Unrepresentative samples mislead decisions.",
      "sub": [
       "Where/when sampled",
       "Sample size"
      ]
     }
    ]
   },
   {
    "name": "Environment",
    "prompt": "Temperature, humidity, light around the work.",
    "causes": [
     {
      "name": "Room humidity / temperature",
      "why": "Affects powder, shells, amorphous stability, sticking.",
      "sub": [
       "RH/temp log",
       "Season"
      ]
     },
     {
      "name": "Light / dust / vibration",
      "why": "Can degrade, contaminate or segregate.",
      "sub": [
       "Light exposure",
       "Vibration source"
      ]
     }
    ]
   }
  ]
 },
 {
  "id": "blank",
  "name": "Blank — my own bones",
  "short": "Blank",
  "desc": "Start empty and name every bone yourself.",
  "goalIdeas": [],
  "problemIdeas": [],
  "bones": [
   {
    "name": "Blank Bone 1",
    "prompt": "Rename this bone to a group of possible causes.",
    "causes": []
   },
   {
    "name": "Blank Bone 2",
    "prompt": "Rename this bone to a group of possible causes.",
    "causes": []
   },
   {
    "name": "Blank Bone 3",
    "prompt": "Rename this bone to a group of possible causes.",
    "causes": []
   },
   {
    "name": "Blank Bone 4",
    "prompt": "Rename this bone to a group of possible causes.",
    "causes": []
   }
  ]
 }
];

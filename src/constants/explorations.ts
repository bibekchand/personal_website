export type ExplorationDiscipline = 'all' | 'hardware' | 'software' | 'research'

export type CaseStudy = {
  meta: string
  problem: string
  approach: string
  decisions: string
  outcome: string
}

export type Exploration = {
  id: string
  index: string
  discipline: Exclude<ExplorationDiscipline, 'all'>
  category: string
  year?: string
  title: string
  description: string
  tech: string
  image: string
  imageAlt: string
  featured: boolean
  tagClassName: string
  frameClassName: string
  actionClassName: string
  caseStudy: CaseStudy
}

export const DISCIPLINE_TABS: {
  id: ExplorationDiscipline
  label: string
}[] = [
  { id: 'all', label: 'All (06)' },
  { id: 'hardware', label: 'Hardware & Electronics' },
  { id: 'software', label: 'Software & Systems' },
  { id: 'research', label: 'Research & Experiments' },
]

export const EXPLORATIONS: Exploration[] = [
  {
    id: 'lora-mesh',
    index: '01',
    discipline: 'hardware',
    category: 'HARDWARE & ELECTRONICS',
    year: '2025',
    title: 'Himalayan LoRa Telemetry',
    description:
      'Solar sub-GHz sensor nodes relaying ridgeline microclimate and moisture data without cellular coverage.',
    tech: 'STM32 · SX1262 · PCB',
    image: '/images/placeholder_explorations_lora_pcb.svg',
    imageAlt:
      'Placeholder for a custom indigo and gold LoRa telemetry PCB on Lokta paper',
    featured: true,
    tagClassName: 'bg-terracotta text-on-terracotta',
    frameClassName: 'border-primary',
    actionClassName:
      'bg-antique-gold text-on-antique-gold hover:bg-primary hover:text-on-primary px-2 py-0.5 md:px-gutter-md md:py-gutter-xs',
    caseStudy: {
      meta: 'HW-01 · HARDWARE & ELECTRONICS',
      problem:
        'Rural hillside weather stations frequently lose cellular backhaul during monsoon months, leaving gaps in soil-moisture and rainfall data.',
      approach:
        'Designed a 4-layer solar-harvesting PCB pairing an STM32L0 microcontroller with an SX1262 sub-GHz transceiver and multi-hop time-slotted routing.',
      decisions:
        'Chose 868/915 MHz LoRa over satellite modems to keep bill-of-materials under $28 per node while achieving 14 km line-of-sight hops.',
      outcome:
        'Three prototype nodes maintained 99.2% packet delivery across a 90-day Kathmandu Valley ridge trial.',
    },
  },
  {
    id: 'devanagari-engine',
    index: '02',
    discipline: 'software',
    category: 'SOFTWARE & SYSTEMS',
    year: '2026',
    title: 'Devanagari Glyph Engine',
    description:
      'Browser-native shaping and Bezier interpolation exploring woodblock proportions for Nepali conjuncts.',
    tech: 'WEBGL · RUST WASM',
    image: '/images/placeholder_explorations_devanagari_glyphs.svg',
    imageAlt:
      'Placeholder for an algorithmic Devanagari typography study in indigo and sindoor red',
    featured: true,
    tagClassName: 'bg-secondary text-on-secondary',
    frameClassName: 'border-secondary',
    actionClassName:
      'text-secondary hover:text-primary px-0 py-0.5 md:px-0 md:py-0',
    caseStudy: {
      meta: 'SW-02 · SOFTWARE & SYSTEMS',
      problem:
        'Standard web font rasterizers often flatten subtle calligraphic stroke modulation in complex Devanagari conjunct ligatures.',
      approach:
        'Built a Rust-to-WebAssembly Bezier contour evaluator that interpolates stroke contrast and Shirorekha headline tension in real time.',
      decisions:
        'Used signed-distance-field rendering on WebGL2 so interactive typographic specimens scale smoothly at 60 fps.',
      outcome:
        'Published as an open typographic sandbox used by local Nepali type designers for proportion testing.',
    },
  },
  {
    id: 'dhaka-polyrhythm',
    index: '03',
    discipline: 'research',
    category: 'RESEARCH & EXPERIMENTS',
    year: '2025',
    title: 'Dhaka Weave Polyrhythm',
    description:
      'Translating Palpali Dhaka warp-and-weft matrices into generative Euclidean synthesizer rhythms.',
    tech: 'WEBAUDIO · DSP',
    image: '/images/placeholder_explorations_dhaka_polyrhythm.svg',
    imageAlt:
      'Placeholder for a Dhaka geometric textile swatch beside a printed oscilloscope waveform on Lokta paper',
    featured: true,
    tagClassName: 'bg-tertiary text-on-tertiary',
    frameClassName: 'border-tertiary',
    actionClassName:
      'text-tertiary hover:text-primary px-0 py-0.5 md:px-0 md:py-0',
    caseStudy: {
      meta: 'RES-03 · RESEARCH & EXPERIMENTS',
      problem:
        'Exploring whether traditional Palpali Dhaka textile diamond symmetries can serve as a musical notation system.',
      approach:
        'Encoded 16x16 loom draft matrices into WebAudio Euclidean step sequencers where warp threads map to pitch and weft density maps to velocity.',
      decisions:
        'Kept all synthesis client-side using AudioWorklets for sample-accurate timing without external DAW dependencies.',
      outcome:
        'Exhibited as an interactive browser instrument pairing visual weave patterns with live generative percussion.',
    },
  },
  {
    id: 'fieldnote-ios',
    index: '04',
    discipline: 'software',
    category: 'SOFTWARE',
    title: 'FieldNote — Offline Voice & Sketch',
    description:
      'SwiftUI + on-device Whisper iOS notebook for field sketches without cloud dependency.',
    tech: 'SWIFTUI · CORE ML',
    image: '',
    imageAlt: '',
    featured: false,
    tagClassName: 'text-secondary',
    frameClassName: 'border-secondary',
    actionClassName:
      'text-secondary hover:text-primary px-0 py-0 md:px-0 md:py-0',
    caseStudy: {
      meta: 'SW-04 · SOFTWARE & SYSTEMS',
      problem:
        'Cloud-dependent note apps fail in mountain transit or field labs where connectivity is intermittent.',
      approach:
        'Built a native SwiftUI iOS app combining Apple Pencil vector ink with quantized on-device speech-to-text.',
      decisions:
        'Stored all notes in an encrypted local SQLite journal with deterministic CRDT sync when Wi-Fi returns.',
      outcome:
        'Daily driver for over 400 personal field notes and circuit sketches with zero cloud lock-in.',
    },
  },
  {
    id: 'tactile-synth',
    index: '05',
    discipline: 'hardware',
    category: 'HARDWARE',
    title: 'Brass-Touch Capacitive Resonator',
    description:
      'Etched brass & FR4 instrument translating finger pressure into analog filter sweeps.',
    tech: 'RP2040 · ANALOG DSP',
    image: '',
    imageAlt: '',
    featured: false,
    tagClassName: 'text-on-surface',
    frameClassName: 'border-antique-gold',
    actionClassName:
      'text-secondary hover:text-primary px-0 py-0 md:px-0 md:py-0',
    caseStudy: {
      meta: 'HW-05 · HARDWARE & ELECTRONICS',
      problem: 'Plastic MIDI controllers lack physical intimacy and tactile feedback.',
      approach:
        'Etched exposed ENIG-gold and brass capacitive touch plates directly onto a custom PCB paired with an analog resonant filter.',
      decisions:
        'Used an RP2040 PIO state machine to sample capacitance at 2 kHz for expressive micro-pitch bends.',
      outcome:
        'Completed three hand-soldered hardware revisions used in ambient sound experiments.',
    },
  },
  {
    id: 'transit-graph',
    index: '06',
    discipline: 'research',
    category: 'RESEARCH',
    title: 'Kathmandu Informal Transit Graph',
    description:
      'Inferring micro-bus & tempo route topologies from sparse GPS traces and landmarks.',
    tech: 'GRAPH ML · GEO',
    image: '',
    imageAlt: '',
    featured: false,
    tagClassName: 'text-tertiary',
    frameClassName: 'border-tertiary',
    actionClassName:
      'text-tertiary hover:text-primary px-0 py-0 md:px-0 md:py-0',
    caseStudy: {
      meta: 'RES-06 · RESEARCH & EXPERIMENTS',
      problem:
        'Micro-bus and electric tempo routes operate on unwritten local knowledge rather than published GTFS feeds.',
      approach:
        'Applied map-matching and hidden Markov inference to sparse volunteer GPS traces to reconstruct stop clusters and turn probabilities.',
      decisions:
        'Represented intersections as probabilistic landmark graphs rather than rigid timetable edges.',
      outcome:
        'Generated a clean, queryable route graph covering 18 major valley corridors.',
    },
  },
]

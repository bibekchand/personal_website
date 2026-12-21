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
  imageNote: string
  /** Optional external case-study / report link; replaces the modal trigger. */
  reportUrl?: string
  /** Optional custom label for the project action link/button. */
  actionLabel?: string
  /** How project artwork fits its 16:10 frame (defaults to contain). */
  imageFit?: 'cover' | 'contain'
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
  { id: 'all', label: 'All (05)' },
  { id: 'hardware', label: 'Hardware & Electronics' },
  { id: 'software', label: 'Software & Systems' },
]

export const EXPLORATIONS: Exploration[] = [
  {
    id: 'atsrs',
    index: '01',
    discipline: 'hardware',
    category: 'HARDWARE & ELECTRONICS',
    title: 'Autonomous Traffic Signal Regulation System (ATSRS)',
    description:
      'AI-based traffic signal system that adapts signal timing to live traffic conditions, combining real-time vehicle detection, emergency-vehicle classification, and adaptive lane scheduling.',
    tech: 'RASPBERRY PI 4B · PYTHON · YOLO · RESNET-18 · STREAMLIT',
    image: '/images/explorations_atsrs.png',
    imageAlt:
      'ATSRS dashboard showing real-time YOLO vehicle detection and density readings across four traffic lanes',
    imageNote:
      'ATSRS lane monitoring dashboard with YOLO vehicle detection',
    reportUrl:
      'https://drive.google.com/file/d/13Nl1q8Fj_Vp6iFTtuVL4F5hU4OxHR3yE/view?usp=sharing',
    featured: true,
    tagClassName: 'bg-terracotta text-on-terracotta',
    frameClassName: 'border-primary',
    actionClassName:
      'bg-antique-gold text-on-antique-gold hover:bg-primary hover:text-on-primary',
    caseStudy: {
      meta: 'HW-01 · HARDWARE & ELECTRONICS',
      problem:
        'Urban intersections rely on fixed signal timings that ignore live traffic density, causing avoidable congestion and delaying emergency vehicles.',
      approach:
        'Built an AI-based traffic signal system using Raspberry Pi 4B, with YOLO for real-time vehicle detection and counting and a ResNet-18 classifier to identify emergency vehicles such as ambulances and fire trucks.',
      decisions:
        'Designed adaptive scheduling combining weighted traffic density, lane fairness, and emergency-vehicle priority, integrated with Raspberry Pi 4B hardware and a Streamlit monitoring dashboard.',
      outcome:
        'Delivered a working final-year major project that adapts signal timing to live traffic conditions and prioritizes emergency vehicles across monitored lanes.',
    },
  },
  {
    id: 'er-license-prep',
    index: '02',
    discipline: 'software',
    category: 'SOFTWARE & SYSTEMS',
    title: 'Er. License Prep',
    description:
      'License prep web app for Engineering License exam preparation, letting students choose their engineering discipline and practice syllabus MCQs with KaTeX derivations and study notes.',
    tech: 'WEB APP · SYLLABUS · MCQ PRACTICE · KATEX',
    image: '/images/explorations_er_license_prep.png',
    imageAlt:
      'Er. License Prep website showing engineering discipline selection, subjects and syllabus topics',
    imageNote:
      'Er. License Prep engineering discipline selection page',
    reportUrl: 'https://license.chandbibek.com.np',
    actionLabel: 'Link to the Website →',
    featured: true,
    tagClassName: 'bg-secondary text-on-secondary',
    frameClassName: 'border-secondary',
    actionClassName:
      'bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary',
    caseStudy: {
      meta: 'SW-02 · SOFTWARE & SYSTEMS',
      problem:
        'Engineering License exam candidates need structured access to syllabus topics and practice MCQs across engineering disciplines.',
      approach:
        'Built a web app where users choose their engineering discipline, browse subjects and syllabus topics, and practice MCQs with KaTeX derivations and study notes.',
      decisions:
        'Organized content by engineering discipline, subject, and topic, with search and filtering plus a quick practice entry point.',
      outcome:
        'Live at license.chandbibek.com.np as a study companion for Engineering License exam preparation.',
    },
  },
  {
    id: 'esp32-voting-machine',
    index: '03',
    discipline: 'hardware',
    category: 'HARDWARE & ELECTRONICS',
    title: 'ESP32-Based Biometric Electronic Voting Machine',
    description:
      'Fingerprint-authenticated electronic voting prototype built around an ESP32, with voter verification, vote recording, and a web-based results interface.',
    tech: 'ESP32 · EMBEDDED C/C++ · FINGERPRINT SENSOR · KICAD',
    image: '/images/explorations_esp32_voting_machine.jpg',
    imageAlt:
      'ESP32-based biometric electronic voting machine prototype with keypad, LCD, push buttons, and buzzer on a workbench',
    imageNote:
      'ESP32 biometric electronic voting machine prototype with fingerprint sensor, keypad, and LCD',
    reportUrl:
      'https://drive.google.com/file/d/1qSfpCF5MiBEZzaYcZrmmcKoi8GWXgEkU/view?usp=sharing',
    featured: true,
    tagClassName: 'bg-terracotta text-on-terracotta',
    frameClassName: 'border-primary',
    actionClassName:
      'bg-antique-gold text-on-antique-gold hover:bg-primary hover:text-on-primary',
    caseStudy: {
      meta: 'HW-03 · HARDWARE & ELECTRONICS',
      problem:
        'Traditional voting setups lack reliable voter authentication and transparent, timely result tabulation.',
      approach:
        'Built a fingerprint-authenticated electronic voting prototype around an ESP32 microcontroller, integrating a fingerprint sensor, keypad, LCD, push buttons, and buzzer with voter verification and vote recording in Embedded C/C++.',
      decisions:
        'Used KiCad for schematic design and added a web-based interface for displaying voting results.',
      outcome:
        'Working minor project prototype demonstrating biometric voter verification, electronic vote recording, and web-based result display.',
    },
  },
  {
    id: 'chronelab-website',
    index: '04',
    discipline: 'software',
    category: 'SOFTWARE & SYSTEMS',
    title: 'Chronelab Technology',
    description:
      'Company website for Chronelab Technology, a software development and outsourcing company based in Dhapakhel, Lalitpur, Nepal, built with React.',
    tech: 'REACT · WEB · RESPONSIVE DESIGN',
    image: '/images/explorations_chronelab.png',
    imageAlt:
      'Chronelab Technology website homepage with dark theme and hero section',
    imageNote:
      'Chronelab Technology website homepage',
    reportUrl: 'https://chronelab.com',
    actionLabel: 'Link to the Website →',
    imageFit: 'contain',
    featured: false,
    tagClassName: 'bg-secondary text-on-secondary',
    frameClassName: 'border-secondary',
    actionClassName:
      'bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary',
    caseStudy: {
      meta: 'SW-04 · SOFTWARE & SYSTEMS',
      problem:
        'Chronelab Technology needed a modern web presence to showcase its software development, mobile app, web platform, and agentic AI services.',
      approach:
        'Created the company website using React, presenting services, work, team, careers, FAQ, and contact information.',
      decisions:
        'Built a responsive, dark-themed marketing site serving clients in Nepal and abroad.',
      outcome:
        'Live at chronelab.com, representing Chronelab Technology as an outsourcing and software development company based in Dhapakhel, Lalitpur, Nepal.',
    },
  },
  {
    id: 'pressone-phonar',
    index: '05',
    discipline: 'software',
    category: 'SOFTWARE & SYSTEMS',
    title: 'PressOne — Phonar App',
    description:
      'An AI-assisted IVR navigation app for iOS and Android that lets users search companies, preview phone menus, and reach the right department through Twilio Voice, DTMF, and real-time WebSocket guidance.',
    tech: 'MOBILE & AI · iOS & ANDROID · TWILIO VOICE · WEBSOCKETS',
    image: '/images/explorations_pressone.jpg',
    imageAlt:
      'PressOne Phonar app banner showing an airline phone menu with the headline Skip the phone tree',
    imageNote:
      'PressOne Phonar app banner showing an airline phone menu',
    reportUrl: 'https://www.phonarcorp.com',
    actionLabel: 'Link to the Website →',
    imageFit: 'contain',
    featured: false,
    tagClassName: 'bg-secondary text-on-secondary',
    frameClassName: 'border-secondary',
    actionClassName:
      'bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary',
    caseStudy: {
      meta: 'SW-05 · SOFTWARE & SYSTEMS',
      problem:
        'Callers waste time navigating complex company phone trees before reaching the right department.',
      approach:
        'Built an AI-assisted IVR navigation app for iOS and Android that lets users search companies, preview phone menus, and reach the right department using Twilio Voice, DTMF, and real-time WebSocket guidance.',
      decisions:
        'Combined mobile development with AI-assisted call navigation, real-time WebSocket guidance, and Twilio Voice and DTMF integration.',
      outcome:
        'Shipped PressOne Phonar as an iOS and Android app for navigating company phone systems.',
    },
  },
]

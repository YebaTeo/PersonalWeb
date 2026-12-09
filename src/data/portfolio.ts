export type ProjectId = 'recykuy' | 'juxtapose' | 'hapbeep' | 'padam' | 'bebaduy'

export interface FactItem {
  value: string
  label: string
}

export interface ProjectPhotoSlot {
  id: string
  src?: string
  fit?: 'cover' | 'contain'
  suggestedFilename: string
  caption: string
  shotPrompt: string
  alt: string
  width: number
  height: number
}

export interface ProjectItem {
  index: string
  id: ProjectId
  title: string
  subtitle: string
  period: string
  domain: string
  logo: string
  recognition?: string
  summary: string
  context: string
  technicalNotes: string[]
  outcome: string
  tech: string[]
  photos: ProjectPhotoSlot[]
}

export interface StoryChapter {
  index: string
  period: string
  title: string
  organization: string
  narrative: string
  facts?: string[]
  projects?: ProjectId[]
}

export interface SkillRow {
  category: string
  skills: string[]
}

export const PROFILE = {
  displayName: 'Yeba Teo',
  fullName: 'Yeba Teo Reinhad Gunawan',
  role: 'AI/ML & iOS Developer',
  location: 'Jakarta, Indonesia',
  email: 'yebateo.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yebateo',
  github: 'https://github.com/yebateo',
  cvDownloadHref: '/Yeba-Teo-CV.pdf',
  cvFilename: 'Yeba-Teo-CV.pdf',
  /**
   * Full 8-direction + center gaze portrait frames (960x960 optimized from your source photos).
   */
  portraitGaze: {
    center: '/assets/portrait/center.jpg',
    up: '/assets/portrait/up.jpg',
    upRight: '/assets/portrait/up-right.jpg',
    right: '/assets/portrait/right.jpg',
    downRight: '/assets/portrait/down-right.jpg',
    down: '/assets/portrait/down.jpg',
    downLeft: '/assets/portrait/down-left.jpg',
    left: '/assets/portrait/left.jpg',
    upLeft: '/assets/portrait/up-left.jpg',
  },
  leadStatement:
    'I studied Social Sciences to understand people. Now I build practical AI and iOS apps with their needs in mind.',
} as const

export const CV_FACTS: FactItem[] = [
  { value: '3.84 / 4.00', label: 'Information Systems, UBM' },
  { value: '100+', label: 'Students taught, Timedoor' },
  { value: '2nd Place', label: 'Technofest 2025 AI' },
  { value: '100+ / 2,000+', label: "Apple Developer Academy '26" },
]

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    id: 'recykuy',
    title: 'RECYKUY',
    subtitle: 'AI waste detector and recycling idea generator',
    period: 'May 2025',
    domain: 'Python / TensorFlow / Groq LLM',
    logo: '/assets/logos/recykuy.jpg',
    recognition: '2nd Place, Technofest 2025',
    summary:
      'Classifies images into six waste categories with TensorFlow/Keras and generates recycling ideas with Groq Llama 3.1 8B Instant.',
    context:
      'Sorting waste is only half the hurdle; people also need immediate ideas for what to do with an item once it is identified. Built in a three-person team for Technofest 2025.',
    technicalNotes: [
      'Led dataset preparation, model development, and optimization for a six-category TensorFlow/Keras waste classifier.',
      'Integrated the classifier into a Python API connected to Groq Llama 3.1 8B Instant for recycling suggestions.',
    ],
    outcome: 'Earned second place in the AI Hackathon at Technofest 2025 for sustainability.',
    tech: ['Python', 'TensorFlow', 'Keras', 'Groq Llama 3.1 8B Instant'],
    photos: [
      {
        id: 'recykuy-1',
        src: undefined,
        suggestedFilename: 'public/assets/recykuy-1.jpg',
        caption: 'Six-category waste classification and recycling ideas',
        shotPrompt: 'Drop a screenshot of RECYKUY classification output or web demo',
        alt: 'RECYKUY waste detection and recycling idea screen',
        width: 1200,
        height: 800,
      },
      {
        id: 'recykuy-2',
        src: undefined,
        suggestedFilename: 'public/assets/recykuy-2.jpg',
        caption: 'Technofest 2025 AI Hackathon presentation and award',
        shotPrompt: 'Drop a photo from Technofest 2025 or training metrics notebook',
        alt: 'RECYKUY Technofest 2025 second place award photo',
        width: 1200,
        height: 800,
      },
    ],
  },
  {
    index: '02',
    id: 'juxtapose',
    title: 'JUXTAPOSE',
    subtitle: 'Philosophical book discovery and vendor comparison',
    period: 'May 2026',
    domain: 'iOS / SerpAPI / Google Shopping API',
    logo: '/assets/logos/juxtapose.jpg',
    recognition: 'Featured in #BuiltWithSerpApi',
    summary:
      'SwiftUI iOS app for finding philosophy books and comparing prices and delivery times across vendors.',
    context:
      'Finding niche philosophy editions often means checking multiple stores to weigh price against shipping speed. JUXTAPOSE! automates book search and vendor comparison.',
    technicalNotes: [
      'Integrated SerpAPI for book search and Google Shopping API for listings, pricing, and delivery estimates.',
      'Built comparison logic to rank purchasing options by delivery time and price.',
    ],
    outcome: 'Featured in SerpApi official #BuiltWithSerpApi weekly project roundup.',
    tech: ['SwiftUI', 'SerpAPI', 'Google Shopping API', 'iOS'],
    photos: [
      {
        id: 'juxtapose-1',
        src: '/assets/projects/juxtapose-ui.jpg',
        fit: 'cover',
        suggestedFilename: 'public/assets/projects/juxtapose-ui.jpg',
        caption: 'Juxtapose 3-screen iOS showcase: book search, discovery, and vendor price comparison',
        shotPrompt: 'Drop a screenshot of JUXTAPOSE book discovery or detail view',
        alt: 'JUXTAPOSE three-screen iPhone mockup showing book search and marketplace price comparison',
        width: 800,
        height: 450,
      },
      {
        id: 'juxtapose-2',
        src: '/assets/projects/juxtapose-stage.jpg',
        fit: 'cover',
        suggestedFilename: 'public/assets/projects/juxtapose-stage.jpg',
        caption: 'Presenting the fragmented philosophy-book buying problem on stage at Apple Developer Academy',
        shotPrompt: 'Drop a presentation or demo photo for JUXTAPOSE',
        alt: 'Yeba Teo presenting JUXTAPOSE on stage in front of the Hard to find slide',
        width: 480,
        height: 249,
      },
      {
        id: 'juxtapose-3',
        src: '/assets/projects/juxtapose-team.jpg',
        fit: 'contain',
        suggestedFilename: 'public/assets/projects/juxtapose-team.jpg',
        caption: 'Five-member Juxtapose team with the live app at Apple Developer Academy',
        shotPrompt: 'Drop a team photo for JUXTAPOSE',
        alt: 'Five-member JUXTAPOSE team posing in front of the showcase display with an iPad',
        width: 480,
        height: 853,
      },
    ],
  },
  {
    index: '03',
    id: 'hapbeep',
    title: 'HAPBEEP',
    subtitle: 'watchOS road-sound to wrist-haptic translator',
    period: 'July 2026',
    domain: 'watchOS / Core ML / Accessibility',
    logo: '/assets/logos/hapbeep.jpg',
    recognition: '3-Model Core ML Ensemble',
    summary:
      'Apple Watch app that recognizes ambient road sounds in real time and translates them into distinct wrist haptic alerts for Deaf and hard-of-hearing users.',
    context:
      'Walking near traffic relies heavily on audio cues like horns and sirens. HAPBEEP runs on-device to map road sounds into distinguishable wrist vibration patterns.',
    technicalNotes: [
      'Combined Apple SoundAnalysis with a weighted soft-voting ensemble of three Core ML classifiers for real-time recognition.',
      'Mapped road sound categories to distinct watchOS haptic alert patterns.',
    ],
    outcome:
      'Built a real-time watchOS prototype pairing ensemble audio ML with tactile accessibility alerts.',
    tech: ['watchOS', 'SwiftUI', 'Core ML', 'SoundAnalysis'],
    photos: [
      {
        id: 'hapbeep-1',
        src: '/assets/projects/hapbeep-poster.jpg',
        fit: 'contain',
        suggestedFilename: 'public/assets/projects/hapbeep-poster.jpg',
        caption: 'HapBeep overview poster detailing CoreML, AVFoundation, WKHapticType, and the five-person team',
        shotPrompt: 'Drop a photo or screenshot of HAPBEEP running on Apple Watch',
        alt: 'HAPBEEP overview poster showing watchOS icon, team roles, CoreML, AVFoundation, and WKHapticType',
        width: 480,
        height: 853,
      },
      {
        id: 'hapbeep-2',
        src: '/assets/projects/hapbeep-booth.jpg',
        fit: 'contain',
        suggestedFilename: 'public/assets/projects/hapbeep-booth.jpg',
        caption: 'Demonstrating HapBeep watchOS haptic alerts at the Apple Developer Academy exhibition',
        shotPrompt: 'Drop a photo of wrist testing or showcase booth',
        alt: 'Five-person HAPBEEP team posing at the Apple Developer Academy showcase booth with live screens',
        width: 480,
        height: 640,
      },
    ],
  },
  {
    index: '04',
    id: 'padam',
    title: 'PADAM',
    subtitle: 'Firefighter water source discovery app',
    period: 'Aug to Sept 2026',
    domain: 'iOS / MapKit / Core Location',
    logo: '/assets/logos/padam.jpg',
    summary:
      'Maps nearby hydrants, rivers, swimming pools, and fire stations with incident-based routing for firefighters.',
    context:
      'During fire emergencies, responders need fast visibility into usable water sources around an incident. PADAM unifies scattered location datasets into one MapKit view.',
    technicalNotes: [
      'Integrated datasets for hydrants, rivers, swimming pools, and fire stations with MapKit and Core Location.',
      'Implemented incident-based nearby recommendations, route visualization, and resource details.',
    ],
    outcome: 'Consolidated civic water-source datasets into an incident-oriented iOS routing tool.',
    tech: ['SwiftUI', 'MapKit', 'Core Location'],
    photos: [
      {
        id: 'padam-1',
        src: '/assets/projects/padam-ui.jpg',
        fit: 'cover',
        suggestedFilename: 'public/assets/projects/padam-ui.jpg',
        caption: 'PADAM 3-screen iOS showcase: Jakarta hydrant map, nearby water sources, and route view',
        shotPrompt: 'Drop an iOS MapKit screenshot showing water source pins and route',
        alt: 'PADAM three-screen dark iPhone showcase displaying Jakarta hydrants, nearby resources, and routing',
        width: 800,
        height: 444,
      },
      {
        id: 'padam-2',
        src: '/assets/projects/padam-command.jpg',
        fit: 'cover',
        suggestedFilename: 'public/assets/projects/padam-command.jpg',
        caption: 'Field visit with firefighters at the Central Jakarta Fire Department Sub Command Center',
        shotPrompt: 'Drop a field visit or firefighter testing photo',
        alt: 'PADAM team posing with uniformed firefighters inside Jakarta Pusat Fire Department Sub Command Center',
        width: 480,
        height: 270,
      },
      {
        id: 'padam-3',
        src: '/assets/projects/padam-pitch.jpg',
        fit: 'contain',
        suggestedFilename: 'public/assets/projects/padam-pitch.jpg',
        caption: 'Presenting PADAM to mentors and guests at Apple Developer Academy',
        shotPrompt: 'Drop a pitch or presentation photo',
        alt: 'Team pitching PADAM on stage in front of the Helping Command Center decide quickly slide',
        width: 480,
        height: 640,
      },
    ],
  },
  {
    index: '05',
    id: 'bebaduy',
    title: 'BEBADUY',
    subtitle: 'Offline 3D Baduy rice farming learning app',
    period: 'Oct to Dec 2026',
    domain: 'iOS / SceneKit / Metal',
    logo: '/assets/logos/bebaduy.jpg',
    recognition: 'Built in 40 working days',
    summary:
      'Six interactive 3D chapters built in SwiftUI, SceneKit, and Metal exploring Baduy rice-farming traditions through touch, motion, and haptics.',
    context:
      'Cultural stewardship is hard to feel through text alone. BEBADUY uses offline 3D scenes, touch, device motion, and haptic feedback to make Baduy rice-farming traditions tactile.',
    technicalNotes: [
      'Built six offline interactive 3D chapters in SwiftUI, SceneKit, and Metal in 40 working days.',
      'Designed touch and motion learning activities paired with haptic feedback.',
    ],
    outcome:
      'Delivered all six interactive 3D cultural learning chapters on schedule at Apple Developer Academy.',
    tech: ['SwiftUI', 'SceneKit', 'Metal', 'Haptics'],
    photos: [
      {
        id: 'bebaduy-1',
        src: '/assets/projects/bebaduy-team.jpg',
        fit: 'cover',
        suggestedFilename: 'public/assets/projects/bebaduy-team.jpg',
        caption: 'Welcoming Baduy Dalam guests with the BEBADUY team and mentors at Apple Developer Academy',
        shotPrompt: 'Drop an iOS screenshot of a 3D SceneKit/Metal chapter in BEBADUY',
        alt: 'Baduy Dalam visitors seated with the BEBADUY team and mentors at Apple Developer Academy Jakarta',
        width: 480,
        height: 270,
      },
      {
        id: 'bebaduy-2',
        src: '/assets/projects/bebaduy-review.jpg',
        fit: 'cover',
        suggestedFilename: 'public/assets/projects/bebaduy-review.jpg',
        caption: 'Sharing and reviewing the Baduy rice-farming learning app directly with Baduy Dalam visitors',
        shotPrompt: 'Drop a screenshot of an interactive gesture or chapter map',
        alt: 'BEBADUY team and Baduy Dalam guests seated across a conference table reviewing the app',
        width: 480,
        height: 360,
      },
    ],
  },
]

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: '01',
    period: 'Jul 2019 to Jul 2022',
    title: 'High School Diploma, Social Sciences',
    organization: 'SMAN 54 Jakarta',
    narrative:
      'Completed the Social Sciences track, building an early foundation in understanding people, communication, and community dynamics.',
  },
  {
    index: '02',
    period: 'Sept 2020 to Sept 2021',
    title: 'Organization Leader',
    organization: 'Rohani Kristen (ROHKRIS), SMAN 54 Jakarta',
    narrative:
      'Led a team of 32 students across school, community, church, and government partnerships, and organized a pandemic-era Christmas celebration for 100+ participants recognized as "The Most Successful Event."',
  },
  {
    index: '03',
    period: 'Aug 2022 to Feb 2026',
    title: "Bachelor's Degree in Information Systems",
    organization: 'Universitas Bunda Mulia',
    narrative:
      'Graduated in Information Systems with a 3.84/4.00 GPA; relevant coursework includes AI, data mining, statistics, probability, algorithms, and big data.',
  },
  {
    index: '04',
    period: 'Sept 2022 to Present',
    title: 'Small Group Leader',
    organization: 'Jakarta Praise Community Church',
    narrative:
      "Lead weekly discussions supporting teenagers' personal and spiritual growth, providing individualized mentorship and collaborating with parents.",
  },
  {
    index: '05',
    period: 'Nov 2024 to Present',
    title: 'Part-time Coding Instructor',
    organization: 'Timedoor Academy',
    narrative:
      'Teaching 100+ students aged 5 to 21 in Python, Scratch, web development, data science, machine learning, and computer vision.',
  },
  {
    index: '06',
    period: 'May 2025',
    title: '2nd Place, AI Hackathon',
    organization: 'Technofest 2025',
    narrative:
      'Led dataset preparation, TensorFlow/Keras modeling, and Groq LLM integration in a three-person sustainability team.',
    projects: ['recykuy'],
  },
  {
    index: '07',
    period: 'Mar to Dec 2026',
    title: 'Junior Developer, Apple Ecosystem',
    organization: 'Apple Developer Academy @ UC, Jakarta',
    narrative:
      'Selected as one of 100+ scholarship recipients from more than 2,000 applicants across Indonesia, developing four iOS and watchOS apps through Challenge Based Learning.',
    projects: ['juxtapose', 'hapbeep', 'padam', 'bebaduy'],
  },
]

export const SKILL_ROWS: SkillRow[] = [
  {
    category: 'AI, ML & Data',
    skills: [
      'Python',
      'SQL',
      'Machine Learning',
      'Core ML',
      'Core AI',
      'TensorFlow / Keras',
      'LLM Integration',
      'Data Analysis',
      'Tableau',
      'RapidMiner',
      'WEKA',
    ],
  },
  {
    category: 'Apple & Mobile',
    skills: [
      'Swift',
      'SwiftUI',
      'watchOS',
      'SoundAnalysis',
      'SceneKit',
      'Metal',
      'MapKit',
      'Core Location',
      'React Native',
    ],
  },
  {
    category: 'Languages & Web',
    skills: ['JavaScript', 'Java', 'C / C++', 'HTML', 'CSS', 'PHP', 'Git'],
  },
  {
    category: 'Teaching & Core',
    skills: ['STEM Teaching', 'Problem-Solving', 'Critical Thinking', 'Communication', 'Teamwork'],
  },
]

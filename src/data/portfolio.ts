/**
 * Portfolio Data Types and Content
 *
 * Single source of truth for all personal, academic, and project content.
 * Components receive typed data via props only — no personal info is hardcoded in UI.
 */

export interface PersonalInfo {
  firstName: string
  lastName: string
  name: string
  monogram: string
  title: string
  positioning: string
  heroSummary: string
  bio: string[]
  location: string
  email: string
  phone?: string
  image?: string
  openToOpportunities: boolean
  availabilityLabel: string
}

export interface SocialLink {
  name: string
  url: string
  handle?: string
  icon: 'Github' | 'Linkedin' | 'Code2' | 'Mail'
}

export interface NavLink {
  label: string
  href: string
  index: string
}

export type SkillCategory =
  | 'Languages'
  | 'Robotics & Embedded'
  | 'CAD & Design'
  | 'AI/ML'
  | 'Computer Vision'
  | 'Web'
  | 'Tools'
  | 'Currently Learning'

export interface Skill {
  name: string
  category: SkillCategory
}

export type ProjectDiagramId = 'edumic' | 'medivue' | 'home-credit' | 'hr-analytics'

export interface Project {
  id: string
  code: string
  title: string
  category: string
  context: string
  description: string
  problem: string
  contribution: string
  implementation: string
  tags: string[]
  image?: string
  diagramId: ProjectDiagramId
  demoUrl?: string
  githubUrl?: string
  featured: boolean
  year: string
}

export interface Experience {
  id: string
  company: string
  shortOrg: string
  position: string
  location: string
  startDate: string
  endDate: string | null
  focus: string
  description: string
  supervision?: string
  achievements: string[]
  outcomes: string[]
  tags: string[]
  offerLetterUrl?: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  location: string
  startDate: string
  endDate: string
  gpa?: string
  achievements: string[]
}

export interface Achievement {
  id: string
  title: string
  description: string
  date: string
  category: string
  metric?: string
  url?: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
  credentialId?: string
  credentialUrl?: string
  image?: string
  featured?: boolean
}

export interface CompetitiveProgramming {
  id: string
  platform: string
  username: string
  rating?: number
  rank?: string
  profileUrl: string
  achievements: string[]
}

export interface Research {
  id: string
  title: string
  authors: string[]
  publication?: string
  date: string
  abstract: string
  tags: string[]
  paperUrl?: string
  citationCount?: number
}

export interface ContactInfo {
  title: string
  subtitle: string
  availability: string
  collaborationNote: string
}

export interface AboutHighlight {
  label: string
  value: string
  detail: string
}

export const personalInfo: PersonalInfo = {
  firstName: 'Nilesh',
  lastName: 'Gupta',
  name: 'Nilesh Gupta',
  monogram: 'NG',
  title: 'Robotics & AI Engineering Student · Research Intern at CAIR, IIT Mandi',
  positioning: 'Robotics & AI Engineering',
  heroSummary:
    'B.Tech Computer Science (Robotics & AI) student at Lovely Professional University (9.06 CGPA) and Research Intern at CAIR, IIT Mandi, working on underwater robot path planning, embedded IoT systems, and applied machine learning.',
  bio: [
    'I am a B.Tech student in Computer Science Engineering (Robotics and AI) at Lovely Professional University (9.06 CGPA) and a Research Intern at the Centre for Artificial Intelligence and Robotics (CAIR), IIT Mandi.',
    'My work sits at the boundary between physical hardware and statistical intelligence: from ESP32-based embedded sensor systems for elderly care and real-time lecture transcription to underwater robot path planning in Python and risk modeling developed during the Global Consumer Intelligence program at Matsuo Laboratory, University of Tokyo.',
  ],
  location: 'Punjab, India',
  email: 'nileshkrishesh@gmail.com',
  phone: '+91-8770601362',
  image: '/images/profile.jpg',
  openToOpportunities: true,
  availabilityLabel: 'Open to Research Collaborations & Internships',
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/Nileshkrishesh',
    handle: 'Nileshkrishesh',
    icon: 'Github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/nileshkrishesh',
    handle: 'in/nileshkrishesh',
    icon: 'Linkedin',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/Nileshkrishesh/',
    handle: 'Nileshkrishesh',
    icon: 'Code2',
  },
  {
    name: 'Email',
    url: 'mailto:nileshkrishesh@gmail.com',
    handle: 'nileshkrishesh@gmail.com',
    icon: 'Mail',
  },
]

export const navLinks: NavLink[] = [
  { index: '01', label: 'About', href: '#about' },
  { index: '02', label: 'Projects', href: '#projects' },
  { index: '03', label: 'Skills', href: '#skills' },
  { index: '04', label: 'Experience', href: '#experience' },
  { index: '05', label: 'Credentials', href: '#credentials' },
  { index: '06', label: 'Contact', href: '#contact' },
]

export const aboutHighlights: AboutHighlight[] = [
  {
    label: 'Research Lab',
    value: 'CAIR, IIT Mandi',
    detail: 'Research Intern (Aug–Dec 2026) · Underwater robot path planning',
  },
  {
    label: 'UTokyo GCI',
    value: 'Rank 4 / 10 Finalists',
    detail: 'LPU-GCI Finalist & Rank 285 / 2,500 Worldwide, Matsuo Lab',
  },
  {
    label: 'Hardware Hackathon',
    value: '2nd Place · DTU',
    detail: 'Human Device Interface Track at SemiXthon’26',
  },
  {
    label: 'Academic Standing',
    value: '9.06 / 10.0 CGPA',
    detail: 'B.Tech CSE (Robotics & AI), Lovely Professional University',
  },
]

export const focusAreas: string[] = [
  'Artificial Intelligence & Machine Learning',
  'Robotics, Path Planning & Embedded Systems',
  'IoT & Healthcare Technology',
  'Data Analytics & Business Intelligence',
]

export const skillCategories: SkillCategory[] = [
  'Languages',
  'Robotics & Embedded',
  'CAD & Design',
  'AI/ML',
  'Computer Vision',
  'Web',
  'Tools',
  'Currently Learning',
]

export const skills: Skill[] = [
  // Languages
  { name: 'Python', category: 'Languages' },
  { name: 'C++', category: 'Languages' },
  { name: 'C', category: 'Languages' },
  { name: 'JavaScript', category: 'Languages' },

  // Robotics & Embedded
  { name: 'Embedded Systems', category: 'Robotics & Embedded' },
  { name: 'ESP32', category: 'Robotics & Embedded' },
  { name: 'Arduino', category: 'Robotics & Embedded' },
  { name: 'Raspberry Pi', category: 'Robotics & Embedded' },

  // CAD & Design
  { name: 'Autodesk Fusion', category: 'CAD & Design' },
  { name: 'AutoCAD', category: 'CAD & Design' },
  { name: 'PTC Creo', category: 'CAD & Design' },

  // AI/ML
  { name: 'Machine Learning', category: 'AI/ML' },
  { name: 'NumPy', category: 'AI/ML' },
  { name: 'Pandas', category: 'AI/ML' },
  { name: 'Matplotlib', category: 'AI/ML' },

  // Computer Vision
  { name: 'OpenCV', category: 'Computer Vision' },

  // Web
  { name: 'React.js', category: 'Web' },
  { name: 'HTML', category: 'Web' },
  { name: 'CSS', category: 'Web' },
  { name: 'PostgreSQL', category: 'Web' },
  { name: 'MongoDB', category: 'Web' },

  // Tools
  { name: 'Git/GitHub', category: 'Tools' },
  { name: 'MATLAB', category: 'Tools' },

  // Currently Learning
  { name: 'Data Structures & Algorithms (C++)', category: 'Currently Learning' },
  { name: 'Deep Learning', category: 'Currently Learning' },
  { name: 'ROS2', category: 'Currently Learning' },
]

export const projects: Project[] = [
  {
    id: 'edumic',
    code: 'PRJ-01',
    title: 'Smart AI Classroom Microphone (EduMic)',
    category: 'Embedded IoT · Speech & NLP',
    context: 'Hardware + Cloud Education System',
    description:
      'ESP32-based smart classroom assistant converting live teacher speech into structured text, lecture summaries, key formulas, and AI-generated MCQs.',
    problem:
      'Classroom lectures carry high information density—especially formulas and verbal derivations—that students struggle to capture accurately in noisy acoustic environments.',
    contribution:
      'Built the end-to-end ESP32 audio capture pipeline, implemented background noise filtering to clean incoming lecture audio, and integrated the speech-to-text, NLP summarization, and cloud web storage workflow.',
    implementation:
      'ESP32 microcontroller acquires classroom audio through noise-filtering preprocessing stages and streams speech to a Python NLP pipeline for transcription, formula extraction, lecture summarization, and automated MCQ generation backed by a web platform.',
    tags: ['ESP32', 'Python', 'NLP', 'Speech Recognition', 'IoT', 'Web Platform', 'Cloud Storage'],
    diagramId: 'edumic',
    featured: true,
    year: '2025',
  },
  {
    id: 'medivue',
    code: 'PRJ-02',
    title: 'MediVue – Smart Health Monitoring System for Elderly Care',
    category: 'Embedded IoT · Healthcare Telemetry',
    context: 'Real-Time Vital & Fall-Detection Node',
    description:
      'IoT healthcare monitoring system providing continuous vital-sign tracking, automated fall detection, and instant caregiver emergency alerts for independent elderly individuals.',
    problem:
      'Elderly individuals living independently face delayed intervention during acute cardiac, respiratory, or fall events when continuous, automated telemetry and caregiver alerting are absent.',
    contribution:
      'Architected the multi-sensor hardware node on Arduino and ESP32, wrote embedded firmware for vital acquisition and fall-event logic, and implemented automated caregiver notification triggers.',
    implementation:
      'Integrates heart rate, SpO2, body temperature, and fall-detection sensors with microcontroller firmware that continuously samples telemetry, flags threshold anomalies or fall events, and dispatches instant alerts to caregivers.',
    tags: ['IoT', 'Embedded Systems', 'Arduino', 'ESP32', 'Healthcare Tech', 'Sensor Integration', 'Real-time Monitoring'],
    diagramId: 'medivue',
    featured: true,
    year: '2025',
  },
  {
    id: 'home-credit',
    code: 'PRJ-03',
    title: 'Home Credit Default Risk',
    category: 'Applied ML · Risk Modeling',
    context: 'GCI Competition · Matsuo Lab, University of Tokyo (Rank 285 / 2,500)',
    description:
      'Machine learning pipeline predicting individual loan default probability from multidimensional financial records; ranked 285 worldwide among 2,500 participants.',
    problem:
      'Evaluating creditworthiness for applicants with sparse or complex financial histories requires extracting reliable risk signals across heterogeneous, imbalanced tabular records.',
    contribution:
      'Performed exploratory analysis and feature engineering across multidimensional customer financial tables, then trained and validated supervised risk-scoring models, ranking 285 worldwide among 2,500 participants.',
    implementation:
      'Built a tabular ML pipeline in Python using pandas and scikit-learn to engineer domain risk ratios, handle missing credit records, and output calibrated default probabilities.',
    tags: ['Python', 'Machine Learning', 'Risk Analytics', 'Feature Engineering', 'pandas', 'scikit-learn'],
    diagramId: 'home-credit',
    featured: false,
    year: '2025',
  },
  {
    id: 'hr-analytics',
    code: 'PRJ-04',
    title: 'Business Proposal: HR Analytics for Employee Attrition',
    category: 'Data Analytics · Predictive Modeling',
    context: 'GCI Course 2025 · Matsuo Lab, University of Tokyo',
    description:
      'Predictive modeling and business proposal identifying attrition drivers and quantifying retention interventions through exploratory analysis and ML.',
    problem:
      'High employee attrition erodes institutional knowledge and raises hiring overhead, yet HR teams often lack predictive visibility into which organizational factors drive turnover.',
    contribution:
      'Identified attrition as the core business problem via market and dataset analysis, built and evaluated multiple predictive classifiers, and synthesized findings into a stakeholder proposal.',
    implementation:
      'Combined structured EDA in Python with comparative ML attrition models to surface key retention drivers and translate model outputs into actionable policy recommendations.',
    tags: ['Python', 'Machine Learning', 'Data Analytics', 'EDA', 'Business Intelligence'],
    diagramId: 'hr-analytics',
    featured: false,
    year: '2025',
  },
]

export const experiences: Experience[] = [
  {
    id: 'cair-iit-mandi',
    company: 'Centre for Artificial Intelligence and Robotics (CAIR), IIT Mandi',
    shortOrg: 'CAIR · IIT Mandi',
    position: 'Research Intern',
    location: 'IIT Mandi, Himachal Pradesh',
    startDate: 'August 2026',
    endDate: 'December 2026',
    focus: 'Path & Trajectory Planning for Underwater Robots',
    description:
      'Research Intern at CAIR, IIT Mandi working on path and trajectory planning for underwater robots, including Python simulation of A* path planning.',
    supervision: 'Supervisor: Dr. Jagadeesh Kadiyam · Mentor: Lakshyajit Behera',
    achievements: [
      'Working on path and trajectory planning for underwater robots',
      'Implemented A* path planning in Python and tested in simulation',
      'Conducting research under Supervisor Dr. Jagadeesh Kadiyam and Mentor Lakshyajit Behera',
    ],
    outcomes: [
      'A* path planning implemented and validated in Python simulation',
      'Research internship appointment (Aug–Dec 2026)',
    ],
    tags: ['Underwater Robotics', 'Path Planning', 'A* Algorithm', 'Python', 'IIT Mandi'],
    offerLetterUrl:
      'https://drive.google.com/file/d/1a9TRbe1aksk89N7fZ_yIYogjE57Sx3U7/view?usp=drive_link',
  },
]

export const education: Education[] = [
  {
    id: 'lpu',
    institution: 'Lovely Professional University',
    degree: 'Bachelor of Technology',
    field: 'Computer Science Engineering (Robotics and AI)',
    location: 'Punjab, India',
    startDate: 'May 2025',
    endDate: 'Present',
    gpa: '9.06 / 10.0 CGPA',
    achievements: [
      'Specialization in Robotics and Artificial Intelligence',
      'Focus on Machine Learning, Embedded Systems, and IoT',
      'Active participant in research competitions and hardware hackathons',
    ],
  },
  {
    id: 'senior-secondary',
    institution: 'Madhya Pradesh Board of Secondary Education (MPBSE)',
    degree: 'Senior Secondary',
    field: 'Science',
    location: 'Madhya Pradesh, India',
    startDate: '2022',
    endDate: '2024',
    gpa: '87%',
    achievements: [
      '87% aggregate in Senior Secondary Examination',
      'Core focus in Mathematics and Physical Sciences',
    ],
  },
  {
    id: 'secondary',
    institution: 'Madhya Pradesh Board of Secondary Education (MPBSE)',
    degree: 'Secondary',
    field: 'General',
    location: 'Madhya Pradesh, India',
    startDate: '2020',
    endDate: '2022',
    gpa: '86%',
    achievements: [
      '86% aggregate in Secondary Examination',
      'National Means-cum-Merit Scholarship (NMMSS) Scholar',
    ],
  },
]

export const primaryDegree = education[0]
  ? `${education[0].degree} in ${education[0].field}`
  : undefined

export const primaryUniversity = education[0]?.institution

export const achievements: Achievement[] = [
  {
    id: 'semixthon-2026',
    title: "2nd Position – Human Device Interface Track, SemiXthon'26",
    description:
      "Secured 2nd place in the Human Device Interface track at SemiXthon'26 hosted by Delhi Technological University (DTU), competing in hardware and IoT innovation.",
    date: '2026',
    category: 'Hackathon',
    metric: '2nd Place',
    url: 'https://drive.google.com/file/d/1hhAOmQNpxfFCXZuX9MnfV_HKaBLrDGJW/view?usp=drive_link',
  },
  {
    id: 'lpu-gci-rank4',
    title: 'Rank 4 of 10 Finalists – LPU-GCI Competition',
    description:
      'Placed 4th among 10 finalists in the Lovely Professional University – Global Consumer Intelligence Competition conducted by Matsuo Laboratory, University of Tokyo.',
    date: '2025',
    category: 'Competition',
    metric: 'Rank 4 / 10',
  },
  {
    id: 'gci-rank285',
    title: 'Rank 285 Worldwide – Global Consumer Intelligence Competition',
    description:
      'Secured global rank 285 among 2,500 participants in the Global Consumer Intelligence Competition hosted by Matsuo Laboratory, University of Tokyo.',
    date: '2025',
    category: 'Competition',
    metric: '285 / 2,500',
  },
  {
    id: 'quantum-computing-iitg',
    title: 'Certificate of Merit – Quantum Computing Summer Course (QC101)',
    description:
      'Completed the Easy Track of QC101 organized by 4i Labs, IIT Guwahati. Ranked in the top 10% of participants and awarded Certificate of Merit for project evaluation.',
    date: '2026',
    category: 'Academic Course',
    metric: 'Top 10%',
    url: 'https://drive.google.com/file/d/1u-1DJ-0jRQe4uyM_5izHYq_wNJbPOswK/view?usp=drive_link',
  },
  {
    id: 'nmmss-scholar',
    title: 'National Means-cum-Merit Scholarship (NMMSS)',
    description:
      'Awarded the National Means-cum-Merit Scholarship by the Government of India in recognition of academic merit.',
    date: '2021',
    category: 'Scholarship',
    metric: 'National Scholar',
  },
]

export const certifications: Certification[] = [
  {
    id: 'gci-utokyo-completion',
    name: 'Global Consumer Intelligence Course 2025 – Certificate of Completion',
    issuer: 'Matsuo Laboratory, University of Tokyo',
    date: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/1Y_bHOA76t4C6Nrm4b6a2KpucCi4SJZMI/view?usp=drive_link',
    featured: true,
  },
  {
    id: 'quantum-computing-iitg',
    name: 'QC101: Quantum Computing Summer Course (Certificate of Merit)',
    issuer: '4i Labs, IIT Guwahati',
    date: '2026',
    credentialId: 'Top 10% of participants',
    credentialUrl:
      'https://drive.google.com/file/d/1u-1DJ-0jRQe4uyM_5izHYq_wNJbPOswK/view?usp=drive_link',
    featured: true,
  },
  {
    id: 'convolve-hackathon',
    name: 'Convolve 4.0 Screening Round – Certificate of Merit',
    issuer: 'Pan-IIT AI/ML Hackathon (IIT Madras, Bombay, Delhi, Roorkee, Kharagpur, BHU, Hyderabad)',
    date: '2026',
    credentialId: 'Pan-IIT AI/ML Hackathon',
    credentialUrl:
      'https://drive.google.com/file/d/1vB9RopMbCLOJkDelS-3zcISdmskLu7jg/view?usp=sharing',
    featured: true,
  },
  {
    id: 'qualcomm-ai',
    name: 'AI Upskilling Certificate – Technical Foundations',
    issuer: 'Qualcomm Academy',
    date: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/1MfLYRnPet8qID0tplkKujVPjiKVBvMKM/view?usp=drive_link',
    featured: true,
  },
  {
    id: 'oracle-ai-database',
    name: 'Oracle AI Database Certified Foundations Associate',
    issuer: 'Oracle University',
    date: 'November 2026',
    credentialId: 'Oracle Certified · Valid until Nov 01, 2028',
    credentialUrl:
      'https://drive.google.com/file/d/1gout7dwGM1trWeLnAsSIkzjh5ExizzWJ/view?usp=sharing',
    featured: true,
  },
  {
    id: 'oracle-ai-agent',
    name: 'Oracle Fusion AI Agent Studio Certified Foundations Associate – Rel 1',
    issuer: 'Oracle',
    date: '2026',
    credentialId: 'Oracle Certified',
    credentialUrl:
      'https://drive.google.com/file/d/18XYLP8WnmlFRW9Abf2HrEkLoPRSDcBiy/view?usp=drive_link',
    featured: true,
  },
  {
    id: 'thingqbator-embedded',
    name: 'An Introduction to Embedded Systems – Certificate of Excellence',
    issuer: 'thingQbator (Nasscom Foundation)',
    date: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/1Sxi8jfqVEQUT-1GGMXnlEnwXtpmHGPv4/view?usp=drive_link',
    featured: true,
  },
  {
    id: 'dtu-hardware',
    name: 'North India Biggest Hardware Edition – Appreciation Certificate',
    issuer: 'Delhi Technological University (DTU)',
    date: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/1hhAOmQNpxfFCXZuX9MnfV_HKaBLrDGJW/view?usp=drive_link',
    featured: true,
  },
  {
    id: 'thingqbator-ml',
    name: 'Machine Learning and Image Processing – Certificate of Excellence',
    issuer: 'thingQbator (Nasscom Foundation)',
    date: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/1Pwz6KfxmgQut1O54aLTGb3u6L5qeVhV7/view?usp=drive_link',
  },
  {
    id: 'advitiya-fastline',
    name: "Fast Line Follower, ADVITIYA'26 – Certificate of Participation",
    issuer: 'IIT Ropar',
    date: '2026',
    credentialUrl:
      'https://drive.google.com/file/d/16doTwTEHVt1zEl3h1so-uipPLiKYw5oY/view?usp=drive_link',
  },
  {
    id: 'advitiya-prismbreak',
    name: "Prism Break, ADVITIYA'26 – Certificate of Participation",
    issuer: 'IIT Ropar',
    date: '2026',
    credentialUrl:
      'https://drive.google.com/file/d/1qNKWUlaA3bzsLG5MCYQpX9W8KK2yk_Qz/view?usp=drive_link',
  },
  {
    id: 'medha-iitb',
    name: 'Participant – MEDHA 2.0',
    issuer: 'IIT Bombay',
    date: '2026',
  },
  {
    id: 'robo-race',
    name: 'Robo Race – Certificate of Participation',
    issuer: 'Lovely Professional University',
    date: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/19CM5G6--PY0u8aRI9nOWRWhhHJVCMawk/view?usp=drive_link',
  },
  {
    id: 'techmarathon-lpu',
    name: 'Techmarathon 2K25 – Certificate of Participation',
    issuer: 'School of Electronics and Electrical Engineering, LPU',
    date: '2025',
    credentialId: 'Certificate No. 418071',
  },
  {
    id: 'codecarvan-lpu',
    name: 'Code Carvan 3.0 Mentor Session – Certificate of Participation',
    issuer: 'Coding Blocks, LPU',
    date: '2025',
    credentialUrl:
      'https://drive.google.com/file/d/1ljrtGFX_63JJkfCctw_v1qH3_SKOijwL/view?usp=drive_link',
  },
  {
    id: 'cybersmart-volunteer',
    name: 'CyberSmart Volunteer Certificate',
    issuer: 'WNS Cares & Cyber Smart',
    date: '2026',
    credentialUrl:
      'https://drive.google.com/file/d/1eiSfvuiW2Gioz9GN1Z_K06buwUVzqlbK/view?usp=drive_link',
  },
  {
    id: 'indian-laws',
    name: 'Indian Laws: Know Your Rights – Certificate of Completion',
    issuer: 'Learning Foundation Online',
    date: '2025',
    credentialId: '25OCT25/LFO/LAW/A113',
    credentialUrl:
      'https://drive.google.com/file/d/1Mggtii-he0bWeBzjLtlThLDHCPXXXfRj/view?usp=sharing',
  },
]

export const competitiveProgramming: CompetitiveProgramming[] = [
  {
    id: 'leetcode',
    platform: 'LeetCode',
    username: 'Nileshkrishesh',
    profileUrl: 'https://leetcode.com/u/Nileshkrishesh/',
    achievements: [
      'Practicing Data Structures & Algorithms in C++',
      'Active problem solver',
    ],
  },
]

export const research: Research[] = []

export const contactInfo: ContactInfo = {
  title: 'Available for research collaborations, internships, and robotics or AI engineering roles.',
  subtitle:
    'If you are working on autonomous systems, embedded intelligence, or applied machine learning—or reviewing applications for a lab or engineering team—reach out directly.',
  availability: 'Open to research collaborations, internships, and engineering roles',
  collaborationNote: 'Based in Punjab, India · Replies promptly via email',
}

export const resumePath = '/resume/Nilesh CV.pdf'

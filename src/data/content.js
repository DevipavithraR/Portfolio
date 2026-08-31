/**
 * ============================================================================
 *  CONTENT — every string on the site, sourced exclusively from
 *  Devi_Pavithra_R_Resume.pdf. No invented facts, metrics, links or claims.
 *  Link URLs (GitHub / LinkedIn) are placeholders to be swapped in one place.
 * ============================================================================
 */

export const identity = {
  name: 'Devi Pavithra R',
  firstName: 'Devi',
  lastName: 'Pavithra R',
  initials: 'DP',
  title: 'Full Stack Developer',
  tagline: 'Web, Mobile & AI-Integrated Systems',
  location: 'Tenkasi, Tamil Nadu, India',
  email: 'devipavithra12603@gmail.com',
  phone: '+91 9487801101',
  availability: 'Open to opportunities',
  links: {
    github: '#', // TODO: replace with real GitHub profile URL
    linkedin: '#', // TODO: replace with real LinkedIn profile URL
  },
}

export const heroStats = [
  { value: 1, suffix: '+', label: 'Year of professional experience' },
  { value: 10, suffix: '+', label: 'Projects delivered from scratch to deployment' },
  { value: 9, suffix: '', label: 'Patient-service modules in one hospital tool' },
  { value: 87, suffix: '%', label: 'Postgraduate score — Master of Computer Science' },
]

// Professional summary (verbatim restructuring of the resume summary)
export const about = {
  heading: 'Engineering dependable systems, end to end',
  paragraphs: [
    'Results-driven Full Stack Developer with 1 year of experience designing, developing, and deploying scalable web and mobile applications.',
    'Proficient in React, Angular, Python, .NET, and Node.js, with hands-on Android development using Kotlin and Flutter. Skilled in REST API integration, Microservices architecture, and database design using MySQL and PostgreSQL. Experienced in implementing CI/CD pipelines and Docker-based deployments.',
    'Experienced in AI-assisted software development — using AI coding agents including Claude Code, Cursor, Codex, Windsurf, and Antigravity for code generation, existing-code enhancement, structured prompt-driven development, and manual code verification.',
    'Known for clean architecture, scalable design patterns, and independently managing complex systems across diverse domains.',
  ],
  highlights: [
    'Full Stack Development & Software Architecture Understanding',
    'Problem Solving & Analytical Thinking',
    'Quick Learning Ability & Adaptability to New Technologies',
    'REST API Development & Database Design',
    'Team Collaboration & Agile Development',
    'Language-Agnostic Development Mindset',
  ],
}

// ---------------------------------------------------------------- Experience
export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Arffy Technologies',
    place: 'Idaikal',
    period: 'Jun 2025 — Present',
    startYear: 2025,
    points: [
      'Independently developed scalable web and mobile applications from scratch through deployment using React.js, Angular JS, Python, .NET, and Node.js.',
      'Owned end-to-end architecture across Microservices and Micro Frontend systems, ensuring modular and scalable application design.',
      'Built and shipped Android applications from the ground up using Kotlin and Flutter, integrating REST APIs via Retrofit.',
      'Designed, optimized, and deployed MySQL and PostgreSQL databases, implementing complete CI/CD pipelines and Docker-based deployments.',
      'Collaborated across UI/UX, QA, and DevOps teams while independently owning full product delivery from concept to release.',
    ],
    tags: ['React.js', 'Angular JS', 'Python', '.NET', 'Node.js', 'Kotlin', 'Flutter', 'Retrofit', 'MySQL', 'PostgreSQL', 'CI/CD', 'Docker'],
  },
  {
    role: 'PHP Full Stack Developer Intern',
    company: 'KiteCareer',
    place: 'Surandai',
    period: 'Nov 2024 — May 2025',
    startYear: 2024,
    points: [
      'Independently developed responsive interfaces from scratch using HTML, CSS, and JavaScript, integrating RESTful APIs for complete frontend-backend communication.',
      'Built and maintained the Metropolis Hospital Ticketing Tool end-to-end, supporting 9 patient-service modules using PHP, MySQL, and VPN-based deployment.',
      'Optimized MySQL queries for performance and ensured SLA compliance through secure VPN, PuTTY, and WinSCP-based access.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'REST APIs', 'VPN deployment'],
  },
]

// ------------------------------------------------------------------ Projects
export const projects = [
  {
    id: 'wellness',
    title: 'Wellness — E-Commerce Web Application',
    category: 'Web · E-Commerce',
    stack: ['PHP', 'Laravel', 'MySQL', 'Razorpay API'],
    blurb:
      'Independently built a full-featured e-commerce platform from scratch — product listings, cart, checkout and order tracking — with Razorpay payments, automated status updates and multi-role email notifications.',
    accent: 'primary',
    art: 'orbit',
  },
  {
    id: 'ai-caller',
    title: 'AI Caller Platform',
    category: 'Web · AI · Multi-Role',
    stack: ['React', 'Svelte', 'Python', 'REST APIs'],
    blurb:
      'Responsive UI built end-to-end for a virtual phone number platform with OTP-based authentication and role-based access for Admin, Super Admin and User roles.',
    accent: 'accent',
    art: 'wave',
  },
  {
    id: 'salon-agent',
    title: 'AI Chatbot & Salon Appointment Agent',
    category: 'AI · Agentic Workflow',
    stack: ['React', 'Python', 'WebSockets', 'LLMs'],
    blurb:
      'Real-time chatbot with an agentic AI workflow for authentication, service checks and appointment booking — including double-booking prevention and alternate slot suggestions.',
    accent: 'primary',
    art: 'chat',
  },
  {
    id: 'attendance',
    title: 'AI-Based Attendance Tracking System',
    category: 'AI · Computer Vision',
    stack: ['React', 'Python', 'YOLOv12', 'MySQL'],
    blurb:
      'Real-time attendance system built end-to-end using YOLOv12 and ByteTrack for employee detection, with rule-based login/break/logout logic and defaulter analysis.',
    accent: 'accent',
    art: 'scan',
  },
  {
    id: 'workaroo',
    title: 'Workaroo — Job Search & Recruitment Platform',
    category: 'Web · Platform',
    stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    blurb:
      'Independently built responsive dashboards and job posting workflows with Node.js/Express APIs, PostgreSQL data management and role-based access control.',
    accent: 'primary',
    art: 'grid',
  },
  {
    id: 'truck',
    title: 'Truck Logistics — Concrete Mixing & Delivery Automation',
    category: 'Web · Logistics',
    stack: ['React', 'Node.js', 'MySQL'],
    blurb:
      'End-to-end logistics automation for a Dubai-based cement company — datasets migrated to MySQL and a React frontend for order and fleet tracking.',
    accent: 'accent',
    art: 'route',
  },
  {
    id: 'ebook',
    title: 'E-Book DOCX to XML Conversion Tool',
    category: 'AI · Document Engineering',
    stack: ['Python', 'Streamlit', 'Google Vision API'],
    blurb:
      'Converts DOCX files into JATS-compliant XML, using Google Vision API to extract mathematical equations from images into XML.',
    accent: 'primary',
    art: 'doc',
  },
  {
    id: 'onboarding',
    title: 'Teacher & Partner Onboarding Platform',
    category: 'Enterprise · .NET',
    stack: ['.NET (C#)', 'AngularJS'],
    blurb:
      'Independently developed onboarding and profile management workflows for teachers, staff and partners using .NET enterprise practices.',
    accent: 'accent',
    art: 'flow',
  },
  {
    id: 'jiffy',
    title: 'Jiffy — Cultural Exchange Platform & Interactive Flipbook',
    category: 'Web · Motion',
    stack: ['React', 'CSS3', 'Animation Libraries'],
    blurb:
      'Digital flipbook created from the ground up with smooth page-flip animations showcasing company policies, achievements and goals.',
    accent: 'primary',
    art: 'flip',
  },
  {
    id: 'personal',
    title: 'Employee Management System & CGPA Calculator',
    category: 'Personal · Full Stack',
    stack: ['Laravel', 'React', 'PHP', 'MySQL', 'JavaScript'],
    blurb:
      'Personal projects built end-to-end: full-stack employee management system with attendance tracking and role-based access, plus a CGPA calculator with dynamic inputs and real-time results.',
    accent: 'accent',
    art: 'list',
  },
]

// -------------------------------------------------------------------- Skills
export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'layout',
    skills: [
      { name: 'JavaScript', level: 85 },
      { name: 'React JS', level: 88 },
      { name: 'Angular JS', level: 78 },
      { name: 'Micro Frontend Architecture', level: 75 },
      { name: 'Tailwind CSS', level: 86 },
      { name: 'Bootstrap', level: 84 },
      { name: 'HTML', level: 92 },
      { name: 'CSS', level: 90 },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Python', level: 86 },
      { name: '.NET (C#)', level: 78 },
      { name: 'Node.js', level: 82 },
      { name: 'PHP', level: 84 },
      { name: 'Laravel', level: 80 },
      { name: 'Core Java', level: 70 },
      { name: 'Microservices Architecture', level: 76 },
    ],
  },
  {
    title: 'Mobile',
    icon: 'smartphone',
    skills: [
      { name: 'Android (Kotlin)', level: 76 },
      { name: 'Flutter (Dart)', level: 74 },
      { name: 'Retrofit', level: 80 },
    ],
  },
  {
    title: 'Databases & Tools',
    icon: 'database',
    skills: [
      { name: 'MySQL', level: 88 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Git', level: 85 },
      { name: 'Docker', level: 78 },
      { name: 'Postman', level: 84 },
      { name: 'VS Code', level: 90 },
    ],
  },
  {
    title: 'Architecture & Practices',
    icon: 'compass',
    skills: [
      { name: 'MVC Architecture', level: 82 },
      { name: 'OOP', level: 85 },
      { name: 'ORM', level: 80 },
      { name: 'Responsive Design', level: 90 },
      { name: 'CI/CD', level: 76 },
      { name: 'Service-Based Architecture', level: 78 },
    ],
  },
]

// -------------------------------------------------------- AI-assisted toolkit
export const aiToolkit = {
  heading: 'AI-Assisted Development & Agentic Tools',
  intro:
    'Experienced in AI-assisted software development — AI coding agents woven into a structured, verified workflow.',
  agents: ['Claude Code', 'Cursor', 'Codex', 'Windsurf', 'Antigravity'],
  rows: [
    { label: 'Primary Use', value: 'Code generation, existing-code enhancement, structured prompt-driven development' },
    { label: 'Agent & Protocol Integration', value: 'Agent Workflows' },
    { label: 'Workflow Practices', value: 'Prompt Engineering, GenAI-Assisted SDLC, Manual Code Verification & Review' },
  ],
  terminalLines: [
    { prompt: true, text: 'agent run --verify' },
    { text: '[claude-code]   scaffolding feature module .............. done' },
    { text: '[cursor]        refactoring existing components .......... done' },
    { text: '[codex]         generating unit-tested helpers ........... done' },
    { text: '[windsurf]      enhancing legacy service layer ........... done' },
    { text: '[antigravity]   structured prompt-driven iteration ....... done' },
    { text: '[devi]          manual code verification & review ........ passed' },
    { prompt: true, text: 'ship ▊' },
  ],
}

// --------------------------------------------------------------- Achievements
export const achievements = [
  {
    title: 'Best Performer Award',
    org: 'Arffy Technologies',
    year: '2026',
    detail: 'Recognized for outstanding contribution within the first year.',
  },
  {
    title: '10+ Projects Shipped',
    org: 'Web · Mobile · Automation',
    year: 'First year',
    detail: 'Independently delivered 10+ full-stack and AI-driven projects from scratch to deployment.',
  },
  {
    title: 'Agentic Booking Chatbot',
    org: 'AI · Real-time',
    year: '',
    detail: 'Built a real-time AI chatbot with agentic workflow logic, including double-booking prevention and alternate slot suggestion.',
  },
  {
    title: 'YOLOv12 Attendance System',
    org: 'Computer Vision',
    year: '',
    detail: 'Designed a YOLOv12-based attendance system with automated defaulter analysis for real-time employee tracking.',
  },
]

// ------------------------------------------------------------------ Education
export const education = [
  {
    degree: 'Master of Computer Science',
    school: 'Kamarajar Govt. Arts College, Surandai',
    period: '2023 — 2025',
    score: '87%',
    progress: 87,
  },
  {
    degree: 'Bachelor of Computer Science',
    school: 'USP Arts & Science College for Women, Kodikurichi',
    period: '2020 — 2023',
    score: '86%',
    progress: 86,
  },
]

// ------------------------------------------------------------------ Marquee
export const marqueeSkills = [
  'React', 'Angular', 'Python', '.NET', 'Node.js', 'Kotlin', 'Flutter',
  'MySQL', 'PostgreSQL', 'Docker', 'Laravel', 'Microservices', 'CI/CD',
  'YOLOv12', 'LLMs', 'Claude Code', 'Cursor', 'Tailwind CSS',
]

// -------------------------------------------------------------- Section nav
export const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'ai', label: 'AI Workflow' },
  { id: 'work', label: 'Work' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

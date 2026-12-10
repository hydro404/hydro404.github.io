/**
 * Portfolio content. Keep project claims tied to work you can explain or show.
 * Coaching and competition results are in achievements.ts.
 */
export const profile = {
  name: 'Luis Anthony Grado',
  shortName: 'Luis Anthony',
  role: 'Full-Stack Software Engineer',
  tagline: 'Off the clock, I build and compete with robots.',
  location: 'Philippines',
  email: 'luisanthonygrado@gmail.com',
  github: 'https://github.com/hydro404',
  linkedin: 'https://www.linkedin.com/in/luis-anthony-grado/',
  calendly: 'https://calendly.com/luisanthonygrado/30min',
  resume: '/Grado_Resume.pdf',
};

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  technologies: string[];
  image: string;
  imageMobile?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt: string;
  contribution: string[];
  liveUrl?: string;
  siteVisits?: number;
}

/** Slugs of the projects shown on the homepage, in order. */
export const featuredProjects = ['hydrobot', 'brownout-baga'];

export const projects: Project[] = [
  {
    slug: 'hydrobot',
    title: 'hydroBot',
    category: 'Product website',
    summary: 'The website for my robotics startup. It presents Striker, a RoboHockey competition robot, with a 3D model you can turn, full specifications, and a colour picker.',
    role: 'Founder and developer',
    technologies: ['Three.js', 'Vite', 'JavaScript'],
    image: '/images/projects/hydrobot.webp',
    imageWidth: 1408,
    imageHeight: 704,
    imageAlt: 'The hydroBot website: the headline Speed meets strength beside a 3D model of the Striker RoboHockey robot',
    contribution: [
      'Designed Striker, the RoboHockey robot the site presents: a 3D-printed chassis, 980 rpm rear-wheel drive, and weighted arms that work either way up.',
      'Built the website with Three.js and Vite, including an interactive 3D model of the robot, a colour picker for its arms and tyres, and the full specifications.',
      'Set up ordering through Facebook inquiries; every robot is printed, assembled, and tested before delivery.',
    ],
    liveUrl: 'https://hydrobot.shop',
  },
  {
    slug: 'brownout-baga',
    title: 'BrownoutBaga',
    category: 'Web application',
    summary: 'A tracker of scheduled brownouts across Albay. It turns the electric cooperative’s Facebook posts into a searchable calendar, down to the barangay.',
    role: 'Developer',
    technologies: ['Laravel', 'Vue', 'n8n'],
    image: '/images/projects/brownout-baga.webp',
    imageWidth: 1408,
    imageHeight: 704,
    imageAlt: 'BrownoutBaga calendar showing scheduled brownouts in Albay for the month, with search by barangay or municipality',
    contribution: [
      'Built the tracker with Laravel and Vue.',
      'Automated the flow from the cooperative’s Facebook announcements to calendar entries with n8n.',
    ],
    liveUrl: 'https://brownoutbaga.online',
    siteVisits: 954,
  },
  {
    slug: 'hydro-pin',
    title: 'Hydro-PIN',
    category: 'Web application',
    summary: 'A flood map for Camalig, Albay. Drop a pin, choose the rainfall and how long it lasts, and it estimates how deep the water gets. 1st place at the Regional Science and Technology Fair.',
    role: 'Developer',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: '/images/projects/hydro-pin.webp',
    imageWidth: 1408,
    imageHeight: 704,
    imageAlt: 'The Hydro-PIN explorer: a pin on a map of Camalig beside a predicted water level of at least 0.42 metres after 24 hours of torrential rain',
    contribution: [
      'Built the app for Hydro-PIN, a student research project I advised. It won 1st place at the Division Science and Technology Fair, then 1st place at the Regional Science and Technology Fair.',
      'Put the research model’s estimates for 40 rainfall scenarios on an interactive MapLibre map, with the water level drawn against a person’s height and a timeline of how it rises.',
      'Made it work without a signal, as an installable web app and an Android app, by running the same model and SQLite database on the phone.',
    ],
    liveUrl: 'https://hydro-pin.vercel.app/',
  },
  {
    slug: 'techprep',
    title: 'TechPrep',
    category: 'Android app',
    summary: 'An offline Android reviewer for the TESDA Computer Systems Servicing NC II assessment, with lessons, quizzes, simulated shop missions, and a timed mock exam. It needs no internet and no sign-in.',
    role: 'Developer',
    technologies: ['React Native', 'Expo', 'TypeScript'],
    image: '/images/projects/techprep.webp',
    imageWidth: 1408,
    imageHeight: 704,
    imageAlt: 'The TechPrep download page: the headline Master TESDA CSS NC II anywhere, completely offline, beside the app’s home screen on a phone',
    contribution: [
      'Built the app with React Native and Expo: five lessons broken into 45 short interactive steps, 100 quiz questions, and a 40-item timed mock exam that resumes where it stopped.',
      'Designed ten hands-on shop missions, from assembling a PC to crimping network cables, where an unsafe action stops the run and explains the hazard.',
      'Kept everything on the phone: lessons, audio, and fonts ship inside the APK, progress is saved in SQLite, and the release build has no internet permission.',
    ],
    liveUrl: 'https://techprep-css.vercel.app/',
  },
  {
    slug: 'pixword-adventure',
    title: 'PixWord Adventure',
    category: 'Android game',
    summary: 'A vocabulary game for Grade 12 students. Players swipe letters to fill crosswords, then learn each academic word’s meaning and answer questions about it across five worlds.',
    role: 'Developer',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Next.js'],
    image: '/images/projects/pixword.webp',
    imageWidth: 1408,
    imageHeight: 704,
    imageAlt: 'The PixWord Adventure download page: the headline Every word opens a new world, beside three phones showing a crossword, a word meaning, and a quiz question',
    contribution: [
      'Built the game with React Native and Expo for Grade 12 General Academic Strand students at Camalig National High School: 50 academic words and 120 meaning questions across five worlds of five levels each.',
      'Wrote the crossword and letter-wheel engine, with bonus words, hints, and a journal of the words each student has found.',
      'Made it work offline without a timer, saved progress on the device, let students export their results for their teacher, and built the download site with Next.js.',
    ],
    liveUrl: 'https://pixword-adventure.vercel.app/',
  },
  {
    slug: 'smart-r',
    title: 'SMART-R',
    category: 'Web application',
    summary: 'The web application for SMART-R, a research project that finds the shortest safe routes for relief vehicles in flood-prone Camalig, Albay. It maps the routes found by the team’s Python model, with and without flooding.',
    role: 'Web developer',
    technologies: ['Node.js', 'Bootstrap', 'JavaScript'],
    image: '/images/projects/smart-r.webp',
    imageWidth: 1408,
    imageHeight: 704,
    imageAlt: 'The SMART-R route map: a relief trip drawn in green through the Camalig town centre, beside a list of route segments with distance and goods delivered',
    contribution: [
      'Built the web application for SMART-R, a student research project I coached. It won 1st place and Best Presenter at the Division Science and Technology Fair, then 2nd place at the regional fair.',
      'Presented the routes from the team’s Python model, which combines Dijkstra’s algorithm and vehicle-routing optimization with flood-hazard maps: each relief trip by zone on a Leaflet map, with every segment’s distance, travel time, and goods delivered against each barangay’s demand.',
      'Added a flood view with a Project NOAH flood-risk heatmap, the team’s QGIS maps of Camalig and Albay, and a PDF of the results for offline use, served with Node.js and Express.',
    ],
  },
  {
    slug: 'bu-csm',
    title: 'BU Clientele Satisfaction Measurement',
    category: 'Web application',
    summary: 'A feedback system developed with the Bicol University ICT Office during my internship.',
    role: 'Frontend developer',
    technologies: ['Laravel', 'PHP', 'HTML', 'CSS'],
    image: '/images/projects/bu-csm-portfolio.webp',
    imageMobile: '/images/projects/bu-csm-portfolio-mobile.webp',
    imageWidth: 1774,
    imageHeight: 887,
    imageAlt: 'Desktop and mobile views of the Bicol University Clientele Satisfaction Measurement survey, presented in browser and phone frames',
    contribution: [
      'Worked on the frontend of the satisfaction measurement system using Laravel.',
      'Contributed as part of the development team at the Bicol University ICT Office.',
    ],
    liveUrl: 'https://survey.bicol-u.edu.ph',
  },
  {
    slug: 'pasubli',
    title: 'PASUBLI',
    category: 'Web application',
    summary: 'A team capstone project connecting a JavaScript frontend with a Node.js backend.',
    role: 'Lead developer',
    technologies: ['JavaScript', 'Node.js'],
    image: '/images/projects/pasubli-capstone.png',
    imageAlt: 'PASUBLI capstone project interface',
    contribution: [
      'Led the project development team and built the frontend.',
      'Wrote JavaScript to integrate the frontend with the Node.js backend.',
    ],
  },
  {
    slug: 'java-pos',
    title: 'POS & Inventory System',
    category: 'Desktop application',
    summary: 'A point-of-sale and inventory application built for a client with Java and MySQL.',
    role: 'Developer',
    technologies: ['Java', 'MySQL'],
    image: '/images/projects/java-pos.png',
    imageAlt: 'Java point-of-sale and inventory application interface',
    contribution: [
      'Developed a client application for point-of-sale and inventory work.',
      'Used Java for the application and MySQL for its database.',
    ],
  },
  {
    slug: 'nadira',
    title: 'Nadira',
    category: 'Website',
    summary: 'An Adobe XD design translated into a single-page website for a freelance client.',
    role: 'Frontend developer',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    image: '/images/projects/nadira-upwork.png',
    imageAlt: 'Nadira website developed from an Adobe XD design',
    contribution: [
      'Converted the supplied Adobe XD design into a working single-page website.',
      'Implemented the interface using HTML, CSS, Bootstrap, and JavaScript.',
    ],
  },
  {
    slug: 'bu-e-receipt',
    title: 'BU E-Receipt System',
    category: 'Web application',
    summary: 'An e-receipt system, developed by Quarta, that helps Bicol University college student organizations keep track of students’ payments.',
    role: 'Frontend developer',
    technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    image: '/images/projects/ereceipt-quarta.png',
    imageAlt: 'Bicol University electronic receipt system interface',
    contribution: [
      'Designed and developed the frontend of the web application.',
      'Built the interface using HTML, CSS, Bootstrap, and JavaScript.',
    ],
  },
  {
    slug: 'curio-4502',
    title: 'Curio-4502',
    category: 'E-commerce',
    summary: 'An e-commerce website developed for a client using Node.js and Bootstrap.',
    role: 'Developer',
    technologies: ['Node.js', 'Bootstrap', 'JavaScript'],
    image: '/images/projects/curio-comms.png',
    imageAlt: 'Curio-4502 e-commerce website interface',
    contribution: [
      'Developed the e-commerce website for a client.',
      'Used Node.js and Bootstrap to build the web experience.',
    ],
  },
];

export interface ExperienceRole {
  title: string;
  /** Employment type, such as part-time. Shown beside the title. */
  type?: string;
  period: string;
}

export interface ExperienceLink {
  label: string;
  href: string;
  /** Slug of a project. The link then opens that project's dialog on the Projects page. */
  project?: string;
}

export interface Experience {
  organization: string;
  location?: string;
  /** The employer's base, distinct from where the role was performed. */
  headquarters?: string;
  /** The whole time at the organization. */
  period: string;
  /** First and last month as YYYY-MM; leave `end` out while current. */
  start?: string;
  end?: string;
  current?: boolean;
  /** Newest first. More than one role shows the progression inside the organization. */
  roles: ExperienceRole[];
  highlights: string[];
  technologies?: string[];
  link?: ExperienceLink;
}

/** Software roles, ordered by start date with the newest first. These lead the Experience page and the homepage summary. */
export const engineeringExperience: Experience[] = [
  {
    organization: 'XS Enterprises LLC',
    location: 'Remote',
    headquarters: 'Irvine, California',
    period: 'Oct 2024–Present',
    start: '2024-10',
    current: true,
    roles: [
      { title: 'Full Stack Software Engineer', type: 'part-time', period: 'Jul 2025–Present' },
      { title: 'Associate Software Engineer', type: 'full-time', period: 'Oct 2024–Jun 2025' },
    ],
    highlights: [
      'Build SaaS applications across the stack with Laravel, JavaScript, and Bootstrap, from the database and back-end logic through to the interface.',
      'Reworked page designs to make the web platforms clearer and easier to use.',
      'Work remotely alongside other developers. Moved from Associate to Full Stack Software Engineer in July 2025.',
    ],
    technologies: ['Laravel', 'PHP', 'Bootstrap'],
  },
  {
    organization: 'Bicol University ICT Office',
    location: 'Legazpi, Albay',
    period: 'Feb–May 2024',
    start: '2024-02',
    end: '2024-05',
    roles: [{ title: 'Frontend Developer Intern', type: 'internship', period: 'Feb–May 2024' }],
    highlights: [
      'Front-end developer for the Clientele Satisfaction Measurement system, which the university uses to assess and improve its services.',
      'The system is live at survey.bicol-u.edu.ph.',
    ],
    technologies: ['Laravel', 'PHP', 'Bootstrap'],
    link: { label: 'See the BU CSM project', href: '/projects/#bu-csm', project: 'bu-csm' },
  },
  {
    organization: 'SC DigitalDynamo S.R.L',
    location: 'Remote',
    period: 'Dec 2023–Feb 2025',
    start: '2023-12',
    end: '2025-02',
    roles: [
      { title: 'Software Developer / Virtual Assistant', type: 'part-time', period: 'Oct 2024–Feb 2025' },
      { title: 'Software Developer / Virtual Assistant', type: 'full-time', period: 'Dec 2023–Sep 2024' },
    ],
    highlights: [
      'Built custom software tools that automated the employer’s daily operational tasks.',
      'Managed the automation of the company’s social media accounts.',
      'Handled schedules, data entry, and customer communications.',
    ],
  },
  {
    organization: 'Quarta',
    period: 'May 2023–Jul 2024',
    start: '2023-05',
    end: '2024-07',
    roles: [{ title: 'Frontend Web Developer', type: 'part-time', period: 'May 2023–Jul 2024' }],
    highlights: [
      'Built web interfaces for a banking fintech startup based at Bicol University.',
      'Designed and developed the front end of the BU E-Receipt System, which helps Bicol University college student organizations keep track of students’ payments.',
    ],
    technologies: ['Bootstrap'],
    link: { label: 'See the BU E-Receipt System', href: '/projects/#bu-e-receipt', project: 'bu-e-receipt' },
  },
  {
    organization: 'Upwork',
    location: 'Remote',
    period: 'Feb–Mar 2022',
    start: '2022-02',
    end: '2022-03',
    roles: [{ title: 'Freelance Frontend Developer', type: 'freelance', period: 'Feb–Mar 2022' }],
    highlights: ['Turned a client’s Adobe XD design into a working single-page website.'],
    technologies: ['Bootstrap'],
    link: { label: 'See the Nadira website', href: '/projects/#nadira', project: 'nadira' },
  },
];

/** My own ventures. Shown after the software roles. */
export const startupExperience: Experience[] = [
  {
    organization: 'hydroBot',
    period: 'Nov 2026–Present',
    start: '2026-11',
    current: true,
    roles: [{ title: 'Founder', type: 'self-employed', period: 'Nov 2026–Present' }],
    highlights: [
      'My early-stage robotics startup: I design, build, and sell competition robots, mainly for RoboHockey, to schools, students, and fellow competitors.',
      'Our first robot, Striker, has a 3D-printed chassis, 980 rpm rear-wheel drive, and weighted arms, and keeps playing when flipped over. Every robot is printed, assembled, and tested before delivery.',
      'Design custom parts in Onshape, Autodesk Fusion, and Tinkercad, and built the website, hydrobot.shop.',
    ],
    technologies: ['Onshape', 'Autodesk Fusion', 'Tinkercad', 'Three.js'],
    link: { label: 'See the hydroBot project', href: '/projects/#hydrobot', project: 'hydrobot' },
  },
];

/** Teaching and support roles, ordered by start date with the newest first. Shown after the software roles. */
export const otherExperience: Experience[] = [
  {
    organization: 'Camalig National High School, DepEd',
    location: 'Camalig, Albay',
    period: 'Jul 2025–Present',
    start: '2025-07',
    current: true,
    roles: [{ title: 'Special Science Teacher I', type: 'full-time', period: 'Jul 2025–Present' }],
    highlights: [
      'Teach senior high school and coach the school’s research and robotics teams, including a champion team at the Robo Z Philippine Robotics Innovation Cup.',
      'Serving my return of service as a DOST JLSS scholar.',
    ],
    link: { label: 'See the coaching results', href: '/achievements/' },
  },
  {
    organization: 'Wyndale Hotel',
    location: 'Camalig, Albay',
    period: 'May 2023–May 2024',
    start: '2023-05',
    end: '2024-05',
    roles: [{ title: 'IT Support Technician', type: 'part-time', period: 'May 2023–May 2024' }],
    highlights: [
      'Kept the hotel’s systems and network running: LAN and WAN, VoIP phones, IP cameras, and Wi-Fi access points.',
      'Resolved faults quickly to limit downtime.',
    ],
  },
];

export const education = {
  degree: 'BS Information Technology',
  honors: 'Cum Laude',
  school: 'Bicol University',
  period: '2020–2024',
  note: 'DOST JLSS Scholar',
};

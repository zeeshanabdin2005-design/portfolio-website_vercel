import type { PortfolioData } from '../types/portfolio';

/**
 * Central editable portfolio configuration.
 * Update placeholders, URLs, dates, or entries here without modifying components.
 */
export const portfolioData: PortfolioData = {
  personal: {
    name: 'Zeeshan Abdin',
    monogram: 'ZA.',
    profession: 'Software Developer | AI/ML Enthusiast',
    education:
      'B.Tech in Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
    college: 'Lakshmi Narain College of Technology, Bhopal',
    university: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Madhya Pradesh',
    location: 'Bhopal, Madhya Pradesh, India',
    primaryLanguage: 'Java',
    objective:
      'To build intelligent, scalable, and impactful software solutions by combining strong programming fundamentals, problem-solving skills, and emerging AI technologies.',
    interests: [
      'Data Structures and Algorithms',
      'Artificial Intelligence',
      'Machine Learning',
      'Full-Stack Development',
      'Backend Engineering',
      'Software Development',
    ],
    socials: {
      github: 'https://github.com/zeeshanabdin2005-design',
      linkedin: 'https://www.linkedin.com/in/zeeshan-abdin-893649373',
      email: 'zeeshanabdin2005@gmail.com',
      leetcode: 'https://leetcode.com/u/zeeshan1312/',
      geeksforgeeks: 'https://www.geeksforgeeks.org/profile/zeeshanabau7w',
      hackerrank: 'https://www.hackerrank.com/profile/zeeshanabdin2005',
    },
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    greeting: "HELLO, I'M ZEESHAN ABDIN",
    headlineLines: ['Building Intelligent', 'Solutions Through Code.'],
    altTagline: 'Engineer by Logic. Developer by Passion.',
    description:
      "I'm a Computer Science and Engineering student specializing in AI & ML, passionate about building intelligent applications, solving complex problems, and developing meaningful digital experiences.",
    roles: [
      'Software Developer',
      'AI/ML Enthusiast',
      'Java Programmer',
      'Problem Solver',
    ],
    availability: {
      active: true,
      label: 'Open to Software Engineering & AI/ML Internships',
    },
    // Replace public/Zeeshan_Abdin_Resume.pdf with your final exported resume PDF
    resumeUrl: '/Zeeshan_Abdin_Resume.pdf',
  },

  about: {
    heading: 'Beyond the Code.',
    paragraphs: [
      "I'm Zeeshan Abdin, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning.",
      'I enjoy exploring how technology can solve real-world problems. My interests include software engineering, AI-powered applications, backend development, and problem-solving.',
      'I believe in learning by building, experimenting with ideas, and continuously improving my engineering fundamentals.',
      "Currently, I'm strengthening my Java, Data Structures and Algorithms, and software development skills while building practical projects.",
    ],
    bentoCards: [
      {
        id: 'education',
        label: 'Education',
        value: 'B.Tech CSE (AI & ML)',
        detail: 'LNCT Bhopal · RGPV University',
        icon: 'graduation',
      },
      {
        id: 'language',
        label: 'Primary Language',
        value: 'Java',
        detail: 'Core OOP, DSA & Backend Foundations',
        icon: 'code',
      },
      {
        id: 'specialization',
        label: 'Specialization',
        value: 'Artificial Intelligence & ML',
        detail: 'CNNs, Applied ML & LLM Workflows',
        icon: 'brain',
      },
      {
        id: 'focus',
        label: 'Current Focus',
        value: 'DSA & Full-Stack Systems',
        detail: 'Algorithmic problem solving & scalable APIs',
        icon: 'target',
      },
      {
        id: 'interests',
        label: 'Development Interests',
        value: 'Full-Stack · Backend · AI',
        detail: 'React, TypeScript, Flask, Express & Cloud DBs',
        icon: 'layers',
      },
    ],
    timelineSteps: [
      'Learning programming fundamentals.',
      'Exploring AI and machine learning.',
      'Building full-stack projects.',
      'Improving problem-solving and DSA.',
      'Preparing for software engineering opportunities.',
    ],
  },

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for algorithms & application logic',
      skills: [
        { name: 'Java', iconKey: 'java' },
        { name: 'Python', iconKey: 'python' },
        { name: 'JavaScript', iconKey: 'javascript' },
      ],
    },
    {
      id: 'cs-core',
      title: 'Core Computer Science',
      subtitle: 'Theoretical & systems engineering pillars',
      skills: [
        { name: 'Data Structures & Algorithms', iconKey: 'dsa' },
        { name: 'Object-Oriented Programming', iconKey: 'oop' },
        { name: 'DBMS', iconKey: 'dbms' },
        { name: 'Operating Systems', iconKey: 'os' },
        { name: 'Computer Networks', iconKey: 'network' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'Responsive, accessible web interfaces',
      skills: [
        { name: 'HTML', iconKey: 'html' },
        { name: 'CSS', iconKey: 'css' },
        { name: 'JavaScript', iconKey: 'javascript' },
        { name: 'React', iconKey: 'react' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'Server-side architecture & API design',
      skills: [
        { name: 'Python', iconKey: 'python' },
        { name: 'Flask', iconKey: 'flask' },
        { name: 'REST APIs', iconKey: 'api' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      subtitle: 'Relational & document persistence',
      skills: [
        { name: 'MySQL', iconKey: 'mysql' },
        { name: 'MongoDB', iconKey: 'mongodb' },
        { name: 'Firebase', iconKey: 'firebase' },
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      subtitle: 'Workflow, version control & experimentation',
      skills: [
        { name: 'Git', iconKey: 'git' },
        { name: 'GitHub', iconKey: 'github' },
        { name: 'VS Code', iconKey: 'vscode' },
        { name: 'Google Colab', iconKey: 'colab' },
      ],
    },
  ],

  projects: [
    {
      id: 'crop-disease-detection',
      number: '01',
      title: 'AI-Based Crop Disease Detection System',
      category: 'Artificial Intelligence / Machine Learning',
      shortDescription:
        'An intelligent crop disease detection platform that uses convolutional neural networks to identify plant diseases from uploaded leaf images and provide relevant treatment recommendations.',
      fullDescription:
        'An intelligent crop disease detection platform built around convolutional neural networks (CNNs) to classify plant leaf diseases from uploaded imagery, present confidence levels and treatment guidance, and maintain user-specific detection history behind role-aware authentication.',
      previewImage: '/projects/crop-disease.jpg',
      previewAlt:
        'Dark-mode UI visual for AI-Based Crop Disease Detection System showing leaf segmentation and classification breakdown',
      features: [
        'Image upload',
        'Image preprocessing',
        'CNN-based disease classification',
        'Disease identification',
        'Confidence score',
        'Treatment recommendations',
        'Crop information',
        'User authentication',
        'Admin dashboard',
        'Detection history',
      ],
      supportedCrops: [
        'Tomato',
        'Potato',
        'Rice',
        'Wheat',
        'Corn',
        'Apple',
        'Grape',
        'Pepper',
      ],
      techStack: [
        'Python',
        'TensorFlow',
        'Keras',
        'OpenCV',
        'Flask',
        'React',
        'MongoDB',
        'MySQL',
        'Gemini API',
      ],
      githubUrl: 'https://github.com/zeeshanabdin2005-design',
      // Add liveDemoUrl when deployed
    },
    {
      id: 'mplads-drishti',
      number: '02',
      title: 'MPLADS-DRISHTI',
      category: 'AI-Powered Intelligence / Full-Stack Development',
      shortDescription:
        'A project monitoring and investigation intelligence platform designed to help identify anomalies, assess project risks, and support evidence-based investigation workflows.',
      fullDescription:
        'MPLADS-DRISHTI is a centralized monitoring and investigation intelligence platform combining financial records, documents, imagery, and risk signals into an Investigation Command Center powered by explainable anomaly detection and server-side Gemini integration.',
      previewImage: '/projects/mplads-drishti.jpg',
      previewAlt:
        'Dark-mode UI visual for MPLADS-DRISHTI command center showing anomaly signals and inspection timeline',
      features: [
        'Project monitoring dashboard',
        'Explainable anomaly detection',
        'Risk intelligence engine',
        'Evidence intelligence',
        'Document processing',
        'Image processing',
        'Investigation Command Center',
        'AI-generated investigation summaries',
        'Server-side Gemini integration',
        'Authentication and access control',
      ],
      techStack: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Firebase',
        'Firestore',
        'Express.js',
        'Node.js',
        'Gemini API',
      ],
      githubUrl: 'https://github.com/zeeshanabdin2005-design/MPLAD-dhristi',
      // Add liveDemoUrl when deployed
    },
    {
      id: 'upcoming-project-slot',
      number: '03',
      title: 'More projects coming soon.',
      category: 'Editable Project Slot',
      shortDescription:
        'Reserved slot for upcoming AI/ML, Java backend, and full-stack engineering case studies. Add a new object to the projects array in src/data/portfolio.ts to showcase it here.',
      fullDescription:
        'This editable slot is intentionally structured so new engineering projects, architecture notes, screenshots, GitHub repositories, and live demo URLs can be plugged in directly via src/data/portfolio.ts.',
      features: [
        'Modular data schema in src/data/portfolio.ts',
        'Automatic modal detail view support',
        'Optional live demo & repository actions',
      ],
      techStack: ['Editable', 'Java / AI / Full-Stack'],
      isPlaceholder: true,
    },
  ],

  dsa: {
    heading: 'Thinking in Algorithms.',
    primaryLanguage: 'Java',
    coreFocus: 'Problem Solving & Algorithmic Thinking',
    topics: [
      'Arrays',
      'Strings',
      'Linked Lists',
      'Stacks',
      'Queues',
      'Trees',
      'Graphs',
      'Sorting',
      'Searching',
      'Recursion',
      'Dynamic Programming',
      'Two Pointers',
    ],
    profiles: [
      {
        id: 'leetcode',
        platform: 'LeetCode',
        handle: '@zeeshan1312',
        url: 'https://leetcode.com/u/zeeshan1312/',
        note: 'Java-focused problem solving across core DSA patterns',
      },
      {
        id: 'geeksforgeeks',
        platform: 'GeeksforGeeks',
        handle: '@zeeshanabau7w',
        url: 'https://www.geeksforgeeks.org/profile/zeeshanabau7w',
        note: 'Data structures, algorithms & foundational CS practice',
      },
      {
        id: 'hackerrank',
        platform: 'HackerRank',
        handle: '@zeeshanabdin2005',
        url: 'https://www.hackerrank.com/profile/zeeshanabdin2005',
        note: 'Language proficiency & algorithmic problem challenges',
      },
    ],
  },

  journey: [
    {
      id: 'lnct-education',
      type: 'education',
      title: 'B.Tech in Computer Science and Engineering (AI & ML)',
      organization: 'Lakshmi Narain College of Technology, Bhopal',
      subOrganization: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Madhya Pradesh',
      period: '2024 — 2028 (Editable)',
      location: 'Bhopal, India',
      highlights: [
        'Coursework (Editable): Data Structures & Algorithms, Object-Oriented Programming in Java, DBMS, Operating Systems, Computer Networks, Artificial Intelligence & Machine Learning.',
        'Academic Achievements (Editable): Add semester milestones, honors, or academic highlights here.',
      ],
      tags: ['CSE (AI & ML)', 'RGPV University', 'Java & DSA'],
    },
    {
      id: 'speechification-club',
      type: 'leadership',
      title: 'Leadership Member — Editable Designation',
      organization: 'Professional Speechification Club',
      period: 'Editable Dates (e.g., 2025 — Present)',
      location: 'LNCT Campus, Bhopal',
      isPlaceholder: true,
      highlights: [
        'Update your exact designation (e.g., Vice President / Coordinator) and tenure in src/data/portfolio.ts.',
        'Add key initiatives, technical sessions, workshops, or community events organized.',
      ],
      tags: ['Leadership', 'Communication', 'Community'],
    },
    {
      id: 'experience-placeholder',
      type: 'experience',
      title: 'Software / AI-ML Internship — Editable Placeholder',
      organization: 'Company / Organization Name (Editable)',
      period: 'Start Date — End Date (Editable)',
      location: 'Location / Remote (Editable)',
      isPlaceholder: true,
      highlights: [
        'Add verified internship role, project scope, and engineering contributions once ready.',
        'Keep bullet points focused on real systems built, APIs designed, or ML pipelines developed.',
      ],
      tags: ['Editable Entry', 'Internship / Experience'],
    },
  ],

  certifications: [
    {
      id: 'infosys-python',
      title: 'Programming Fundamentals using Python – Parts 1 & 2',
      issuer: 'Infosys',
      category: 'Certification',
      date: 'Sep 2026',
    },
    {
      id: 'nasscom-prompt',
      title: 'Certificate Program in Prompt Engineering and ChatGPT',
      issuer: 'nasscom',
      category: 'Certification',
      date: '2026',
      credentialId: 'FSP/2026/9/10402012',
    },
    {
      id: 'acmegrade-ai',
      title: 'Artificial Intelligence Training',
      issuer: 'Acmegrade',
      category: 'Certification',
      date: 'Aug 2025',
      credentialId: 'AGC25080159',
    },
    {
      id: 'simplilearn-google-ai',
      title: 'Introduction to Google AI Studio',
      issuer: 'Simplilearn',
      category: 'Certification',
      date: '2026',
      credentialId: '8791444',
    },
    {
      id: 'wscube-genai-sec',
      title: 'Masterclass on "How To Become A Top Ethical Hacker In GenAI Era"',
      issuer: 'WsCube Tech',
      category: 'Workshop',
      date: 'Jan 2026',
      credentialId: 'WS/2026/M/38711',
    },
    {
      id: 'techunique-cyber',
      title: 'Cyber Security Workshop',
      issuer: 'TheTechUnique Academy',
      category: 'Workshop',
      date: 'Jan 2026',
    },
    {
      id: 'be10x-ai',
      title: 'AI Tools and ChatGPT Workshop',
      issuer: 'Be10x',
      category: 'Workshop',
      date: 'Jan 2026',
    },
    {
      id: 'simplilearn-html',
      title: 'Introduction to HTML',
      issuer: 'Simplilearn',
      category: 'Certification',
      date: 'Jan 2026',
      credentialId: '9728793',
    },
    {
      id: 'moe-nspc',
      title: 'National Student Paryavaran Competition',
      issuer: 'Ministry of Education, Government of India',
      category: 'Competition',
      date: 'Aug 2026',
      credentialId: 'NSPC-2026-8ff5633e',
    },
  ],

  contact: {
    headingLines: ['Have an Interesting Idea?', "Let's Build Something."],
    description:
      "I'm always interested in connecting with developers, exploring opportunities, collaborating on interesting projects, and discussing technology.",
    emailJsConfigNote:
      'Configure VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env to enable direct submission, or send via your email client below.',
  },

  footer: {
    statement: 'Designed with intention. Built with curiosity.',
  },
};

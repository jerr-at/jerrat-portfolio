// Single source of truth for software projects.
//
// - `featured: true` projects render as large cards, in the order listed here.
// - `categories` drives the filter chips (must match `projectFilters` below).
// - `github` / `demo` are `null` unless a real, verified URL exists. The UI
//   renders no button for a null link — never add a guessed or placeholder URL.
// - `details` (overview / problem / solution / features) is optional and is
//   shown in the expandable "Details" panel on featured cards.

// "UI/UX" is handled separately: that chip jumps to the UI/UX section
// (src/data/uiux.js) so design work stays out of the software project grid.
export const projectFilters = ['All', 'AI/ML', 'Full Stack', 'Cybersecurity', 'Backend']

export const allProjects = [
  // ─────────────── Featured ───────────────
  {
    slug: 'sentinellog',
    name: 'SentinelLog',
    featured: true,
    status: 'Completed',
    categories: ['Cybersecurity', 'Full Stack', 'AI/ML'],
    tagline: 'Security log analysis & anomaly detection',
    achievement: null,
    description:
      'An intelligent security log analysis and anomaly detection platform that parses raw logs, scores risk, and prioritizes incidents on a security dashboard.',
    tech: ['React', 'FastAPI', 'Python', 'SQLAlchemy', 'PostgreSQL/SQLite', 'Docker'],
    github: 'https://github.com/jerr-at/sentinellog',
    demo: null,
    details: {
      overview:
        'A full-stack platform that turns raw security logs into analyzed events, risk scores, and prioritized incidents.',
      problem:
        'Security logs are high-volume and hard to triage by hand, so suspicious activity is easy to miss.',
      solution:
        'A FastAPI backend parses logs, detects anomalies and attack patterns, and scores risk, while a React dashboard surfaces what needs attention first.',
      features: [
        'Log parsing',
        'Security event analysis',
        'Anomaly detection',
        'Brute-force / credential-stuffing detection',
        'Risk scoring',
        'IP intelligence',
        'Incident prioritization',
        'Security dashboard',
        'PDF report generation',
      ],
    },
  },
  {
    slug: 'driveguard-ai',
    name: 'DriveGuard AI',
    featured: true,
    status: 'Completed',
    categories: ['AI/ML', 'Full Stack'],
    tagline: 'Real-time vehicle risk prediction system',
    achievement: null,
    description:
      'AI-powered vehicle risk prediction system with a Spring Boot backend and Flask-based ML inference service, with the React frontend currently under development.',
    tech: ['React', 'Spring Boot', 'Flask', 'Python', 'Random Forest', 'MySQL', 'JWT', 'Docker'],
    github: 'https://github.com/jerr-at/DriveGuard-AI',
    demo: null,
    details: {
      overview:
        'A distributed system that predicts driving risk for vehicles, with the React frontend currently under development.',
      problem:
        'Risk prediction needs an ML model, but the ML layer should be able to change without disturbing the core application.',
      solution:
        'A Flask service serves a Random Forest model behind REST, and a Spring Boot API handles auth and data. The React frontend is currently under development.',
      features: [
        'Spring Boot backend',
        'Flask ML inference service',
        'Random Forest model',
        'REST APIs',
        'JWT authentication',
        'Vehicle risk prediction',
        'Dashboard / visualization',
        'Microservice architecture',
      ],
    },
  },
  {
    slug: 'cybermirror',
    name: 'CyberMirror',
    featured: true,
    status: 'Completed',
    categories: ['Cybersecurity', 'Full Stack'],
    tagline: 'Attack simulation & interactive learning platform',
    achievement: 'Gameathon 2026 Semi-Finalist',
    description:
      'A cybersecurity attack simulation and interactive learning platform with a Django/MongoDB backend that models attack scenarios and tracks learner progress across simultaneous sessions.',
    tech: ['React', 'Django', 'Django REST Framework', 'MongoDB', 'JWT'],
    github: 'https://github.com/jerr-at/CyberMirror',
    demo: null,
    details: {
      overview:
        'An interactive platform where users learn cybersecurity by working through simulated attack scenarios.',
      problem:
        'Cybersecurity concepts are easier to grasp by doing than by reading, but hands-on practice is hard to come by.',
      solution:
        'A React frontend and Django REST backend deliver interactive attack scenarios, with a MongoDB schema built to support concurrent state updates across simultaneous training sessions.',
      features: [
        'Cybersecurity attack simulations',
        'Interactive scenarios',
        'Authentication',
        'Progress / achievement tracking',
        'Leaderboards',
        'Certificates',
      ],
    },
  },
  {
    slug: 'ai-feedback-analyzer',
    name: 'AI Feedback Analyzer',
    featured: true,
    status: 'Completed',
    categories: ['AI/ML', 'Full Stack'],
    tagline: 'Debate & presentation feedback platform',
    achievement: 'Tenori Hackathon Finalist',
    description:
      'An AI-powered debate and presentation feedback platform that analyzes arguments, flags logical fallacies, and generates counterarguments and personalized feedback using the Google Gemini API.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API'],
    github: 'https://github.com/jerr-at/ai-feedback-analyzer',
    demo: null,
    details: {
      overview:
        'A web app that gives speakers structured, AI-generated feedback on debates and presentations.',
      problem:
        'Useful feedback on how well an argument holds up is hard to get quickly and consistently.',
      solution:
        'A Node/Express backend sends submissions to the Gemini API for analysis, stores each session in MongoDB, and a React frontend presents the feedback.',
      features: [
        'Debate / presentation analysis',
        'Argument quality analysis',
        'Logical fallacy detection',
        'Counterargument generation',
        'Personalized feedback',
        'MongoDB session storage',
      ],
    },
  },
  {
    slug: 'prognosai',
    name: 'PrognosAI',
    featured: true,
    status: 'Completed',
    categories: ['AI/ML'],
    tagline: 'Predictive maintenance & RUL prediction',
    achievement: null,
    description:
      'An AI-powered predictive maintenance system that estimates Remaining Useful Life (RUL) for industrial machinery from NASA CMAPSS sensor data, with an LSTM model and a Streamlit dashboard for maintenance alerts.',
    tech: ['Python', 'TensorFlow', 'LSTM', 'Streamlit', 'NASA CMAPSS'],
    github: 'https://github.com/jerr-at/PrognosAI',
    demo: null,
    details: {
      overview:
        'A modular, config-driven ML pipeline that predicts how much useful life remains in a machine.',
      problem:
        'Unplanned machine failure is costly, and raw sensor streams are hard to turn into maintenance decisions.',
      solution:
        'Sensor data from the NASA CMAPSS FD001 dataset is preprocessed into sequences and fed to an LSTM that predicts RUL. A Streamlit dashboard turns predictions into health alerts.',
      features: [
        'NASA CMAPSS FD001 dataset',
        'Sensor preprocessing',
        'Sequence generation',
        'LSTM-based RUL prediction',
        'RMSE evaluation',
        'Model persistence',
        'Streamlit dashboard',
        'Maintenance / health alerts',
      ],
    },
  },

  // ─────────────── Other projects ───────────────
  {
    slug: 'convention-hall-booking',
    name: 'Convention Hall Booking System',
    status: 'Completed',
    categories: ['Full Stack', 'AI/ML'],
    description:
      'A convention hall booking platform with LLM-integrated MCP functionality: an MCP server exposes booking, cancellation, and availability functions to an LLM agent for natural-language reservations.',
    tech: ['Python', 'MCP', 'LLM Integration'],
    github: null,
    demo: null,
  },
  {
    slug: 'nexdha-django-chatbot',
    name: 'Nexdha Django Chatbot',
    status: 'Completed',
    categories: ['Full Stack', 'AI/ML'],
    description: 'A chatbot application built with Python and Django.',
    tech: ['Python', 'Django'],
    github: null,
    demo: null,
  },
  {
    slug: 'bekind',
    name: 'beKind',
    status: 'Completed',
    categories: ['Full Stack'],
    description:
      'A UPI-based donation platform with a donation workflow, UPI integration, and a live donor wall, powered by a lightweight Django API.',
    tech: ['Python', 'Django', 'UPI'],
    github: 'https://github.com/jerr-at/my-django-api',
    demo: null,
  },
  {
    slug: 'readify',
    name: 'READIFY',
    status: 'Completed',
    categories: ['Backend', 'Full Stack'],
    description: 'An e-book management system built with Java and Spring Boot.',
    tech: ['Java', 'Spring Boot'],
    github: null,
    demo: null,
  },
  {
    slug: 'doctor-appointment-management',
    name: 'Doctor Appointment Management System',
    status: 'Completed',
    categories: ['Backend', 'Full Stack'],
    description:
      'A booking platform connecting patients with doctors: appointment scheduling, availability management, and status tracking end to end.',
    tech: ['Java', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/jerr-at/Doctor-Appointment-Management',
    demo: null,
  },
  {
    slug: 'library-management-system',
    name: 'Library Management System',
    status: 'Completed',
    categories: ['Backend'],
    categoryLabel: 'Software Development',
    description:
      'A Java system for cataloguing books, tracking members, and managing borrow/return cycles.',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'HTML/CSS', 'JavaScript'],
    github: 'https://github.com/jerr-at/library-management-system',
    demo: null,
  },
]

export const featuredProjects = allProjects.filter((p) => p.featured)
export const otherProjects = allProjects.filter((p) => !p.featured)

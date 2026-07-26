// Featured projects appear first, in this exact order, with full detail cards.
// Set `github: null` for repos that don't exist yet — the UI shows
// "Repository coming soon" instead of a dead or fake link.
// Tech stacks and descriptions are grounded in the resume's Projects section.
export const featuredProjects = [
  {
    slug: 'cybermirror',
    name: 'CyberMirror',
    status: 'Completed',
    tagline: 'Gameathon 2026 Semi-Finalist',
    description:
      'A cybersecurity attack simulation platform with a Django/MongoDB backend that models real-time attack scenarios, built on a schema that supports concurrent state updates across simultaneous training sessions.',
    tech: ['React', 'Django', 'MongoDB'],
    github: 'https://github.com/jerr-at/CyberMirror',
    demo: null,
  },
  {
    slug: 'prognosai',
    name: 'PrognosAI',
    status: 'Completed',
    tagline: 'AI-powered predictive maintenance system',
    description:
      'A modular, config-driven ML pipeline that estimates Remaining Useful Life (RUL) for industrial machinery from NASA CMAPSS sensor data — rolling-window preprocessing, an LSTM model benchmarked on RMSE, and a Streamlit dashboard that turns predictions into threshold-driven maintenance alerts.',
    tech: ['Python', 'TensorFlow', 'LSTM', 'Streamlit'],
    github: 'https://github.com/jerr-at/PrognosAI',
    demo: null,
  },
  {
    slug: 'driveguard-ai',
    name: 'DriveGuard AI',
    status: 'Completed',
    tagline: 'Real-time vehicle risk prediction system',
    description:
      'A distributed, 3-tier system for real-time vehicle risk prediction — a React frontend, a Spring Boot core API, and a Flask ML inference service, connected by independent REST contracts so the ML layer can scale and redeploy without touching the core application.',
    tech: ['React', 'Spring Boot', 'Flask'],
    github: null,
    demo: null,
  },
]

// Secondary grid — same shape, lighter cards.
export const otherProjects = [
  {
    slug: 'convention-hall-booking',
    name: 'AI-Assisted Convention Hall Booking System',
    status: 'Completed',
    description:
      'An MCP server exposing booking, cancellation, and availability functions to an LLM agent — replacing a manual multi-step form with a single natural-language interface for reserving convention halls.',
    tech: ['Python', 'MCP', 'LLM Integration'],
    github: null,
    demo: null,
  },
  {
    slug: 'library-management-system',
    name: 'Library Management System',
    status: 'Completed',
    description:
      'A full-stack system for cataloguing books, tracking members, and managing borrow/return cycles with role-based access for librarians and members.',
    tech: ['Java', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/jerr-at/library-management-system',
    demo: null,
  },
  {
    slug: 'doctor-appointment-management',
    name: 'Doctor Appointment Management System',
    status: 'Completed',
    description:
      'A booking platform connecting patients with doctors — appointment scheduling, availability management, and status tracking end to end.',
    tech: ['Java', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/jerr-at/Doctor-Appointment-Management',
    demo: null,
  },
  {
    slug: 'bekind',
    name: 'beKind',
    status: 'Completed',
    description:
      'A UPI-based donation platform that makes it simple for donors to give directly to verified causes, with a lightweight Django API powering transactions.',
    tech: ['Python', 'Django', 'REST APIs'],
    github: 'https://github.com/jerr-at/my-django-api',
    demo: null,
  },
]

export const allProjects = [...featuredProjects, ...otherProjects]

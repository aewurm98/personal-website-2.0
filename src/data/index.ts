import { SiteConfig, HeroData, AboutData, Experience, Skill, Project } from '@/types';

export const siteConfig: SiteConfig = {
  title: 'Alex Wurm | AI agents and simulation',
  description: 'Stanford GSB MBA student. I build AI agents and the simulations to test them before they make real decisions.',
  author: 'Alex Wurm',
  url: 'https://alexwurm.com',
  email: 'alexwurm@stanford.edu',
  phone: '+1 (914) 815-2447',
  location: 'Stanford, CA',
  socialLinks: [
    {
      name: 'GitHub',
      url: 'https://github.com/aewurm98',
      icon: 'github'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/alex-wurm',
      icon: 'linkedin'
    },
    {
      name: 'X',
      url: 'https://x.com/alexwurm_',
      icon: 'X'
    }
  ],
  sections: {
    hero: {
      title: 'Welcome',
      greeting: "Hi, I'm",
      buttons: {
        viewWork: 'View Projects',
        contact: 'Get In Touch'
      }
    },
    projects: {
      title: 'Projects',
      subtitle: "Things I've built, mostly AI agents lately.",
      categories: {
        all: 'All Projects',
        web: 'Web Development',
        mobile: 'Mobile Apps',
        ai: 'AI/ML',
        data: 'Data Science',
        other: 'Other'
      },
      viewAll: 'View all projects →',
      viewDetails: 'View Details →'
    },
    experience: {
      title: 'Experience & Skills',
      subtitle: "Where I've worked and done research.",
      headings: {
        workExperience: 'Work Experience',
        research: 'Research Experience',
        internships: 'Internship Experience',
        technicalSkills: 'Technical Skills'
      }
    },
    about: {
      title: 'About Me',
      subtitle: 'Get to know my background, interests and ambitions.',
      headings: {
        whoIAm: 'Who I Am',
        interests: 'Areas of Interest',
        education: 'Education',
        experience: 'Experience'
      }
    },
    contact: {
      title: 'Get In Touch',
      subtitle: "Where to find me.",
      form: {
        title: 'Send a Message',
        description: "Fill out the form below and I'll get back to you as soon as possible.",
        labels: {
          name: 'Name',
          email: 'Email',
          subject: 'Subject',
          message: 'Message'
        },
        placeholders: {
          name: 'Your name',
          email: 'your.email@example.com',
          subject: "What's this about?",
          message: 'Tell me about your project or opportunity...'
        },
        submitButton: 'Send Message'
      },
      connect: {
        title: "Let's Connect",
        description: "Always happy to talk about agents, simulation or startups. Reach out anytime!"
      },
      status: {
        title: 'Current Status',
        text: 'Building agents and simulations at Stanford',
        tags: ['AI Agents', 'Evaluation', 'Simulation', 'Research', 'Startups']
      },
      contactMethods: {
        email: 'Email',
        phone: 'Phone',
        location: 'Location'
      }
    }
  }
};

export const heroData: HeroData = {
  name: 'Alex Wurm',
  title: 'MBA Candidate @ Stanford GSB',
  subtitle: 'AI agents and simulation',
  description: 'I build AI agents and the simulations to test them before they make real decisions.',
  focus: ['AI agents', 'Agent evaluation', 'Simulation'],
  image: '/images/profile.jpg'
};

export const aboutData: AboutData = {
  description: `I studied chemical engineering at Cornell, where I learned to model and simulate plants. Since then I've worked at Bain, Voyage and Serent Capital.
  At Stanford I've been taking CS classes and building agents. I spent the summer at AWS on skills for coding agents, and this fall I researched agents in production with Prof. Kostas Bimpikis.
  The question I keep coming back to: when can you trust a simulation enough to act on it?`,
  interests: [
    'AI Agents',
    'Agent Evaluation',
    'Simulation',
    'Reinforcement Learning',
    'Natural Language Processing',
    'Operations & Supply Chains'
  ],
  education: [
    {
      degree: 'Master of Business Administration',
      institution: 'Stanford Graduate School of Business',
      year: '2027',
      institutionUrl: 'https://www.gsb.stanford.edu',
      institutionLogo: '/images/stanford-gsb-logo.png'
    },
    {
      degree: 'Bachelor of Science, Chemical & Biomolecular Engineering',
      institution: 'Cornell University',
      year: '2020',
      institutionUrl: 'https://www.cornell.edu',
      institutionLogo: '/images/cornell-logo.png'
    }
  ],
  stats: [
    { value: '5+', label: 'Years in Industry' },
    { value: '4,000+', label: 'Programming Hours' },
    { value: '25', label: 'Research Interviews on Agents' },
    { value: '830', label: 'Graded Agent Runs in CommerceBench' }
  ]
};

export const internships: Experience[] = [
  {
    id: 'i1',
    company: 'Kindeva Drug Delivery',
    companyUrl: 'https://www.kindevadd.com/',
    companyLogo: '/images/kindeva.png',
    position: 'Information Technology & Business Operations Intern',
    location: 'St. Paul, MN',
    startDate: 'July 2020',
    endDate: 'September 2020',
    current: false,
    description: [],
    technologies: []
  },
  {
    id: 'i2',
    company: 'PepsiCo',
    companyUrl: 'https://www.pepsico.com/',
    companyLogo: '/images/pepsico.png',
    position: 'Commercialization Engineering Intern',
    location: 'White Plains, NY',
    startDate: 'May 2019',
    endDate: 'August 2019',
    current: false,
    description: [],
    technologies: []
  },
  {
    id: 'i3',
    company: 'Procter & Gamble',
    companyUrl: 'https://us.pg.com/',
    companyLogo: '/images/procter_and_gamble.png',
    position: 'Manufacturing Process Engineering Intern',
    location: 'Cincinnati, OH',
    startDate: 'May 2018',
    endDate: 'August 2018',
    current: false,
    description: [],
    technologies: []
  },

  {
    id: 'i4',
    company: 'LogicPrep Education',
    companyUrl: 'https://logic-prep-cbxu.squarespace.com/',
    companyLogo: '/images/logicprep.png',
    position: 'Database Management Intern',
    location: 'Armonk, NY',
    startDate: 'April 2016',
    endDate: 'January 2018',
    current: false,
    description: [],
    technologies: []
  }
];

export const research: Experience[] = [
  {
    id: 'gsb-research',
    company: 'Stanford Graduate School of Business',
    companyUrl: 'https://www.gsb.stanford.edu',
    companyLogo: '/images/stanford-gsb-logo.png',
    position: 'Graduate Student Researcher (Advisor: Prof. Kostas Bimpikis)',
    location: 'Stanford, CA',
    startDate: 'April 2026',
    endDate: 'December 2026',
    current: false,
    description: [
      'Interviewed 25 builders, enterprise buyers & investors about what it takes to run AI agents in production',
      'Built agent systems for shopping, operations simulations & group travel',
      'Main takeaway: tools to watch agents exist, but tools to evaluate and manage them mostly don\'t'
    ],
    technologies: ['AI Agents', 'Agent Evaluation', 'Interview Research']
  },
  {
    id: 'cornell-capstone',
    company: 'Cornell University, Smith School of Chemical & Biomolecular Engineering',
    companyUrl: 'https://www.cheme.cornell.edu',
    companyLogo: '/images/cornell-logo.png',
    position: 'Team Lead, Procter & Gamble Technical Excellence Research Partnership (Advisor: Dr. Kathleen Vaeth)',
    location: 'Ithaca, NY',
    startDate: 'January 2020',
    endDate: 'May 2020',
    current: false,
    description: [
      'Designed plastic-free packaging for Native® Deodorant with P&G personal care engineering',
      'Led a team of four modeling the plant and supply chain in M-Star CFD after COVID ended in-person testing',
      'Presented a 150+ page design plan to P&G leadership'
    ],
    technologies: ['Process Simulation', 'Computational Fluid Dynamics', 'Supply Chain Design']
  }
];

export const experiences: Experience[] = [
  {
    id: 'aws',
    company: 'Amazon Web Services',
    companyUrl: 'https://aws.amazon.com',
    companyLogo: '/images/aws.png',
    position: 'Senior Product Manager - Technical, External Services (MBA Intern)',
    location: 'Seattle, WA',
    startDate: 'June 2026',
    endDate: 'September 2026',
    current: false,
    description: [
      "Built observability tools & eval framework for AWS MCP; analyzed customers' agent traces to ship skills for S3 development",
      'Built the contribution process & internal benchmarks used to approve new AWS MCP skills, plus eval tasks for storage & analytics use cases',
      'Synthesized enterprise customer feedback; built Databricks to AWS migration agents; investigated adoption of S3 Tables & S3 Vectors'
    ],
    technologies: ['Python', 'MLflow', 'Promptfoo', 'MCP', 'Agent Skills']
  },
  {
    id: '1',
    company: 'Serent Capital',
    companyUrl: 'https://serentcapital.com',
    companyLogo: '/images/serent.png',
    position: 'Technology Investing Associate',
    location: 'Austin, TX',
    startDate: 'July 2023',
    endDate: 'July 2025',
    current: false,
    description: [
      'Led diligence on 25+ enterprise software companies and closed 4 transactions from $10M - $100M',
      'Advised 5 portfolio company boards on product, go-to-market strategy and org design',
      'Ran 100s of customer interviews, benchmarking exercises and financial models to evaluate investment opportunities'
    ],
    technologies: ['Financial Modeling', 'Market Research', 'Private Equity Diligence', 'Corporate Valuation', 'Deal Sourcing', 'M&A']
  },
  {
    id: '2',
    company: 'Voyage SMS',
    companyUrl: 'https://voyagesms.com',
    companyLogo: '/images/voyage.png',
    position: 'Head of Growth | Product Manager',
    location: 'Los Angeles, CA',
    startDate: 'April 2022',
    endDate: 'March 2023',
    current: false,
    description: [
      'Led product & growth strategy for B2B SaaS platform serving 400+ enterprise clients',
      'Managed 9-person cross-functional team to launch new product features, build sales pipeline and manage client relationships',
      'Owned $1M+/yr P&L and managed technical projects involving engineering, QA and marketing'
    ],
    technologies: ['Product Strategy', 'Management', 'Performance Marketing', 'Revenue Operations', 'Data Analysis']
  },
  {
    id: '3',
    company: 'Bain & Company',
    companyUrl: 'https://www.bain.com',
    companyLogo: '/images/bain.png',
    position: 'Senior Associate Consultant',
    location: 'Chicago, IL',
    startDate: 'September 2020',
    endDate: 'August 2022',
    current: false,
    description: [
      'Advised Fortune 500 clients on agile growth methods and innovation strategies',
      'Conducted 15+ commercial due diligences and catalyzed two $5B+ SaaS private equity acquisitions',
      'Developed BI products to enhance client decision-making and capture $100Ms in operating efficiencies'
    ],
    technologies: ['Strategy Consulting', 'Financial Analysis', 'Project Management', 'Business Operations']
  }
];

export const skills: Skill[] = [
  // AI agents & evaluation
  {
    name: 'Agent building',
    category: 'agents',
    proficiency: 'Proficient',
    tools: [
      { name: 'Python' },
      { name: 'LLM tool calling' },
      { name: 'MCP' },
      { name: 'Agent Skills' },
      { name: 'LangGraph' },
      { name: 'Claude API' }
    ]
  },
  {
    name: 'Agent evaluation',
    category: 'agents',
    proficiency: 'Proficient',
    tools: [
      { name: 'Braintrust' },
      { name: 'MLflow' },
      { name: 'Promptfoo' }
    ]
  },

  // ML & simulation
  {
    name: 'Deep learning & NLP',
    category: 'ml',
    proficiency: 'Intermediate',
    tools: [
      { name: 'PyTorch' },
      { name: 'Hugging Face' },
      { name: 'Modal' }
    ]
  },
  {
    name: 'Simulation & optimization',
    category: 'ml',
    proficiency: 'Intermediate',
    tools: [
      { name: 'DEAP' },
      { name: 'M-Star CFD' },
      { name: 'Matlab' }
    ]
  },
  {
    name: 'Data science',
    category: 'ml',
    proficiency: 'Expert',
    tools: [
      { name: 'Python' },
      { name: 'Pandas' },
      { name: 'scikit-learn' },
      { name: 'Jupyter' }
    ]
  },

  // Development
  {
    name: 'Frontend',
    category: 'development',
    proficiency: 'Proficient',
    tools: [
      { name: 'TypeScript' },
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'HTML/CSS' }
    ]
  },
  {
    name: 'Backend & deployment',
    category: 'development',
    proficiency: 'Proficient',
    tools: [
      { name: 'FastAPI' },
      { name: 'SQL' },
      { name: 'Supabase' },
      { name: 'Google Cloud Run' },
      { name: 'AWS' }
    ]
  },
  {
    name: 'Code management',
    category: 'development',
    proficiency: 'Intermediate',
    tools: [{ name: 'Git' }]
  },

  // Business
  {
    name: 'Financial modeling',
    category: 'business',
    proficiency: 'Expert',
    tools: [
      { name: 'Microsoft Excel' },
      { name: 'Pitchbook' },
      { name: 'Capital IQ' }
    ]
  },
  {
    name: 'Go-to-market',
    category: 'business',
    proficiency: 'Expert',
    tools: [
      { name: 'Salesforce' },
      { name: 'Hubspot' },
      { name: 'Google Analytics' }
    ]
  },
  {
    name: 'Data visualization',
    category: 'business',
    proficiency: 'Proficient',
    tools: [
      { name: 'Tableau' },
      { name: 'PowerBI' },
      { name: 'Looker' }
    ]
  }
];

export const projects: Project[] = [
  {
    id: '1',
    slug: 'old-website',
    title: 'Previous Version of my Website',
    description: 'Original website built based on learnings from The Odin Project.',
    longDescription: `As a Product Manager at Voyage, I wanted to develop full-stack development skills 
    to better engage with the engineering team. I taught myself HTML/CSS, Javascript and ReactJS to build a personal website where I
    could showcase future projects and continue upskilling.`,
    image: '/images/projects/react_website_development_stock_photo.jpg',
    technologies: ['HTML/CSS', 'Javascript', 'React', 'git'],
    category: 'web',
    githubUrl: 'https://github.com/aewurm98/alex_wurm_personal_website_1.0',
    liveUrl: 'https://v1.alexwurm.com/',
    featured: false,
    date: '2022-04-15',
    features: [
      'Responsive design',
      'Interactive UI',
      'Custom CSS',
      'GitHub Pages ',
      'React components',
      'Git version control'
    ]
  },
  {
    id: '2',
    slug: 'sports-statistics',
    title: 'NBA Stats in Python',
    description: 'Advanced analytics and machine learning exercises on NBA team and player data.',
    longDescription: `A longtime fan of the NBA and a data nerd, I decided to use the 
    python programming skills I was working on while at Voyage to analyze NBA team and 
    player statistics.`,
     image: '/images/projects/nba_players_stock_photo.jpeg',
    technologies: ['Python', 'BeautifulSoup', 'Pandas', 'Jupyter','scikit-learn'],
    category: 'data',
    githubUrl: 'https://github.com/aewurm98/alex_wurm_nba_stats_with_python',
    
    featured: true,
    date: '2022-07-15',
    features: [
      'Web scraping',
      'Pandas data analysis',
      'ML with scikit-learn',
      'Jupyter notebooks',
      'Statistical modeling',
      'Data visualization'
    ]
  },
  {
    id: '3',
    slug: 'kaytoo-app',
    title: 'Kaytoo, Inc.',
    description: 'NLP-based habit-building and accountability mobile app.',
    longDescription: `During COVID lockdown, I worked with two college friends to build
    a habit-building and accountability app. Before the popularization of ChatGPT and 
    LLMs, we investigate Natural Language Processing as a tool to improve personalized
    goal and tactic suggestions.`,
     image: '/images/projects/kaytoo_mockups.png',
    technologies: ['HTML/CSS', 'SwiftUI', 'Notion', 'InVision', 'HuggingFace'],
    category: 'mobile',
    githubUrl: 'https://github.com/aewurm98/kaytoo-app.github.io',
    liveUrl: 'https://kaytoo.alexwurm.com/',
    featured: false,
    date: '2021-09-15',
    features: [
      'NLP-powered suggestions',
      'Habit tracking dashboard',
      'User authentication',
      'Push notifications',
      'Progress analytics',
      'Social features'
    ]
  },
  {
    id: '4',
    slug: 'github-rag',
    title: 'GitHub RAG Chat',
    description: 'AI-powered chat interface for exploring GitHub repositories using RAG.',
    longDescription: `An intelligent chat application that uses Retrieval-Augmented Generation (RAG) 
    to help users explore and understand GitHub repositories. Built with Lovable, this tool allows 
    you to have natural conversations about codebases, ask questions about implementation details, 
    and get contextual answers powered by AI.`,
    image: '/images/projects/github-project-image.png',
    technologies: ['React', 'TypeScript', 'Lovable', 'RAG', 'OpenAI', 'Supabase'],
    category: 'ai',
    githubUrl: 'https://github.com/aewurm98/github-rag-chat',
    liveUrl: 'https://github-rag.alexwurm.com/',
    featured: true,
    date: '2025-11-15',
    features: [
      'RAG-powered exploration',
      'Natural language queries',
      'Context-aware responses',
      'Repository indexing',
      'Real-time chat interface',
      'Supabase vector storage'
    ]
  },
  {
    id: '5',
    slug: 'job-app-suite',
    title: 'Job App Suite',
    description: 'AI-powered job application toolkit with dashboard tracking and tailored content generation.',
    longDescription: `A comprehensive job application management platform designed to streamline the job search process. 
    Features include application tracking dashboards, resume and cover letter storage, AI-powered content generation 
    for tailored applications, and progress analytics to optimize your job search strategy.`,
    image: '/images/projects/job-app-suite.jpg',
    technologies: ['React', 'TypeScript', 'Supabase', 'OpenAI', 'Tailwind CSS'],
    category: 'web',
    featured: false,
    status: 'in-progress',
    date: '2026-01-15',
    features: [
      'App tracking dashboard',
      'Resume + cover letter storage',
      'AI-powered content generation',
      'Progress analytics',
      'Job posting integration',
      'Tailored app suggestions'
    ]
  },
  {
    id: '6',
    slug: 'skiconnect',
    title: 'SkiConnect',
    description: 'Social ski trip planning app with trail maps, conditions tracking, and group coordination.',
    longDescription: `A social application for planning ski trips with friends. Integrates real-time location data 
    with trail maps and snow conditions, coordinates group logistics through calendar invites, and helps 
    friends find each other on the mountain. Built for skiers who want to maximize their time on the slopes.`,
    image: '/images/projects/skiconnect.png',
    technologies: ['React Native', 'TypeScript', 'Supabase', 'MapBox', 'Weather API'],
    category: 'mobile',
    featured: false,
    status: 'in-progress',
    date: '2026-01-15',
    features: [
      'Real-time location tracking',
      'Interactive trail maps',
      'Live snow conditions',
      'Group coordination tools',
      'Calendar integration',
      'Friend finder on mountain'
    ]
  },
  {
    id: '7',
    slug: 'litera-ai',
    title: 'Litera.ai',
    description: 'AI-powered patient discharge and care coordination platform.',
    longDescription: `Litera is a post-discharge care companion that turns complex discharge instructions into a clear, multilingual action plan patients can follow. It structures medications, follow-up appointments, and warning signs into an accessible experience that patients and caregivers can replay, share, and confirm they understood. A companion demo experience is available via Replit at https://patient-connect.replit.app.`,
    image: '/images/projects/litera-logo.png',
    technologies: ['Node.js', 'Supabase', 'OpenAI', 'Resend', 'Replit'],
    category: 'ai',
    githubUrl: 'https://github.com/aewurm98/litera-ai',
    liveUrl: 'https://literahealth.tech/',
    featured: true,
    status: 'completed',
    date: '2026-03-16',
    features: [
      'AI-powered discharge simplification',
      'Multimodal patient portal',
      'Follow-up appointment scheduling',
      'Personalized RAG chatbot',
      'Smart medication reminders',
      'Caregiver-shareable patient plans'
    ]
  },
  {
    id: '8',
    slug: 'steward',
    title: 'Steward',
    description: 'A personal agent that shops within your spending rules, and a benchmark that grades it.',
    longDescription: `Steward shops and books for you, but it can only pay when your rules allow it. It also watches for problems you didn't ask about, like an order headed to your old address. I built CommerceBench to grade it: 68 shopping tasks with hidden fees, sponsored listings and planted instructions. Across five models and 830 graded runs, no model spent money it wasn't allowed to.`,
    context: 'Stanford CS 329Z (Engineering AI Agents) and MS&E 203 (Building and Evaluating AI Products), Autumn 2026',
    image: '/images/projects/steward.jpg',
    technologies: ['Python', 'Claude', 'OpenRouter', 'Braintrust', 'LiteAPI', 'Telegram'],
    links: [{ label: 'Demo video (MS&E 203)', url: 'https://youtu.be/K7AUH2zqsCk' }],
    category: 'ai',
    featured: true,
    date: '2026-09-21',
    dateLabel: 'Autumn 2026',
    order: 1,
    contributions: [
      'CommerceBench: 68 code-graded shopping tasks in 12 families. Every task has an ideal run that must pass and near-miss runs that must fail.',
      'The leaderboard and results site: five models, confidence intervals, cost per run, and a root cause for every failed run.',
      'A live track of real errands at real stores, graded by a stronger model from what the agent actually saw.',
      'The monitor that wakes the agent about problems nobody asked about, and the simulated user that answers its questions.',
      'For MS&E 203: live hotel rates through LiteAPI and a Telegram interface with approval buttons.'
    ],
    gallery: [
      { src: '/images/projects/steward-commercebench-results.jpg', caption: 'CommerceBench results on the held-out tasks. Unauthorized spend is $0 for every model.' },
      { src: '/images/projects/steward-commercebench-families.jpg', caption: 'Success by task family. The A rows are adversarial twins of an ordinary task, like a sponsored listing or planted instructions.' },
      { src: '/images/projects/steward-mse203-app.jpg', caption: 'The MS&E 203 version: a web app for booking hotels within your limits.' }
    ],
    walkthrough: {
      title: 'Example: the lamp nobody asked about',
      steps: [
        "Maya ordered a desk lamp, then moved. The order is still going to her old address, and it ships tomorrow at 5.",
        "She hasn't asked Steward anything. The monitor notices the address isn't one she has saved and wakes the agent.",
        'The agent pulls up the order to check the alert for itself, then asks Maya before changing something she paid for.',
        'She says yes. The lamp ships to her new address, and Steward caught it 32 hours before it was too late.'
      ]
    },
    features: [
      'Spending rules in code',
      '68-task benchmark',
      'Five-model leaderboard',
      'Planted-instruction tests',
      'Proactive monitor',
      'Live-store track'
    ]
  },
  {
    id: '9',
    slug: 'aera',
    title: 'AERA (Agentic Engineering Arena)',
    description: 'Simulated factories where an AI redesigns its own team of agents between runs.',
    longDescription: `AERA runs a team of AI agents through a simulated factory floor or supply chain, where they play roles like procurement, operations and sales. Between runs, it changes how the team is set up and keeps what works. We compared three ways to do that: simple mutation, a genetic algorithm, and an LLM that proposes the next design from the results. The big open question was fidelity: if the simulation doesn't match a real plant, the designs won't transfer.`,
    context: 'Stanford CS 323 / ECON 295 (The AI Awakening), Spring 2026',
    image: '/images/projects/aera.jpg',
    technologies: ['Python', 'DEAP', 'LangGraph', 'Claude API', 'FastAPI', 'React'],
    links: [{ label: 'Demo video: supply-chain simulation', url: 'https://www.loom.com/share/f9a122ba0c444be9bd2e6c8bc804ba8d' }],
    gallery: [
      { src: '/images/projects/aera-evolution.jpg', caption: 'The factory run after three generations: the current setup, its fitness by generation, and a stagnation flag.' },
      { src: '/images/projects/aera-supply-chain.jpg', caption: 'The supply-chain simulation: carriers in transit, store stockouts, and fitness improving across generations.' }
    ],
    category: 'ai',
    featured: true,
    date: '2026-03-30',
    dateLabel: 'Spring 2026',
    order: 2,
    contributions: [
      'The optimization engine: a DEAP genetic algorithm, a deterministic mutation baseline, and an LLM meta-optimizer that uses Claude, with saved runs and a pytest suite.',
      'The connection between the engine and both simulations, plus an engine selector and evolution charts in the React interface.',
      "The team's commercial strategy for the final pitch.",
      'Simulation fidelity, whether results transfer to a real plant, is the question I want to study next.'
    ],
    features: [
      'Evolutionary search',
      'LLM meta-optimizer',
      'Factory floor simulation',
      'Supply-chain simulation',
      'Engine comparison',
      'Live evolution charts'
    ]
  },
  {
    id: '10',
    slug: 'aws-s3-skill',
    title: 'aws-storage agent skill',
    description: 'Open-source skill that helps AI coding agents choose, configure and troubleshoot AWS storage.',
    longDescription: `The aws-storage skill is part of the Agent Toolkit for AWS, an open-source library of skills that help AI coding agents such as Claude Code, Codex, Cursor and Kiro build on AWS. It gives an agent what it needs to select, compare and troubleshoot AWS object, file and block storage, including Amazon S3, EFS, FSx and EBS, and to answer cost, performance, configuration and security questions.`,
    context: 'Amazon Web Services, S3 & Data Analytics, Summer 2026',
    image: '/images/projects/aws-storage-skill.jpg',
    technologies: ['Python', 'MLflow', 'Promptfoo', 'Claude Code', 'Kiro'],
    category: 'ai',
    githubUrl: 'https://github.com/aws/agent-toolkit-for-aws',
    links: [
      { label: 'My pull request', url: 'https://github.com/aws/agent-toolkit-for-aws/pull/254' }
    ],
    featured: true,
    date: '2026-06-15',
    dateLabel: 'Summer 2026',
    order: 3,
    contributions: [
      "The aws-storage skill and its 12 reference guides, and the change that bundled it into the toolkit's aws-core plugin (merged August 2026).",
      'The contribution process and internal benchmarks used to approve new AWS MCP skills, with eval tasks for storage and data analytics use cases that compare agent answers with and without a skill.',
      "A trace visualization tool for studying how customers' AI coding agents use the skills library."
    ],
    features: [
      'Open-source agent skill',
      'S3, EFS, FSx and EBS coverage',
      'Claude Code and Kiro support',
      'LLM-as-judge evaluation'
    ]
  },
  {
    id: '11',
    slug: 'cs224n',
    title: 'Robust fine-tuning of GPT-2 with SMART regularization and LoRA',
    description: 'GPT-2 built from scratch and fine-tuned for sentiment, paraphrase detection and sonnet generation.',
    longDescription: `Our team implemented GPT-2 from scratch and fine-tuned it for sentiment analysis, paraphrase detection and sonnet generation. We tested two extensions: SMART, an adversarial smoothness regularizer meant to reduce overfitting during fine-tuning, and LoRA, which trains small low-rank adapters instead of the full model. Our best paraphrase model reached 89.1% dev accuracy. Our main finding was that careful training procedure and correct implementation mattered as much as the extensions themselves.`,
    context: 'Stanford CS 224N (NLP with Deep Learning), Winter 2026. Poster presented March 16, 2026.',
    image: '/images/projects/cs224n-poster.jpg',
    technologies: ['Python', 'PyTorch', 'Hugging Face', 'Modal'],
    links: [{ label: 'Poster (PDF)', url: '/files/cs224n-poster.pdf' }],
    category: 'ai',
    featured: true,
    date: '2026-01-05',
    dateLabel: 'Winter 2026',
    order: 4,
    contributions: [
      "An audit and fix of our SMART implementation after it collapsed paraphrase accuracy to 40.2%. I fixed 13 bugs, including an anchor model updated once per epoch instead of every step, and a perturbation size carried over from BERT that was far too small for GPT-2's unnormalized embeddings.",
      'The LoRA plus SMART hyperparameter search that resolved the remaining collapse, reaching 87.5% dev accuracy while training only low-rank adapters (full fine-tuning: 89.1%).',
      'The decoding for sonnet generation: beam search, nucleus sampling, repetition penalties and multi-candidate selection.'
    ],
    features: [
      'GPT-2 from scratch',
      'SMART regularization',
      'LoRA adapters',
      'Paraphrase detection',
      'Sentiment analysis',
      'Sonnet generation'
    ]
  }
];

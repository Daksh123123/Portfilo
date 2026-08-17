import {
  ProjectItem,
  CoreStrength,
  TechCategory,
  RoboticsProject,
  AITool,
  PromptItem,
  ResourceLink,
} from '../types';

export const PERSONAL_INFO = {
  name: 'Daksh Mathur',
  firstName: 'daksh',
  lastName: 'mathur.',
  role: 'Builder, AI Systems & Full-Stack Developer',
  born: '27 Jan 2012',
  email: 'dakshtechandgaming@gmail.com',
  focus: 'AI Systems & Web Dev 🚀',
  status: 'Open to collabs',
  quickInfo: 'BUILDER & DEVELOPER',
  topTags: ['WEB APPS', 'AI SYSTEMS', 'ROBOTICS'],
  subtitle: 'Building Intelligent Web Applications, AI Workflows & Interactive Tech.',
  heroPills: ['AI Integration', 'Full-Stack', 'Robotics', 'ESP32 & IoT'],
  bio: 'A passionate 14-year-old builder and developer exploring the frontiers of modern web engineering, autonomous multi-agent pipelines, prompt engineering, and microcontroller robotics.',
};

export const CORE_STRENGTHS: CoreStrength[] = [
  {
    icon: '🤖',
    title: 'AI Workflows',
    description: 'Building multi-agent automation and integrating LLM APIs into web apps.',
  },
  {
    icon: '💻',
    title: 'Full Stack Engineering',
    description: 'Responsive frontends, APIs, and micro-frontend architectures.',
  },
  {
    icon: '⚡',
    title: 'Embedded & Hardware',
    description: 'Microcontrollers, ESP32 IoT integrations, and real-time sensors.',
  },
  {
    icon: '🚀',
    title: 'Fast Adaptation',
    description: 'Continuous learning, rapid prototyping, and solving complex problems.',
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    categoryNumber: '01',
    title: 'Frontend & Web Engineering',
    description: 'Building modern, responsive, and performant web interfaces with clean layouts.',
    iconType: 'frontend',
    badges: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'HTML5 / CSS3', 'Vite', 'Vercel'],
  },
  {
    categoryNumber: '02',
    title: 'Languages, Systems & Cloud',
    description: 'Command-line environments, automation scripts, and cloud deployment platforms.',
    iconType: 'systems',
    badges: ['Python', 'Linux', 'VS Code', 'GitHub', 'Replit'],
  },
  {
    categoryNumber: '03',
    title: 'AI Models & Prompting',
    description: 'Exploring LLM capabilities, crafting precise prompts, and integrating generative AI tools.',
    iconType: 'ai',
    badges: ['Claude AI', 'Google AI Studio', 'HuggingFace', 'Custom GPTs', 'Prompt Eng'],
  },
  {
    categoryNumber: '04',
    title: 'Hardware & ESP32 Robotics',
    description: 'Microcontrollers, sensor integration, IoT protocols, and hardware control.',
    iconType: 'hardware',
    badges: ['ESP32', 'Arduino C++', 'WebSockets', 'Robotic Servos'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    title: 'Car Capital',
    description: 'Vehicle marketplace website featuring a responsive modern interface.',
    category: 'web',
    link: 'https://carcapital.example.com',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    colorBorder: 'hover:border-yellow-500/50',
  },
  {
    number: '02',
    title: 'Cafe Uno',
    description: 'A modern coffee shop and cafe experience platform with rich visual branding.',
    category: 'brand',
    link: 'https://cafeuno.example.com',
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    colorBorder: 'hover:border-amber-500/50',
  },
  {
    number: '03',
    title: 'KOA Kitchen',
    description: 'A modern culinary experience and cloud kitchen platform built with appetizing aesthetics.',
    category: 'brand',
    link: 'https://koakitchen.example.com',
    techStack: ['React', 'Vite', 'Modern UI'],
    colorBorder: 'hover:border-emerald-500/50',
  },
  {
    number: '04',
    title: 'CraftX Web',
    description: 'A web design agency concept site featuring clean layouts, services showcase, and modern UI.',
    category: 'web',
    link: 'https://craftx.example.com',
    techStack: ['TypeScript', 'Tailwind CSS', 'Responsive Grid'],
    colorBorder: 'hover:border-blue-500/50',
  },
  {
    number: '05',
    title: 'BuildQuest',
    description: 'An interactive web application and project quest platform built for modern creators.',
    category: 'utility',
    link: 'https://buildquest.example.com',
    techStack: ['React', 'Full-Stack', 'Interactive Canvas'],
    colorBorder: 'hover:border-purple-500/50',
  },
  {
    number: '06',
    title: 'Bookmark Your Web',
    description: 'A web utility app to organize, save, and access your favorite websites and resources seamlessly.',
    category: 'utility',
    link: 'https://bookmarkweb.example.com',
    techStack: ['React', 'LocalStorage', 'Cloud Sync'],
    colorBorder: 'hover:border-teal-500/50',
  },
  {
    number: '07',
    title: 'GuitarSense',
    description: 'An interactive music web app for guitar enthusiasts to learn, practice, and explore chords.',
    category: 'utility',
    link: 'https://guitarsense.example.com',
    techStack: ['Web Audio API', 'React', 'Interactive UI'],
    colorBorder: 'hover:border-orange-500/50',
  },
  {
    number: '08',
    title: 'GuptLipi',
    description: 'An innovative web tool inspired by ancient Indian scripts and secretive text encodings.',
    category: 'utility',
    link: 'https://guptlipi.example.com',
    techStack: ['Cryptography', 'JavaScript', 'Custom Fonts'],
    colorBorder: 'hover:border-emerald-500/50',
  },
  {
    number: '09',
    title: 'ARYA Jewellers',
    description: 'A luxury jewellery brand website with elegant design, product showcase, and refined visual identity.',
    category: 'brand',
    link: 'https://aryajewellers.example.com',
    techStack: ['Luxury UI', 'React', 'Tailwind CSS'],
    colorBorder: 'hover:border-rose-500/50',
  },
  {
    number: '10',
    title: 'Navyug',
    description: 'A modern youth-centric web portal and community platform with progressive design.',
    category: 'web',
    link: 'https://navyug.example.com',
    techStack: ['Next.js', 'Community Platform', 'Modern Web'],
    colorBorder: 'hover:border-cyan-500/50',
  },
  {
    number: '11',
    title: 'FitME GYM',
    description: 'A bold, high-energy gym website featuring membership info, fitness programs, and active visuals.',
    category: 'brand',
    link: 'https://fitmegym.example.com',
    techStack: ['High-Energy UI', 'React', 'Responsive'],
    colorBorder: 'hover:border-red-500/50',
  },
];

export const ROBOTICS_PROJECTS: RoboticsProject[] = [
  {
    title: '4DOF Robotic Arm Control',
    description: 'Controlled via WebSockets from a custom React dashboard to standard ESP32 servo drivers with real-time feedback loops.',
    icon: 'robot',
    tags: ['ESP32', 'WebSockets', 'C++', 'PWM Servos'],
    metrics: [
      { label: 'Latency', value: '< 18ms' },
      { label: 'Channels', value: '4 PWM Servos' },
      { label: 'Control Protocol', value: 'JSON / WebSocket' },
    ],
  },
  {
    title: 'Smart IoT Telemetry Hub',
    description: 'Real-time environmental sensor data aggregation pushing metrics to cloud dashboards via lightweight MQTT / REST payloads.',
    icon: 'telemetry',
    tags: ['Sensors', 'MQTT', 'Full-Stack', 'IoT Gateway'],
    metrics: [
      { label: 'Refresh Rate', value: '250ms' },
      { label: 'Sensors', value: 'DHT22, BMP280, Light' },
      { label: 'Throughput', value: '99.9% Uptime' },
    ],
  },
];

export const CURRENTLY_LEARNING: string[] = [
  'Advanced Full Stack Web Dev',
  'Multi-Agent AI Workflows',
  'Cybersecurity Fundamentals',
  'ESP32 & Robotics C++',
  'Prompt Engineering & Fine-Tuning',
  'Machine Learning Models',
];

export const MUSIC_SECTION = {
  title: 'music & rhythm.',
  description:
    'Coding and music go hand in hand. Ambient lofi tracks and heavy guitar riffs power my building sessions and spark creative problem solving.',
  quote: '"Great software has rhythm — clean syntax, fluid loops, and harmonious design."',
};

export const AI_TOOLS: AITool[] = [
  { name: 'Claude', subtitle: 'Anthropic', iconName: 'claude', color: 'text-amber-400', tag: 'Reasoning & Coding' },
  { name: 'ChatGPT', subtitle: 'OpenAI', iconName: 'chatgpt', color: 'text-emerald-400', tag: 'General AI' },
  { name: 'Gemini', subtitle: 'Google', iconName: 'gemini', color: 'text-blue-400', tag: 'Multimodal & 1M Context' },
  { name: 'Google AI Studio', subtitle: 'Gemini API', iconName: 'aistudio', color: 'text-rose-400', tag: 'API Builder & Prototyping' },
  { name: 'Blackbox AI', subtitle: 'Code focused', iconName: 'blackbox', color: 'text-zinc-200', tag: 'Fast Snippets' },
  { name: 'HuggingFace', subtitle: 'Open models', iconName: 'huggingface', color: 'text-yellow-400', tag: 'Open Weights & Spaces' },
  { name: 'n8n Agents', subtitle: 'Automations', iconName: 'n8n', color: 'text-orange-400', tag: 'Agent Orchestration' },
  { name: '& many more', subtitle: 'always exploring', iconName: 'more', color: 'text-purple-400', tag: 'Continuous Learning' },
];

export const AI_PHILOSOPHY = {
  eyebrow: '// what I actually do with AI',
  text: "I don't just use AI — I build with it. I've designed automated agent pipelines, engineered precise prompts for complex development tasks, and explored models by integrating them into functional web applications.",
};

export const VAULT_PROMPTS: PromptItem[] = [
  {
    id: 'omnisolve',
    number: '01',
    title: 'Omnisolve Architecture',
    tags: 'multi-step reasoning · agents',
    content: `You are an elite autonomous multi-agent systems architect. Analyze the provided problem statement through three distinct cognitive layers:
1. Deconstruct the primary objective into modular sub-tasks with strict I/O contracts.
2. Formulate an execution graph evaluating fallback mechanisms, latency constraints, and error boundaries.
3. Synthesize the final deterministic implementation plan with verified code structures.`,
  },
  {
    id: 'robotics',
    number: '02',
    title: 'Robotics Integration',
    tags: 'hardware · ESP32 · real-time',
    content: `Act as an embedded systems & robotics firmware specialist. Generate a robust ESP32 firmware sketch and WebSocket communication layer that handles:
- Non-blocking loop execution using FreeRTOS tasks.
- 4-channel PWM servo angle interpolation with smoothed easing.
- JSON state payload broadcast over WebSocket with connection recovery.`,
  },
  {
    id: 'problem-solver',
    number: '03',
    title: 'Problem Solver',
    tags: 'structured thinking · root cause · action plan',
    content: `Apply first-principles reasoning to deconstruct this issue:
1. Identify the observable anomaly vs. expected baseline behavior.
2. Isolate the critical failure point using binary search elimination.
3. Formulate an immediate hotfix, permanent resolution, and regression prevention strategy.`,
  },
  {
    id: 'skill-learner',
    number: '04',
    title: '30-Day Skill Learner',
    tags: 'learn anything · weekly roadmap · daily tasks',
    content: `Design a hyper-focused 30-day mastery curriculum for [SKILL / TOPIC]:
- Week 1: Core mental models and fundamental syntax/theory.
- Week 2: Small practical builds and exploratory debugging.
- Week 3: Complex multi-variable project implementation.
- Week 4: Optimization, architectural polishing, and real-world deployment.`,
  },
  {
    id: 'job-hunt',
    number: '05',
    title: 'Job Hunt Strategist',
    tags: 'find roles · tailor resume · outreach messages',
    content: `Act as a senior engineering hiring director. Review my target tech stack and generate:
1. Top 5 high-impact bullet points highlighting quantified production outcomes.
2. A compelling, concise outreach direct message to engineering leads (under 120 words).
3. Strategic technical talking points highlighting scalability and deep engineering curiosity.`,
  },
  {
    id: 'micro-roadmap',
    number: '06',
    title: '30-Day Micro Roadmap',
    tags: 'quick · daily tasks · under 45 mins',
    content: `Create an ultra-efficient daily 45-minute micro-learning schedule that fits into a busy routine, ensuring progressive skill compounding with daily micro-deliverables and zero wasted fluff.`,
  },
  {
    id: 'prompt-debugger',
    number: '07',
    title: 'Prompt Debugger',
    tags: 'improve any prompt · 3 fixes · better output',
    content: `Analyze the provided prompt for ambiguities, missing negative constraints, and output hallucinations. Provide:
1. Diagnosis of weak vectors.
2. Three specific structural optimizations.
3. The revised, production-ready master prompt.`,
  },
];

export const HIDDEN_INTERNET_LINKS: ResourceLink[] = [
  {
    title: 'InfinityFree',
    description: 'lifetime free web hosting',
    url: 'https://www.infinityfree.com',
  },
  {
    title: 'NotebookLM',
    description: 'AI powered research',
    url: 'https://notebooklm.google.com',
  },
  {
    title: 'AI Tool Directory',
    description: 'find an AI for anything',
    url: 'https://theresanaiforthat.com',
  },
];

export const USEFUL_UTILITIES: ResourceLink[] = [
  {
    title: 'AI Automation Hub',
    description: 'multi-agent flows & workflows',
    url: 'https://n8n.io',
  },
  {
    title: 'Prompt Library',
    description: 'curated battle-tested prompts',
    url: '#prompt-stash',
  },
];

export const AI_LEARNING_RESOURCES: ResourceLink = {
  title: 'AI learning resources',
  description: 'Curated learning paths for prompt engineering, full-stack dev, and robotics.',
  url: '#vault',
};

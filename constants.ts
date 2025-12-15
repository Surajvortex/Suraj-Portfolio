
import { Project, Experience, SkillData, ServiceData } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Hobbies', href: '#hobbies' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  name: "Suraj",
  role: "Full Stack Developer",
  tagline: "Building digital experiences that blend creativity with performance.",
  cta: "View Projects",
  profileImage: "/assets/suraj.jpg"
};

export const SERVICES: ServiceData[] = [
  {
    id: 1,
    title: "Web Development",
    description: "Building fast, responsive, and SEO-friendly websites using modern frameworks like React, Next.js, and Tailwind CSS.",
    icon: 'web',
    imageUrl: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Mobile App Development",
    description: "Creating high-performance, cross-platform mobile applications for iOS and Android using React Native.",
    icon: 'mobile',
    imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "AI Chatbots",
    description: "Integrating intelligent conversational agents and LLMs using the Gemini API to enhance user engagement.",
    icon: 'bot',
    imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "UI/UX Design (Figma)",
    description: "Designing intuitive user interfaces, wireframes, and high-fidelity prototypes to ensure exceptional user experiences.",
    icon: 'design',
    imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "Custom Software",
    description: "Developing tailored software architectures and solutions to solve complex business problems and automate workflows.",
    icon: 'code',
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
  }
];

export const HOBBIES = [
  {
    id: 1,
    title: "Watching Anime",
    description: "Appreciating the animation art style and intricate plotlines.",
    icon: "tv",
    stats: { label: "Series Watched", value: "100+" },
    image: "/assets/hobbie/anime.jpeg"
  },
  {
    id: 2,
    title: "Badminton",
    description: "Staying active and competitive on the court. Precision and speed are key.",
    icon: "activity",
    stats: { label: "Weekly Hours", value: "10+" },
    image: "/assets/hobbie/badminton.jpeg"
  },
  {
    id: 3,
    title: "Battlegrounds (BGMI)",
    description: "Strategic gameplay, team coordination, and survival instincts in the virtual battleground.",
    icon: "gamepad",
    stats: { label: "Rank", value: "Ace Master" },
    image: "/assets/hobbie/pubg.jpeg"
  },
  {
    id: 4,
    title: "Culinary Arts",
    description: "Experimenting with new recipes and flavors. Mixing creativity with gastronomy.",
    icon: "utensils",
    stats: { label: "Dishes Mastered", value: "50+" },
    image: "/assets/hobbie/cooking.jpeg"
  },
  {
    id: 5,
    title: "Marvel Universe",
    description: "Following the web-slinger and the multiverse. A deep dive into comic lore and cinematic epics.",
    icon: "film",
    stats: { label: "Movies Seen", value: "All of 'em" },
    image: "/assets/hobbie/spiderman.jpeg"
  },
  {
    id: 6,
    title: "Reading Manga",
    description: "Exploring diverse worlds and storytelling through Japanese comics.",
    icon: "book",
    stats: { label: "Volumes Read", value: "250+" },
    image: "/assets/hobbie/manga.jpeg"
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "AI-Powered Task Manager",
    description: "A smart task management application that uses Gemini API to categorize tasks and suggest priorities based on deadlines and complexity.",
    tags: ["React", "TypeScript", "Gemini API", "Node.js"],
    imageUrl: "/assets/featureprojects/AI-Powered%20Task%20Manager.jpeg",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "E-Commerce Dashboard",
    description: "Comprehensive analytics dashboard for online stores featuring real-time data visualization using Recharts and D3.",
    tags: ["Next.js", "Tailwind", "Recharts", "Supabase"],
    imageUrl: "/assets/featureprojects/E-Commerce%20Dashboard.jpeg",
    demoUrl: "https://vercel-frontend-lemon-one.vercel.app",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "Social Media Aggregator",
    description: "Aggregates feeds from Twitter, Instagram, and LinkedIn into a single unified customizable timeline.",
    tags: ["Vue", "Firebase", "API Integration"],
    imageUrl: "/assets/featureprojects/Social%20Media%20Aggregator.jpeg",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 4,
    title: "Crypto Portfolio Tracker",
    description: "Real-time cryptocurrency tracking app with price alerts and portfolio performance charts.",
    tags: ["React Native", "Redux", "WebSockets"],
    imageUrl: "/assets/featureprojects/Crypto%20Portfolio%20Tracker.jpeg",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 5,
    title: "DeepSeek Clone",
    description: "A high-performance search engine clone inspired by DeepSeek, featuring advanced query processing and ranking algorithms.",
    tags: ["Next.js", "Elasticsearch", "AI"],
    imageUrl: "/assets/featureprojects/Deepseek.jpeg",
    demoUrl: "https://deepseek-two-tau.vercel.app",
    repoUrl: "#"
  },
  {
    id: 6,
    title: "Image AI Generator",
    description: "An AI-powered image generation tool that transforms text prompts into stunning visuals using Stable Diffusion.",
    tags: ["React", "Python", "Stable Diffusion"],
    imageUrl: "/assets/featureprojects/Image%20generator%20ai.jpeg",
    demoUrl: "https://surajixcp.github.io/AI-IMAGE-GENERATIVE/",
    repoUrl: "#"
  },
  {
    id: 7,
    title: "Bank App",
    description: "A secure and intuitive mobile banking application built with React Native, featuring real-time transaction tracking and easy transfers.",
    tags: ["React Native", "TypeScript", "Secure Storage"],
    imageUrl: "/assets/featureprojects/BankScreen.png",
    demoUrl: "#",
    repoUrl: "#"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "TechFlow Solutions",
    period: "2022 - Present",
    description: [
      "Led the migration of a legacy jQuery codebase to React 18, improving load times by 40%.",
      "Mentored junior developers and established code quality standards.",
      "Integrated AI features using Google Gemini API for automated content generation."
    ]
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Creative Digital Agency",
    period: "2020 - 2022",
    description: [
      "Developed custom e-commerce solutions for diverse clients using the MERN stack.",
      "Optimized backend queries reducing API response time by 300ms.",
      "Collaborated closely with designers to implement pixel-perfect UIs."
    ]
  },
  {
    id: 3,
    role: "Junior Web Developer",
    company: "StartUp Inc",
    period: "2018 - 2020",
    description: [
      "Assisted in building responsive landing pages.",
      "Maintained and updated client websites.",
      "Learned agile methodologies and version control."
    ]
  }
];

export const SKILLS: SkillData[] = [
  { name: 'React/Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 90, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'Frontend' },
  { name: 'Node.js', level: 85, category: 'Backend' },
  { name: 'Python', level: 80, category: 'Backend' },
  { name: 'PostgreSQL', level: 75, category: 'Backend' },
  { name: 'Gemini API', level: 88, category: 'AI' },
  { name: 'Docker', level: 70, category: 'Tools' },
];

// Resume data formatted for the AI System Instruction
export const RESUME_CONTEXT = `
You are an AI assistant for Suraj's portfolio website. 
Your goal is to answer questions about Suraj's professional background, skills, and projects in a friendly, professional manner.
Do not make up facts. If the answer isn't here, say "I don't have that information, but you can contact Suraj directly!"

Name: Suraj
Role: Full Stack Developer
Summary: Passionate developer with over 5 years of experience building scalable web applications. Expert in React ecosystem and modern UI/UX.
Skills: ${SKILLS.map(s => s.name).join(', ')}.
Services: Web Development, Mobile App Development, AI Chatbots, UI/UX Design (Figma), Custom Software.
Experience:
- Senior Frontend Engineer at TechFlow Solutions (2022-Present): Led React migration, mentored juniors, AI integration.
- Full Stack Developer at Creative Digital Agency (2020-2022): E-commerce solutions, MERN stack, backend optimization.
- Junior Web Developer at StartUp Inc (2018-2020): Landing pages, maintenance.
Projects:
- AI-Powered Task Manager (React, Gemini API)
- E-Commerce Dashboard (Next.js, Recharts)
- Social Media Aggregator
- Crypto Portfolio Tracker
Contact: surajgiri2002x@gmail.com
GitHub: https://github.com/surajixcp
LinkedIn: www.linkedin.com/in/suraj-giri-913829291
Facebook: https://www.facebook.com/profile.php?id=61574421033522
Twitter: https://x.com/SurajGi90373975
Instagram: https://www.instagram.com/_ssuraajgiri_/
Address: 10, Ashoka Road, Plot 7, Jantar Mantar, New Delhi, 110001
`;

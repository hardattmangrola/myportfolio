import { Code2, Database, ChartColumn, Terminal } from "lucide-react";

export const PERSONAL_INFO = {
  name: "Hardattsinh Mangrola",
  shortName: "Hardattsinh",
  initials: "H.",
  role: "Computer Science Student & Developer",
  // subtitles: [
  //   "Computer Science Student.",
  //   "Problem Solver.",
  //   "Tech Enthusiast.",
  // ],
  heroTitle:
    "I build thoughtful web experiences with modern tools and clean architecture.",
  heroDescription:
    "I'm a computer science student crafting fast, accessible products, robust backend services, and polished interactive interfaces.",
  email: "hardattmangrola55@gmail.com",
  resumeUrl:
    "https://drive.google.com/file/d/1OdFFhr_JBsO3JuGZOv0hcJ86EntTKa5C/view?usp=sharing",
  copyrightYear: 2026,
};

export type IntroFact = {
  index: string;
  tag: string;
  title: string;
  description: string;
  bg: string;
  stats: { label: string; value: string }[];
};

export const INTRO_FACTS: IntroFact[] = [
  {
    index: "01",
    tag: "Building & Shipping",
    title: "Projects Built",
    description:
      "From AI-powered RAG platforms and real-time collaborative editors to backend systems and ML pipelines, I love turning ideas into working products.",
    bg: "#FF4D1A",
    stats: [
      { label: "projects built", value: "10+" },
      { label: "domains", value: "AI · WEB · ML" },
    ],
  },
  {
    index: "02",
    tag: "Currently Exploring",
    title: "Learning Go & Agentic AI",
    description:
      "Exploring Go and Gin to understand backend engineering from first principles while diving deeper into autonomous agents, MCP, tool calling, and AI workflows.",
    bg: "#B8F500",
    stats: [
      { label: "backend language", value: "GOLANG" },
      { label: "exploring", value: "AGENTIC AI" },
    ],
  },
  {
    index: "03",
    tag: "Community & Mentorship",
    title: "Technical Lead at GDG On Campus",
    description:
      "Leading competitive programming initiatives, organizing technical workshops, and helping fellow Nirma students strengthen their problem-solving skills.",
    bg: "#1BB1FF",
    stats: [
      { label: "students mentored", value: "100+" },
      { label: "focus", value: "CP · DSA" },
    ],
  },
  {
    index: "04",
    tag: "Industry Experience",
    title: "Internships",
    description:
      "Worked on backend and database engineering at Blink Analytics, optimizing APIs and building production workflows. Set to begin my Infosys Specialist Programmer Power Intern journey in January 2027.",
    bg: "#8364FF",
    stats: [
      { label: "internship experience", value: "BACKEND" },
      { label: "upcoming", value: "JAN 2027" },
    ],
  },
  {
    index: "05",
    tag: "Research & Innovation",
    title: "Published Research in Wireless Security",
    description:
      "Co-authored a peer-reviewed research paper on an LLM-driven framework for wireless security, exploring intelligent threat detection in ultra-reliable low-latency networks.",
    bg: "#FFCA0A",
    stats: [
      { label: "published papers", value: "01" },
      { label: "research area", value: "LLM · uRLLC" },
    ],
  },
];
export const SOCIALS = [
  { platform: "Email", url: "mailto:hardattmangrola55@gmail.com" },
  { platform: "GitHub", url: "https://github.com/hardattmangrola" },
  {
    platform: "YouTube",
    url: "https://www.youtube.com/@hardattmangrola6492",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/hardattsinhmangrola/",
  },
  { platform: "X", url: "https://x.com/hardattdotdev" },
];

export const NAV_LINKS = [
  { id: "hero", label: "01. Home", href: "#hero" },
  { id: "about", label: "02. About Me", href: "#about" },
  { id: "projects", label: "03. Projects", href: "#projects" },
  { id: "experience", label: "04. Experience", href: "#experience" },
  { id: "skills", label: "05. Skills", href: "#skills" },
];

export type ExperienceLink = {
  label: string;
  url: string;
  primary?: boolean;
};

export type Experience = {
  role: string;
  company: string;
  logo: string;
  accentColor: string;
  period?: string;
  location?: string;
  category: "work" | "club";
  bullets: string[];
  technologies?: string[];
  softSkills?: string[];
  links?: ExperienceLink[];
  defaultExpanded?: boolean;
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Power Intern",
    company: "Infosys",
    logo: "/icons/infosys.svg",
    accentColor: "#007CC3",
    period: "Jan 2027 – Upcoming",
    category: "work",
    bullets: [
      "Incoming Power Intern starting January 2027 — role details and project assignments upcoming.",
    ],
    links: [
      {
        label: "Visit site",
        url: "https://www.infosys.com/",
        primary: true,
      },
    ],
  },
  {
    role: "Backend and Database Engineering Intern",
    company: "Blink Analytics",
    logo: "/blink_analytics.jpg",
    accentColor: "#3b82f6",
    period: "May 2026 – July 2026",
    location: "Ahmedabad, Gujarat",
    category: "work",
    bullets: [
      "Contributed to Serin (AI interview platform for hiring teams) and built Serin Analytics with fuzzy search and end-to-end observability tooling.",
      "Engineered backend and database query optimizations that reduced API latency by 80% (from 500 ms to <100 ms).",
      "Built and deployed production services across Google Cloud Platform (GCP), Kubernetes, Docker, Next.js, TypeScript, and PostgreSQL.",
    ],
    technologies: [
      "Google Cloud Platform (GCP)",
      "Kubernetes",
      "Docker",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
    ],
    links: [
      {
        label: "Visit site",
        url: "https://www.blinkanalytics.in/",
        primary: true,
      },
      {
        label: "Serin",
        url: "https://serin-ai.com/",
      },
      {
        label: "Serin Analytics",
        url: "https://analysis.serin-ai.com/",
      },
    ],
  },
  {
    role: "CP/DSA Lead",
    company: "Google Developer Group (GDG) On Campus, Nirma University",
    logo: "/gdg.jpg",
    accentColor: "#f59e0b",
    period: "Sep 2025 – Dec 2026",
    category: "club",
    bullets: [
      "Led cloud study campaigns, hackathons, and hands-on technical workshops across campus.",
      "Mentored 100+ students in Competitive Programming, Data Structures & Algorithms, and technical interview preparation.",
    ],
    softSkills: [
      "Leadership",
      "Mentoring",
      "Event Coordination",
      "Technical Workshops",
    ],
    links: [
      {
        label: "Visit site",
        url: "https://gdg.community.dev/gdg-on-campus-nirma-university-ahmedabad-india/",
        primary: true,
      },
    ],
  },
  {
    role: "Core Committee Member",
    company: "Computer Society of India, Nirma University",
    logo: "/csi.jpg",
    accentColor: "#10b981",
    period: "Dec 2023 – Sep 2025",
    category: "club",
    bullets: [
      "Helped organize HackNUthon 6.0 with 1,200+ participants, coordinating logistics, sponsorships, and judging workflows.",
      "Led the Creatives Team across flagship campus events, workshops, and society-wide technical initiatives.",
    ],
    softSkills: [
      "Event Management",
      "Team Leadership",
      "Creative Direction",
      "Stakeholder Coordination",
    ],
    links: [
      {
        label: "Visit site",
        url: "https://www.csi-nirma.in/",
        primary: true,
      },
    ],
  },
];

export type SkillCategory = "frontend" | "backend" | "tools";

export const SKILL_FILTERS: { id: "all" | SkillCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools" },
];

export const SKILLS_LIST: {
  name: string;
  category: SkillCategory;
  icon?: string;
  iconUrl?: string;
}[] = [
    { name: "C++", category: "backend", icon: "cplusplus" },
    { name: "C", category: "backend", icon: "c" },
    { name: "Python", category: "backend", icon: "python" },
    { name: "Java", category: "backend", iconUrl: "/icons/java.svg" },
    { name: "JavaScript", category: "frontend", icon: "javascript" },
    { name: "TypeScript", category: "frontend", icon: "typescript" },
    { name: "Node.js", category: "backend", icon: "nodedotjs" },
    { name: "Express.js", category: "backend", iconUrl: "/icons/express.svg" },
    { name: "FastAPI", category: "backend", icon: "fastapi" },
    { name: "React", category: "frontend", icon: "react" },
    { name: "Next.js", category: "frontend", icon: "nextdotjs" },
    { name: "LangChain", category: "backend", icon: "langchain" },
    { name: "PyTorch", category: "backend", icon: "pytorch" },
    { name: "PostgreSQL", category: "backend", icon: "postgresql" },
    { name: "MySQL", category: "backend", icon: "mysql" },
    { name: "MongoDB", category: "backend", icon: "mongodb" },
    {
      name: "Pinecone (Vector Database)",
      category: "backend",
      iconUrl: "/icons/pinecone.svg",
    },
    {
      name: "Amazon Web Services (AWS)",
      category: "tools",
      iconUrl: "/icons/aws.svg",
    },
    {
      name: "Google Cloud Platform (GCP)",
      category: "tools",
      icon: "googlecloud",
    },
    { name: "Docker", category: "tools", icon: "docker" },
    { name: "Kubernetes", category: "tools", icon: "kubernetes" },
    { name: "Git", category: "tools", icon: "git" },
    { name: "GitHub", category: "tools", iconUrl: "/icons/github.svg" },
    { name: "Postman", category: "tools", icon: "postman" },
    { name: "Figma", category: "tools", icon: "figma" },
  ];

export const SERVICES = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Modern, responsive websites with Next.js, React, and Tailwind CSS.",
  },
  {
    icon: Database,
    title: "Backend Engineering",
    description:
      "Scalable APIs, authentication, and optimized database architectures.",
  },
  {
    icon: ChartColumn,
    title: "Data & Analytics",
    description: "Data visualization dashboards and data pipeline processing.",
  },
  {
    icon: Terminal,
    title: "Problem Solving",
    description:
      "Efficient algorithms, data structures, and clean software design.",
  },
];

export type Project = {
  title: string;
  description: string;
  date: string;
  tags: string[];
  image: string;
  github: string;
  live?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "TravelMind",
    date: "Mar 2026",
    description:
      "AI-powered travel planning platform using RAG and hybrid recommendation systems for personalized itineraries from user preferences and real-time APIs.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Pinecone",
      "LangChain",
      "Prisma",
    ],
    image: "/travelmind.png",
    github: "https://github.com/hardattmangrola/TravelMind",
    live: "https://travelmind-deployment.vercel.app/",
  },
  {
    title: "CollabEditor",
    date: "Mar 2026",
    description:
      "Production-grade real-time collaborative code editor with sub-200 ms GraphQL sync, Amazon Cognito auth, and scalable DynamoDB storage.",
    tags: [
      "AWS AppSync",
      "Amazon Cognito",
      "Amazon DynamoDB",
      "Next.js",
      "Monaco Editor",
    ],
    image: "/collabEditor.png",
    github: "https://github.com/hardattmangrola/CollabEditor",
  },
  {
    title: "SolarNexus",
    date: "Mar 2026",
    description:
      "AI-driven predictive maintenance platform that forecasts solar inverter failures 7–10 days ahead with generative AI for root cause analysis and preventive recommendations.",
    tags: [
      "React",
      "FastAPI",
      "Tailwind CSS",
      "Gemini API",
      "Groq API",
      "LightGBM",
      "XGBoost",
      "CatBoost",
      "SHAP",
      "LIME",
    ],
    image: "/solarnexus.png",
    github: "https://github.com/hardattmangrola/SolarNexus",
  },
  {
    title: "CaptionAI",
    date: "Dec 2025",
    description:
      "AI-powered platform that transforms images into engaging captions, stories, and social media content using multimodal generative AI.",
    tags: ["React", "FastAPI", "Tailwind CSS", "Gemini API", "Groq API"],
    image: "/captionAI.png",
    github: "https://github.com/hardattmangrola/CaptionAI",
    live: "https://caption-ai-frontend.onrender.com/",
  },
  {
    title: "Talk2DB",
    date: "Oct 2025",
    description:
      "AI-driven NL2SQL platform enabling natural language querying, advanced analytics, and interactive data visualization across relational databases.",
    tags: [
      "React",
      "Framer Motion",
      "Tailwind",
      "Flask",
      "MySQL",
      "Gemini API",
      "Recharts",
    ],
    image: "/talk2db.png",
    github: "https://github.com/hardattmangrola/Talk2DB",
  },
  {
    title: "PixVerNet",
    date: "Oct 2025",
    description:
      "Deep learning model combining EfficientNetV2 and Pix2Pix GAN for AI-generated image detection, authenticity verification, and conditional image synthesis.",
    tags: ["PyTorch", "Deep Learning", "Computer Vision", "OpenCV"],
    image: "/pixvernet.jpg",
    github: "https://github.com/hardattmangrola/PixVerNet",
  },
];

export const BLOG = {
  platform: "Medium",
  profileUrl: "https://medium.com/@hardattmangrola55",
  latest: {
    title: "The Story Behind HTTP's New QUERY Method",
    url: "https://medium.com/@hardattmangrola55/the-story-behind-https-new-query-method-899a5eae93fc",
  },
};

export const SPOTIFY = {
  url: "https://open.spotify.com/user/ybiirdroozg57b1gzd6a3p10g",
};

export const MERGED_PRS = [
  {
    name: "export bundle settings",
    pr: "#680",
    url: "https://github.com/crowdin/crowdin-api-client-js/pull/680",
  },
  {
    name: "hash identifier",
    pr: "#109",
    url: "https://github.com/NovaCode37/Prism-platform/pull/109",
  },
  {
    name: "issue template",
    pr: "#439",
    url: "https://github.com/octopusreview/octopus/pull/439",
  },
];

export const CODING_PROFILES = [
  {
    name: "LeetCode",
    shortName: "LC",
    url: "https://leetcode.com/u/hardatt088/",
    icon: "leetcode",
  },
  {
    name: "Codeforces",
    shortName: "CF",
    url: "https://codeforces.com/profile/hardatt",
    icon: "codeforces",
  },
  {
    name: "GeeksforGeeks",
    shortName: "GFG",
    url: "https://www.geeksforgeeks.org/profile/hardat7hb1",
    icon: "geeksforgeeks",
  },
  {
    name: "CodeChef",
    shortName: "CC",
    url: "https://www.codechef.com/users/hardatt",
    icon: "codechef",
  },
];

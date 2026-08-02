import {
  Code2,
  Database,
  ChartColumn,
  Terminal,
  BarChart3,
  TerminalSquare,
  Globe,
  Cpu,
} from "lucide-react";

export const PERSONAL_INFO = {
  name: "Hardatt Mangrola",
  shortName: "Hardatt",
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
  email: "hello@hardatt.dev",
  copyrightYear: 2026,
};

export const SOCIALS = [
  { platform: "Email", url: "mailto:hardattmangrola55@gmail.com" },
  { platform: "GitHub", url: "https://github.com/hardattmangrola" },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/hardattsinhmangrola/",
  },
  { platform: "X", url: "https://x.com/hardattdotdev" },
];

export const NAV_LINKS = [
  { id: "hero", label: "00. Home", href: "#hero" },
  { id: "about", label: "01. About", href: "#about" },
  { id: "services", label: "02. Services", href: "#services" },
  { id: "projects", label: "03. Projects", href: "#projects" },
  { id: "experience", label: "04. Experience", href: "#experience" },
  { id: "skills", label: "05. Skills", href: "#skills" },
];

export type Experience = {
  role: string;
  company: string;
  period?: string;
  location?: string;
  highlights: string[];
  technologies?: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Backend and Database Engineering Intern",
    company: "Blink Analytics",
    period: "May 2026 – Present",
    location: "Ahmedabad, Gujarat",
    highlights: [
      "Built the internal Serin Analytics platform with fuzzy search, database management, and observability dashboards, reducing backend latency by 80% (500 ms to <100 ms).",
      "Integrated Sentry, Google Cloud Logging, and Dockerized services, cutting debugging effort by 60% while improving deployment reliability and developer productivity.",
    ],
    technologies: [
      "Google Cloud Platform (GCP)",
      "Kubernetes",
      "Docker",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
    ],
  },
  {
    role: "CP/DSA Lead",
    company: "Google Developer Group (GDG) On Campus, Nirma University",
    highlights: [
      "Coordinated technical events including cloud campaigns, hackathons, workshops, and expert sessions, mentoring 100+ students in DSA and interview preparation.",
    ],
  },
  {
    role: "Core Committee Member",
    company: "Computer Society of India (CSI), Nirma University",
    highlights: [
      "Contributed to organizing HackNUthon 6.0, Gujarat's largest student hackathon with 1,200+ participants, while leading the Creatives Team and coordinating event execution.",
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
}[] = [
  { name: "C++", category: "backend", icon: "cplusplus" },
  { name: "C", category: "backend", icon: "c" },
  { name: "Python", category: "backend", icon: "python" },
  { name: "Java", category: "backend", icon: "openjdk" },
  { name: "JavaScript", category: "frontend", icon: "javascript" },
  { name: "TypeScript", category: "frontend", icon: "typescript" },
  { name: "Node.js", category: "backend", icon: "nodedotjs" },
  { name: "Express.js", category: "backend", icon: "express" },
  { name: "FastAPI", category: "backend", icon: "fastapi" },
  { name: "React", category: "frontend", icon: "react" },
  { name: "Next.js", category: "frontend", icon: "nextdotjs" },
  { name: "LangChain", category: "backend", icon: "langchain" },
  { name: "PyTorch", category: "backend", icon: "pytorch" },
  { name: "PostgreSQL", category: "backend", icon: "postgresql" },
  { name: "MySQL", category: "backend", icon: "mysql" },
  { name: "MongoDB", category: "backend", icon: "mongodb" },
  { name: "Pinecone (Vector Database)", category: "backend", icon: "pinecone" },
  {
    name: "Amazon Web Services (AWS)",
    category: "tools",
    icon: "amazonwebservices",
  },
  {
    name: "Google Cloud Platform (GCP)",
    category: "tools",
    icon: "googlecloud",
  },
  { name: "Docker", category: "tools", icon: "docker" },
  { name: "Kubernetes", category: "tools", icon: "kubernetes" },
  { name: "Git", category: "tools", icon: "git" },
  { name: "GitHub", category: "tools", icon: "github" },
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

export const PROJECTS = [
  {
    title: "DevConnect",
    description:
      "A platform for developers to connect, collaborate, share code snippets, and grow together.",
    icon: Code2,
    tags: ["Next.js", "TypeScript", "Tailwind"],
    image: "/placeholder.png",
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "QueryCraft",
    description:
      "SQL query builder and visual optimizer that helps developers write and debug queries fast.",
    icon: Database,
    tags: ["React", "Node.js", "PostgreSQL"],
    image: "/placeholder.png",
    github: "https://github.com",
  },
  {
    title: "InsightHub",
    description:
      "Real-time analytics dashboard for visualizing complex data metrics and generating insights.",
    icon: BarChart3,
    tags: ["Next.js", "Chart.js", "Python"],
    image: "/placeholder.png",
    github: "https://github.com",
  },
  {
    title: "AlgoArena",
    description:
      "Interactive DSA practice platform with competitive coding problems and code execution editor.",
    icon: TerminalSquare,
    tags: ["C++", "React", "Docker"],
    image: "/placeholder.png",
    github: "https://github.com",
    live: "https://example.com",
  },
];

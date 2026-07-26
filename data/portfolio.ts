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
  subtitles: [
    "Computer Science Student.",
    "Problem Solver.",
    "Tech Enthusiast.",
  ],
  heroTitle: "I build thoughtful web experiences with modern tools and clean architecture.",
  heroDescription:
    "I'm a computer science student crafting fast, accessible products, robust backend services, and polished interactive interfaces.",
  email: "hello@hardatt.dev",
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { id: "hero", label: "00. Home", href: "#hero" },
  { id: "about", label: "01. About", href: "#about" },
  { id: "services", label: "02. Services", href: "#services" },
  { id: "projects", label: "03. Projects", href: "#projects" },
  { id: "experience", label: "04. Experience", href: "#experience" },
  { id: "skills", label: "05. Skills", href: "#skills" },
];

export const EXPERIENCES = [
  {
    role: "Backend Intern",
    company: "Blink Analytics",
    period: "2025 - Present",
    description: "Built REST APIs, optimized database queries, and implemented caching.",
  },
  {
    role: "Open Source Contributor",
    company: "Dev Community",
    period: "2024 - 2025",
    description: "Contributed to open source developer tools and web libraries.",
  },
];

export const SKILLS = [
  { name: "C++", percentage: 92 },
  { name: "Python", percentage: 88 },
  { name: "React / Next.js", percentage: 90 },
  { name: "TypeScript", percentage: 85 },
  { name: "SQL & Databases", percentage: 86 },
  { name: "Node.js", percentage: 84 },
];

export const SERVICES = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Modern, responsive websites with Next.js, React, and Tailwind CSS.",
  },
  {
    icon: Database,
    title: "Backend Engineering",
    description: "Scalable APIs, authentication, and optimized database architectures.",
  },
  {
    icon: ChartColumn,
    title: "Data & Analytics",
    description: "Data visualization dashboards and data pipeline processing.",
  },
  {
    icon: Terminal,
    title: "Problem Solving",
    description: "Efficient algorithms, data structures, and clean software design.",
  },
];

export const PROJECTS = [
  {
    title: "DevConnect",
    description:
      "A platform for developers to connect, collaborate, share code snippets, and grow together.",
    icon: Code2,
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: "QueryCraft",
    description:
      "SQL query builder and visual optimizer that helps developers write and debug queries fast.",
    icon: Database,
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "InsightHub",
    description:
      "Real-time analytics dashboard for visualizing complex data metrics and generating insights.",
    icon: BarChart3,
    tags: ["Next.js", "Chart.js", "Python"],
  },
  {
    title: "AlgoArena",
    description:
      "Interactive DSA practice platform with competitive coding problems and code execution editor.",
    icon: TerminalSquare,
    tags: ["C++", "React", "Docker"],
  },
];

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
  email: "hello@hardatt.dev",
  resumeUrl:
    "https://drive.google.com/file/d/1p7jfctgM8An1lVM1pQrs1FmKOpGfoEOp/view",
  copyrightYear: 2026,
};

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

export type Experience = {
  role: string;
  company: string;
  logo: string;
  period?: string;
  location?: string;
  highlight: string;
  technologies?: string[];
  softSkills?: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    role: "Backend and Database Engineering Intern",
    company: "Blink Analytics",
    logo: "/blink_analytics.jpg",
    period: "May 2026 – July 2026",
    location: "Ahmedabad, Gujarat",
    highlight:
      "Built Serin Analytics with fuzzy search and observability tooling, reducing backend latency by 80% (500 ms to <100 ms).",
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
    logo: "/gdg.jpg",
    period: "Sep 2025 – Dec 2026",
    highlight:
      "Led cloud campaigns, hackathons, and workshops while mentoring 100+ students in DSA and interview preparation.",
    softSkills: [
      "Leadership",
      "Mentoring",
      "Event Coordination",
      "Technical Workshops",
    ],
  },
  {
    role: "Core Committee Member",
    company: "Computer Society of India, Nirma University",
    logo: "/csi.jpg",
    period: "Dec 2023 – Sep 2025",
    highlight:
      "Helped organize HackNUthon 6.0 with 1,200+ participants and led the Creatives Team across major campus events.",
    softSkills: [
      "Event Management",
      "Team Leadership",
      "Creative Direction",
      "Stakeholder Coordination",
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

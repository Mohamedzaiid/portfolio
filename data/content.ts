// Portfolio content data - Single source of truth for all content

export const personalInfo = {
  name: "MOHAMED ZAID",
  title: "AI Engineer",
  location: "Istanbul, Turkey",
  phone: "+905347890481",
  email: "mohamedzaid.officiall@gmail.com",
  linkedin: "https://linkedin.com/in/mohamed-zaid-7b52881b3",
  github: "https://github.com/Mohamedzaiid",
  resumePath: "/MOHAMED_ZAID_CV.pdf",
};

export const siteMetadata = {
  title: "Mohamed Zaid | AI Engineer & Full-Stack Engineer",
  description:
    "AI Engineer and Full-Stack Engineer building autonomous AI agents and complete products with Python, LangGraph, Temporal, Next.js and Node.js.",
  socialDescription:
    "Autonomous AI agents, LLM systems and full-stack products, engineered end to end.",
  keywords: [
    "AI Engineer",
    "Software Engineer",
    "Full-Stack Engineer",
    "AI Agents",
    "LLM",
    "LangGraph",
    "RAG",
    "Python",
    "Next.js",
    "Node.js",
    "Mohamed Zaid",
  ],
};

export const heroContent = {
  roles: [
    "AI Engineer",
    "Full-Stack Engineer",
    "Software Engineer",
    "AI Agents & LLMs",
  ],
  subheadline:
    "I engineer autonomous AI agents and the full products around them: LLM orchestration, backend, frontend and cloud, from architecture to production.",
};

export const techStack = [
  "Python",
  "LangGraph",
  "Temporal",
  "FastAPI",
  "MLflow",
  "MLX",
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "Redis",
  "Docker",
  "AWS",
  "Tailwind CSS",
];

export const highlights = [
  { value: "3+", label: "Years Experience" },
  { value: "8", label: "Projects Built" },
  { value: "20+", label: "Technologies" },
  { value: "3", label: "Languages Spoken" },
];

export const pillars = [
  {
    icon: "ai",
    title: "AI Engineering",
    description:
      "Autonomous agents that plan, use tools and finish the task, with LangGraph, Temporal, RAG, evaluation and human approval built in.",
  },
  {
    icon: "backend",
    title: "Backend Engineering",
    description:
      "Secure APIs and services in Python and Node.js with FastAPI and Express, backed by MongoDB and MySQL, running on Docker and AWS.",
  },
  {
    icon: "fullstack",
    title: "Full-Stack Products",
    description:
      "Complete products in React, Next.js and TypeScript, taken from the first architecture decision to a polished, responsive interface.",
  },
];

export const skills = {
  "AI & LLMs": [
    "LangGraph",
    "Temporal",
    "LLM Tool Calling",
    "RAG",
    "Embeddings",
    "Multi-Agent Systems",
    "LLM Evaluation",
    "MLflow",
    "Prompt Injection Defense",
    "Browser Automation",
    "MLX",
    "Llama 3.2",
  ],
  Backend: [
    "Python",
    "FastAPI",
    "Node.js",
    "Express.js",
    "Django",
    "RESTful APIs",
    "Authentication & Authorization",
    "MVC Architecture",
    "OOP",
    "Data Structures & Algorithms",
    "API Testing",
  ],
  Frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Redux",
    "Tailwind CSS",
    "Svelte",
    "HTML5",
    "CSS3",
    "Responsive Design",
  ],
  Databases: [
    "MongoDB",
    "Mongoose",
    "MySQL",
    "Redis",
    "Database Design & Optimization",
  ],
  "DevOps & Tools": [
    "Docker",
    "AWS",
    "CI/CD",
    "Git",
    "GitHub",
    "Stripe",
    "Shopify API Integration",
  ],
  Languages: ["Arabic (Native)", "English (Fluent)", "Turkish (Intermediate)"],
};

export interface ExperienceRole {
  title: string;
  period: string;
  bullets: string[];
}

export interface ExperienceEntry {
  organization: string;
  detail: string;
  roles: ExperienceRole[];
}

export const experience: ExperienceEntry[] = [
  {
    organization: "Autonomous AI Agent",
    detail: "Founder, self-employed",
    roles: [
      {
        title: "AI Engineer",
        period: "Sep 2026 — Present",
        bullets: [
          "Architected an agent that plans, uses tools, drives a browser and finishes real work for people through chat",
          "Built it in Python with LangGraph and Temporal, so long tasks survive crashes and continue exactly where they stopped",
          "Gave the LLM real hands: tool calling, PDF and Excel handling, and browser automation for websites that have no API",
          "Engineered safety into every step: user approval before any final action, retries designed to never repeat a completed one, and protection against prompt injection",
          "Built LLM evaluation and tracing with MLflow to measure quality and catch mistakes before release",
          "Built a separate RAG project (embeddings and retrieval), so answers come from real documents instead of guesses",
        ],
      },
    ],
  },
  {
    organization: "AI-Powered Invoicing Platform",
    detail: "Co-founded company",
    roles: [
      {
        title: "Full-Stack Engineer & Co-Founder",
        period: "Jan 2025 — Present",
        bullets: [
          "Lead engineering end to end: product, architecture, backend, frontend and cloud",
          "Designed the AI agent at the heart of the product: one plain sentence in, a complete invoice draft out",
          "Built the full web app in React, Next.js and TypeScript: dashboard, invoices, customers and onboarding",
          "Engineered the backend in Node.js and Python (FastAPI) with MongoDB and MySQL, using Docker and AWS",
          "Built human approval into the flow, so the AI does the work and the user always has the final say",
          "Set the roadmap, lead a frontend developer and turn real needs into shipped features",
        ],
      },
    ],
  },
  {
    organization: "AI-Powered Travel Ecosystem",
    detail: "Independent platform, self-employed",
    roles: [
      {
        title: "Full-Stack AI Engineer",
        period: "Jan 2024 — May 2025",
        bullets: [
          "Built an AI travel assistant on a multi-agent FastAPI backend, with specialised personas for cultural guidance and safety-risk advice",
          "Ran Llama 3.2 3B on-device on Apple Silicon with MLX and 4-bit quantization, cutting latency and keeping user data private",
          "Put an AI travel concierge inside chat and search to help travellers find the right tour or shape a custom trip",
          "Engineered the Node.js, Express and MongoDB API behind tours, bookings, reviews and users, with JWT auth and role-based access",
          "Built the full Next.js frontend with interactive maps, user accounts and an admin dashboard with analytics",
          "Integrated Stripe payments end to end, from checkout to webhook-confirmed bookings",
        ],
      },
    ],
  },
  {
    organization: "Rooteplus",
    detail: "Istanbul, Turkey",
    roles: [
      {
        title: "Full-Stack Engineer (Internship)",
        period: "Jul 2024 — Sep 2024",
        bullets: [
          "Developed responsive web apps with modern frameworks alongside senior engineers",
          "Improved performance by optimizing code and troubleshooting issues",
          "Took part in code reviews, testing, debugging and documentation",
        ],
      },
    ],
  },
  {
    organization: "Freelance",
    detail: "Self-employed and on Fiverr",
    roles: [
      {
        title: "Software Engineer",
        period: "Nov 2023 — Present",
        bullets: [
          "Independent software engineering for clients, including through Fiverr since March 2024",
        ],
      },
    ],
  },
];

export const education = {
  degree: "Bachelor of Computer Engineering",
  university: "Bandırma Onyedi Eylül University",
  courses: [
    "SQL Mastery Course",
    "Ultimate React Series",
    "Ultimate Next.js Series",
    "The Complete Node.js Course",
  ],
};

export interface ProjectLink {
  label: string;
  href: string;
  kind: "code" | "demo";
}

export interface Project {
  id: string;
  title: string;
  type: string;
  value: string;
  features: string[];
  stack: string[];
  /** Public links only. An empty list marks the project's code as private. */
  links: ProjectLink[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "autonomous-ai-agent",
    title: "Autonomous AI Agent",
    type: "AI Agent",
    value:
      "An agent that gets real work done through chat: it plans, uses tools, drives a browser and finishes the task.",
    features: [
      "Crash-safe long tasks that continue exactly where they stopped",
      "Tool calling, PDF and Excel handling, and browser automation",
      "Human approval, prompt-injection protection and LLM evaluation",
    ],
    stack: ["Python", "LangGraph", "Temporal", "MLflow", "LLM Tool Calling"],
    links: [],
    featured: true,
  },
  {
    id: "ai-invoicing-platform",
    title: "AI-Powered Invoicing Platform",
    type: "AI Product",
    value:
      "A co-founded product where one plain sentence becomes a complete invoice draft, ready for the user's approval.",
    features: [
      "AI agent at the core, with the final say always left to the user",
      "Full web app: dashboard, invoices, customers and onboarding",
      "Responsive interface with light and dark modes",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Node.js",
      "MongoDB",
      "MySQL",
      "Docker",
      "AWS",
    ],
    links: [],
    featured: true,
  },
  {
    id: "ai-travel-ecosystem",
    title: "AI-Powered Travel Ecosystem",
    type: "Full-Stack AI",
    value:
      "A travel platform where people discover tours, plan trips with an AI concierge, book and pay.",
    features: [
      "AI concierge in chat and search that helps shape a custom trip",
      "Stripe bookings, interactive maps and an admin dashboard",
      "JWT auth, role-based access, rate limiting and input protection",
    ],
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "OpenAI SDK",
      "Stripe",
      "React-Leaflet",
      "Tailwind CSS",
    ],
    links: [
      {
        label: "Backend",
        href: "https://github.com/Mohamedzaiid/ai-travel-ecosystem-backend",
        kind: "code",
      },
      {
        label: "Frontend",
        href: "https://github.com/Mohamedzaiid/ai-travel-ecosystem-frontend",
        kind: "code",
      },
    ],
    featured: true,
  },
  {
    id: "code-generator-ai",
    title: "Code Generator AI",
    type: "AI Tool",
    value:
      "A chat app that turns a prompt into clean, formatted code with a short explanation.",
    features: [
      "LLM backend with prompt validation and clear error handling",
      "Chat interface with formatted code blocks and copy to clipboard",
      "Separate Express API and Svelte frontend",
    ],
    stack: ["Svelte", "Node.js", "Express.js", "OpenAI SDK", "Tailwind CSS"],
    links: [
      {
        label: "Backend",
        href: "https://github.com/Mohamedzaiid/code-generator-ai",
        kind: "code",
      },
      {
        label: "Frontend",
        href: "https://github.com/Mohamedzaiid/code-generator-ai-frontend",
        kind: "code",
      },
    ],
    featured: true,
  },
  {
    id: "react-food-app",
    title: "React Food App",
    type: "Full-Stack",
    value: "A food ordering app, from browsing the menu to placing the order.",
    features: [
      "Menu, cart and checkout with validated customer details",
      "Cart state managed with Context and useReducer",
      "Express API that serves meals and stores orders",
    ],
    stack: ["React.js", "Context API", "Node.js", "Express.js", "Vite"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Mohamedzaiid/ReactFoodApp",
        kind: "code",
      },
    ],
    featured: true,
  },
  {
    id: "quiz-app",
    title: "Quiz App",
    type: "Frontend",
    value: "An interactive quiz with a timer, instant feedback and scoring.",
    features: [
      "Timed questions that move on automatically",
      "Instant feedback after each answer",
      "Final summary with correct, wrong and skipped shares",
    ],
    stack: ["React.js", "JavaScript", "CSS", "Vite"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Mohamedzaiid/quiz-app-react",
        kind: "code",
      },
    ],
    featured: true,
  },
  {
    id: "small-shop",
    title: "Small Shop",
    type: "Frontend",
    value: "A lightweight storefront focused on clean state management.",
    features: [
      "Product listing and cart",
      "Shared cart state with the Context API",
      "Small, focused components",
    ],
    stack: ["React.js", "Context API", "JavaScript", "CSS", "Vite"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Mohamedzaiid/small-shop-using-contextApi",
        kind: "code",
      },
    ],
    featured: false,
  },
];

export const footerContent = {
  tagline: "Let's build AI products that get real work done.",
};

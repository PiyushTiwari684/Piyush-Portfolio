export const DATA = {
  name: "Piyush Tiwari",
  initials: "PT",
  url: "https://piyushtiwari.dev",
  location: "Delhi NCR, India",
  locationLink: "https://www.google.com/maps/place/Delhi+NCR",
  description: "I build scalable web apps and AI-powered products.",
  summary:
    "I'm a Full Stack Developer based in Delhi NCR, currently building Reboo8 — an AI-powered B2B candidate evaluation platform. I specialize in building production-grade web applications end-to-end, from database schema design to deploying on GCP. I enjoy solving real problems with clean architecture and integrating cutting-edge AI into practical workflows.",
  avatarUrl: "/images/piyush-avatar.jpg",
  resumeUrl: "/resume/Piyush_Tiwari_Resume_2026.pdf",

  navbar: [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ],

  contact: {
    email: "tiwaripiyush89555@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/PiyushTiwari684",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/piyushtiwari0101/",
      },
    },
  },

  roles: [
    "Full Stack Developer",
    "Backend Developer",
    "Frontend Developer",
  ],

  badges: [
    { emoji: "🏢", label: "Currently at", value: "Reboo8" },
    { emoji: "📍", label: "Based in", value: "Delhi NCR, India" },
    { emoji: "✅", label: "Open to", value: "Remote / Relocate" },
  ],

  work: [
    {
      company: "Reboo8",
      href: "https://evalsystem-frontend-396641227373.asia-south1.run.app",
      badges: ["Full Time", "On-site"],
      location: "Delhi, India",
      title: "Full Stack Developer",
      logoUrl: "/images/reboo8-logo.png",
      start: "September 2025",
      end: "Present",
      description: [
        "Built complete ClientPortal — multi-tenant B2B admin dashboard with candidate pipeline management, billing plans (Starter/Growth/Enterprise), support ticketing, real-time notifications, and embeddable job widget",
        "Engineered AI-powered assessment and interview modules integrating Groq (LLaMA) for candidate scoring and Vapi for end-to-end voice AI interview sessions",
        "Implemented KYC verification pipeline using Perfios with Aadhaar and PAN — a third-party enterprise-grade identity verification integration",
        "Built workforce scheduling feature to manage candidate and interviewer availability across the platform",
        "Designed 504-line multi-model Prisma schema on shared Supabase PostgreSQL with pgbouncer connection pooling (connection_limit=15)",
      ],
    },
    {
      company: "Tappd",
      href: "#",
      badges: ["Internship", "Remote"],
      location: "Remote",
      title: "Backend Developer Intern",
      logoUrl: "/images/tappd-logo.png",
      start: "July 2025",
      end: "September 2025",
      description: [
        "Built RESTful backend APIs in Node.js for core social discovery features of a social connection platform",
        "Collaborated with frontend team on API design using Figma for design reference and FigJam for brainstorming sessions",
      ],
    },
  ],

  education: [
    {
      school: "Maharaja Agrasen Institute of Technology (MAIT)",
      href: "https://mait.ac.in",
      degree: "B.Tech in Electrical & Electronics Engineering",
      logoUrl: "/images/mait-logo.png",
      start: "2021",
      end: "2025",
    },
  ],

  projects: [
    {
      title: "Project Cursor — AI Collaborative IDE",
      href: "https://github.com/PiyushTiwari684/Ai_Chat_App",
      dates: "2024",
      active: true,
      description:
        "A real-time collaborative development platform where multiple users write and execute code simultaneously in the browser. Features Google Gemini AI assistance, live code execution via WebContainer API, and real-time sync powered by Socket.io and Redis.",
      technologies: [
        "React",
        "Node.js",
        "Socket.io",
        "Redis",
        "Google Gemini",
        "WebContainer API",
        "MongoDB",
        "Express.js",
        "JWT",
      ],
      links: [
        { type: "GitHub", href: "https://github.com/PiyushTiwari684/Ai_Chat_App" },
      ],
      image: "/images/projects/cursor-preview.png",
    },
    {
      title: "CareerRise — Full Stack Job Portal",
      href: "https://github.com/PiyushTiwari684/Career_app",
      dates: "2024",
      active: true,
      description:
        "A full-stack MERN job portal with dual roles — job seekers can search, filter and apply while recruiters post and manage listings. Features Redux state management, Cloudinary image uploads, and JWT authentication.",
      technologies: [
        "React",
        "Redux Toolkit",
        "Node.js",
        "MongoDB",
        "Cloudinary",
        "JWT",
        "shadcn/ui",
        "Tailwind CSS",
        "Express.js",
        "Framer Motion",
      ],
      links: [
        { type: "GitHub", href: "https://github.com/PiyushTiwari684/Career_app" },
      ],
      image: "/images/projects/careerrise-preview.png",
    },
    {
      title: "ClientPortal — B2B Admin Dashboard",
      href: "https://clientportal-frontend-396641227373.asia-south1.run.app",
      dates: "2025",
      active: true,
      description:
        "A multi-tenant B2B admin dashboard where enterprise clients manage their entire hiring pipeline — job opportunities, candidate tracking, billing plans, support tickets, and real-time notifications. Built and shipped solo from research to production.",
      technologies: [
        "React 19",
        "Node.js",
        "Prisma ORM",
        "PostgreSQL",
        "TanStack Query",
        "Radix UI",
        "Socket.io",
        "Tailwind CSS",
        "Express.js",
        "Supabase",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://clientportal-frontend-396641227373.asia-south1.run.app",
        },
      ],
      image: "/images/projects/clientportal-preview.png",
    },
  ],

  skills: {
    frontend: [
      "React",
      "Vite",
      "React Router",
      "Redux Toolkit",
      "TanStack Query",
      "Tailwind CSS",
      "Radix UI",
      "shadcn/ui",
      "Framer Motion",
      "Socket.io-client",
    ],
    backendAndAI: [
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "JWT",
      "Groq (LLaMA)",
      "Vapi",
      "AssemblyAI",
      "Google Gemini",
      "Cloudinary",
      "SendGrid",
      "Supabase",
    ],
    tools: [
      "VS Code",
      "GitHub",
      "Figma",
      "Notion",
      "Postman",
      "Claude",
      "Docker",
      "GCP",
    ],
  },
};

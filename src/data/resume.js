export const DATA = {
  name: "Piyush Tiwari",
  initials: "PT",
  url: "https://piyushtiwari.dev",
  location: "Delhi NCR, India",
  locationLink: "https://www.google.com/maps/place/Delhi+NCR",
  description: "I build scalable web apps and ship AI-powered products.",
  summary:
    "I'm a Full Stack Developer based in Delhi NCR, currently building Reboo8 — a live AI-powered hiring platform used by real clients. I work across the full stack, from designing database schemas to shipping frontend features. I enjoy figuring out the right way to build something before writing a single line of code — which means a lot of research, a few whiteboards, and always asking why before how.",
  avatarUrl: "/images/piyush-avatar.jpg",
  resumeUrl: "https://drive.google.com/file/d/1NDfBgoIf48H62zBbrx_XOjFphtJjm4UR/view?usp=sharing",

  navbar: [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ],

  contact: {
    email: "work.piyushtiwari@gmail.com",
    phone: "+91 75660 81799",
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
      location: "Delhi NCR, India",
      title: "Full Stack Developer",
      logoUrl: "/images/reboo8-logo.png",
      start: "Sep 2025",
      end: "Present",
      description: [
        "Built the complete Reboo8 ClientPortal from scratch — a B2B admin dashboard where enterprise clients manage job opportunities, track candidates, handle billing plans (Starter / Growth / Enterprise), and get real-time notifications",
        "Built AI-powered assessment and interview modules using Groq (LLaMA) for candidate scoring and Vapi for end-to-end voice AI interviews",
        "Researched and compared 8-10 KYC providers and integrated Perfios for Aadhaar and PAN verification, selecting it for its superior API support and reliability",
        "Built a workforce scheduling system with dual agent scoring — Badge Score (daily QA-based quality) and Reliability Score (punctuality and consistency) — with priority slot booking and automated surge pricing for SLA fulfilment",
        "Built browser-level proctoring including fullscreen enforcement, tab-switch detection, violation counting, and continuous face verification",
      ],
    },
    {
      company: "Tappd",
      href: "#",
      badges: ["Internship", "Remote"],
      location: "Remote",
      title: "Backend Developer Intern",
      logoUrl: "/images/tappd-logo.png",
      start: "Jul 2025",
      end: "Sep 2025",
      description: [
        "Built RESTful backend APIs in Node.js for core social discovery features of the platform",
        "Collaborated with frontend and design team on API design using Figma for design reference and Excalidraw for brainstorming sessions",
        "Worked with the design team to finalise the Lo-Fi and Hi-Fi designs of the application",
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
      title: "Reboo8 EvaluationSystem — AI Candidate Evaluation Platform",
      href: "https://evalsystem-frontend-396641227373.asia-south1.run.app",
      dates: "2025",
      active: true,
      description:
        "An end-to-end AI-powered candidate evaluation platform. Candidates upload a resume, go through a proctored written assessment with AI-generated questions, and then a live AI voice interview — all in one flow. The system produces a complete score report with dimensional feedback.",
      technologies: [
        "Node.js",
        "Express",
        "Prisma",
        "PostgreSQL",
        "Groq (LLaMA)",
        "Vapi",
        "face-api.js",
        "React",
        "Socket.io",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://evalsystem-frontend-396641227373.asia-south1.run.app",
        },
      ],
      image: "/images/projects/EvaluationSystem.png",
    },
    {
      title: "Project Cursor — AI Collaborative IDE",
      href: "https://github.com/PiyushTiwari684/Ai_Chat_App",
      dates: "2024",
      active: true,
      description:
        "A real-time collaborative coding platform where multiple users can write and run code together in the browser. Powered by Google Gemini AI for assistance and WebContainer API for live code execution — no server needed to run code.",
      technologies: [
        "React",
        "Node.js",
        "Socket.io",
        "Redis",
        "Google Gemini",
        "WebContainer API",
        "MongoDB",
        "JWT",
      ],
      links: [
        { type: "GitHub", href: "https://github.com/PiyushTiwari684/Ai_Chat_App" },
      ],
      image: "/images/projects/AichatApp.png",
    },
    {
      title: "CareerRise — Full Stack Job Portal",
      href: "https://github.com/PiyushTiwari684/Career_app",
      dates: "2024",
      active: true,
      description:
        "A full-stack job portal with two roles — recruiters post jobs and manage applicants, candidates search, apply, and track their applications. Built with MERN stack, JWT auth via httpOnly cookies, Redux Persist, and Cloudinary for file storage.",
      technologies: [
        "React",
        "Redux Toolkit",
        "Node.js",
        "MongoDB",
        "Cloudinary",
        "JWT",
        "shadcn/ui",
        "Tailwind CSS",
      ],
      links: [
        { type: "GitHub", href: "https://github.com/PiyushTiwari684/Career_app" },
      ],
      image: "/images/projects/careerrise-preview.png",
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
      "Socket.io",
    ],
    backendAndAI: [
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "MongoDB",
      "JWT",
      "bcrypt",
      "Multer",
      "Socket.io",
      "Groq (LLaMA)",
      "Vapi",
      "AssemblyAI",
      "Google Gemini",
      "Perfios (KYC)",
      "Supabase",
      "SendGrid",
    ],
    tools: [
      "Git",
      "GitHub",
      "Figma",
      "Excalidraw",
      "Postman",
      "Notion",
      "VS Code",
      "Docker",
      "GCP",
      "Claude",
    ],
  },
};

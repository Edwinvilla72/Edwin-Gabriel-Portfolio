import financeLogin from "../../assets/optimized/finance-tracker_login.webp";
// fitgame images
import fitgame_dashboard from "../../assets/optimized/Fitgame_Dashboard.webp";
import fitgame_login from "../../assets/optimized/Fitgame_Login.webp";
import fitgame_weekly from "../../assets/optimized/Fitgame_Weekly.webp";
// personal portfolio images
import personalPortfolio_projects from "../../assets/optimized/Personal-Portfolio_projects.webp";
import personalPortfolio_menu from "../../assets/optimized/Personal-Portfolio_menu.webp";
// Intelligent Browser Agent images
import intelligentBrowserAgents_dashboard from "../../assets/optimized/Intelligent-Browser-Agents_dashboard.webp";
// SHADE images
import shade_dashboard from "../../assets/optimized/SHADE_Dashboard.webp";
// Oltre Foundry images
import oltre_dashboard from "../../assets/optimized/Oltre-Foundry.webp"
// knw images
import knw_logo from "../../assets/optimized/knw_logo.webp"
import knw_eventReport from "../../assets/optimized/knw_event-report.webp"

export type ProjectCategory = "academic" | "personal" | "professional";
export type ProjectVisual = "abstract" | "image";

export type ProjectMedia = {
  src: string;
  alt: string;
};

export type ProjectLink = {
  href: string;
  label: string;
};

export type ProjectEntry = {
  slug: string;
  name: string;
  category: ProjectCategory;
  visual: ProjectVisual;
  accent: string;
  visualLabel: string;
  type: string;
  timeline: string;
  role?: string;
  responsibilities?: string[];
  description: string;
  stack: string[];
  gallery?: ProjectMedia[];
  projectLinks?: ProjectLink[];
};

export const categoryLabels: Record<ProjectCategory, string> = {
  academic: "Academic",
  personal: "Personal",
  professional: "Professional"
};

export const projects: ProjectEntry[] = [
  {
    slug: "intelligent-browser-agents",
    name: "Intelligent Browser Agents",
    category: "academic",
    visual: "abstract",
    accent: "#6fd0ff",
    visualLabel: "Browser automation",
    type: "Senior Design / Full Stack",
    timeline: "2025 - 2026",
    role: "Project Manager",
    responsibilities: [
      "Project Manager",
      "Full Stack Developer",
      "UI/UX Designer",
      "Execution Agent Developer"
    ],
    description:
      "Multi-agent browser automation platform that turns natural-language requests into guided web execution.",
    stack: ["React", "FastAPI", "Playwright", "LangGraph"],
    gallery: [
      { src: intelligentBrowserAgents_dashboard, alt: "Intelligent Browser Agents Dashboard Page" },
    ],
    projectLinks: [
      {
        href: "https://browseragents.net",
        label: "Live site"
      },
      {
        href: "https://github.com/Intelligent-Browser-Agents/Intelligent-Browser-Agents",
        label: "GitHub"
      }
    ]
  },
  {
    slug: "shade",
    name: "SHADE",
    category: "professional",
    visual: "abstract",
    accent: "#52dbc2",
    visualLabel: "Synthetic traffic",
    type: "AI / Security",
    timeline: "2025 - 2026",
    description:
      "Simulated Human Agents for Defense Emulation. Cyber-defense simulation platform focused on generating more realistic human-like activity for security testing.",
    stack: ["Python", "Agents", "Simulation"],
    gallery: [
      { src: shade_dashboard, alt: "Dashboard screen for project SHADE" },
    ]
  },
  {
    slug: "oltrefoundry",
    name: "Oltre Foundry",
    category: "professional",
    visual: "abstract",
    accent: "#5e1657",
    visualLabel: "Cyber Range Toolsuite",
    type: "Security and Simulation",
    timeline: "2026",
    description:
      "A toolsuite made with cyber range organizations in mind. Includes tools like SHADE and others.",
    stack: ["Python", "Agents", "Simulation"],
    gallery: [
      { src: oltre_dashboard, alt: "Dashboard screen for Oltre Foundry" },
    ]
  },
  {
    slug: "knw",
    name: "knw.",
    category: "professional",
    visual: "abstract",
    accent: "#ffb087",
    visualLabel: "Audience signals",
    type: "Analytics / Full Stack",
    timeline: "2026 - Present",
    description:
      "Live-event analytics platform that turns audience attention and emotion signals into usable operator dashboards.",
    stack: ["TypeScript", "AWS", "Next.js", "React", "Tailwind"],
    gallery: [
      { src: knw_logo, alt: "knw. Logo" },
      { src: knw_eventReport, alt: "knw event report page." },
    ],
    projectLinks: [
      {
        href: "https://knw.net/en",
        label: "Website"
      }
    ]
  },
  {
    slug: "fitgame",
    name: "FitGame",
    category: "personal",
    visual: "image",
    accent: "#62c3ff",
    visualLabel: "Gamified health",
    type: "Product / Mobile-style concept",
    timeline: "2024",
    description:
      "Fitness tracking concept that uses game-inspired progress loops to make consistency easier to maintain.",
    stack: ["Product Design", "UX", "Game Loops"],
    gallery: [
      { src: fitgame_login, alt: "FitGame login screen" },
      { src: fitgame_dashboard, alt: "FitGame dashboard screen" },
      { src: fitgame_weekly, alt: "FitGame weekly progress screen" }
    ]
  },
  {
    slug: "icloud-file-downloader",
    name: "iCloud File Downloader",
    category: "personal",
    visual: "abstract",
    accent: "#8ea8ff",
    visualLabel: "File transfer",
    type: "Utility / Personal",
    timeline: "Recent build",
    description:
      "Utility for downloading iCloud files directly to a chosen local directory through a simplified workflow.",
    stack: ["Automation", "File Management", "iCloud"],
    projectLinks: [
      {
        href: "https://github.com/Edwinvilla72/iCloud-File-Downloader",
        label: "GitHub"
      }
    ]
  },
  {
    slug: "finance-tracker",
    name: "FamFin",
    gallery: [{ src: financeLogin, alt: "Finance tracker sign-in screen" }],
    category: "personal",
    visual: "abstract",
    accent: "#78d59b",
    visualLabel: "Financial planning",
    type: "Full Stack / Personal",
    timeline: "Recent build",
    description:
      "Personal finance planning app for tracking balances, scheduled transactions, debts, paychecks, and savings goals.",
    stack: ["React", "TypeScript", "Supabase", "Postgres"],
    projectLinks: [
      {
        href: "https://famfinapp.vercel.app",
        label: "Website"
      },
      {
        href: "https://github.com/Edwinvilla72/Finance-Tracker",
        label: "GitHub"
      }
    ]
  },
  {
    slug: "first-portfolio-website",
    name: "My First Portfolio Website",
    category: "personal",
    visual: "abstract",
    accent: "#ff9a87",
    visualLabel: "Early portfolio",
    type: "Frontend / Personal",
    timeline: "Earlier build",
    description:
      "My first portfolio site, built as an earlier version of how I presented my work online (outdated but still up if you'd like to visit).",
    stack: ["HTML", "CSS", "JavaScript"],
    projectLinks: [
      {
        href: "https://edwinvilla72.github.io",
        label: "Website"
      }
    ]
  },
  {
    slug: "updated-personal-portfolio",
    name: "My Portfolio Website",
    category: "personal",
    visual: "image",
    accent: "#83dbff",
    visualLabel: "Nintendo-inspired UI",
    type: "Frontend / Personal",
    timeline: "2025 - Present",
    description:
      "My personal site, from a Wii-inspired channel menu to a horizontal story with a console-style project library.",
    stack: ["React", "TypeScript", "GSAP", "CSS"],
    gallery: [
      { src: personalPortfolio_projects, alt: "Previous portfolio project catalogue" },
      { src: personalPortfolio_menu, alt: "Previous portfolio home menu" },
    ],
    projectLinks: [
      {
        href: "https://edwingabriel.com",
        label: "Portfolio"
      }
    ]
  }
];

// slug headers for projects
export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

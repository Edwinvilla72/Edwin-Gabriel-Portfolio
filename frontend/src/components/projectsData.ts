// Square menu artwork is independent of the order of screenshots in each gallery.
import agentsIcon from "../../assets/images/Projects/IntelligentBrowserAgents/menu.webp";
import knwIcon from "../../assets/images/Projects/KNW/knw-icon.png";
import savvyIcon from "../../assets/images/Projects/Savvy/menu.svg";
import oasimIcon from "../../assets/images/Projects/OASim/menu.svg";
import financeIcon from "../../assets/images/Projects/FamFinApp/menu.svg";
import shadeIcon from "../../assets/optimized/shade-cover.webp";
import oltreIcon from "../../assets/images/Projects/OltreFoundry/menu.svg";
import fitopiaIcon from "../../assets/optimized/fitopia-cover.webp";
import cloudIcon from "../../assets/images/Projects/iCloudFileDownloader/menu.svg";
import firstIcon from "../../assets/images/Projects/FirstPortfolio/menu.svg";
import portfolioIcon from "../../assets/images/Projects/Portfolio/menu.svg";

import agentsDark from "../../assets/images/Projects/IntelligentBrowserAgents/chat-dark.png";
import agentsLight from "../../assets/images/Projects/IntelligentBrowserAgents/chat-light.png";
import agentsRun from "../../assets/images/Projects/IntelligentBrowserAgents/image.png";
import agentsDemo from "../../assets/images/Projects/IntelligentBrowserAgents/under-construction.png";
import knwPlayback from "../../assets/images/Projects/KNW/playback.png";
import savvy from "../../assets/images/Projects/Savvy/savvy.webp";
import savvyComputer from "../../assets/optimized/savvy-computer.webp";
import savvyReport from "../../assets/images/Projects/Savvy/event-report.png";
import financeCalendar from "../../assets/images/Projects/FamFinApp/calendar.png";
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
import knw_eventReport from "../../assets/optimized/knw_event-report.webp"

export type ProjectCategory = "academic" | "personal" | "professional";
export type ProjectVisual = "abstract" | "image";

export type ProjectMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectLink = {
  href: string;
  label: string;
};

export type ProjectEntry = {
  slug: string;
  cover: string;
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
    cover: agentsIcon,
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
      { src: agentsDark, width: 2342, height: 1244, alt: "Task composer and live browser in dark mode" },
      { src: agentsLight, width: 2344, height: 1253, alt: "The same workspace in light mode" },
      { src: agentsRun, width: 2333, height: 1233, alt: "Task history and execution status during an agent run" },
      { src: agentsDemo, width: 1529, height: 1225, alt: "Interactive demo asking for approval before submitting an application" },
      { src: intelligentBrowserAgents_dashboard, width: 1600, height: 875, alt: "Earlier dashboard with a live agent view and task history" },
    ],
    projectLinks: [
      {
        href: "https://browseragents.net",
        label: "Live site"
        // href: "https://browseragents.net",
        href: "http://intelligentbrowseragents.com", //! UPDATE WHEN HTTPS IS ENABLED!!
        label: "Check it out!"
      },
      {
        href: "https://github.com/Intelligent-Browser-Agents/Intelligent-Browser-Agents",
        label: "GitHub"
      }
    ]
  },
  {
    slug: "knw",
    cover: knwIcon,
    name: "knw.",
    category: "professional",
    visual: "abstract",
    accent: "#2866ec",
    visualLabel: "Audience signals",
    type: "Analytics / Full Stack",
    timeline: "2026 - Present",
    description:
      "Live audience analytics for event teams. Operators can match changes in engagement to the moment on stage and compare sessions afterward.",
    stack: ["TypeScript", "AWS", "Next.js", "React", "Tailwind"],
    gallery: [
      { src: knwPlayback, width: 971, height: 875, alt: "Video playback synchronized with audience engagement and reactions" },
      { src: knw_eventReport, width: 1600, height: 1140, alt: "Event report showing trends and audience demographics" },
    ],
    projectLinks: [
      {
        href: "https://knw.net/",
        label: "Website"
      }
    ]
  },
  {
    slug: "savvy",
    cover: savvyIcon,
    name: "Savvy",
    category: "professional",
    visual: "abstract",
    accent: "#ffce29",
    visualLabel: "Audience intelligence",
    type: "Live events / Audience intelligence",
    timeline: "Deployed",
    role: "Lead Software Engineer",
    description: "I led Savvy from prototype to client deployment, designing the software architecture and choosing the hardware that tracks individual engagement across live events.",
    stack: ["System architecture", "Hardware selection", "Live analytics"],
    gallery: [
      { src: savvyComputer, width: 640, height: 360, alt: "Savvy running on a laptop during a live session" },
      { src: savvyReport, width: 2004, height: 1219, alt: "Event report with engagement trends and individual reactions" },
      { src: savvy, width: 1320, height: 2682, alt: "Savvy mobile stream and audience view before an event" }
    ],
    projectLinks: [{ href: "https://savvy.knw.net/", label: "Explore Savvy" }]
  },
  {
    slug: "oasim",
    cover: oasimIcon,
    name: "OASim",
    category: "personal",
    visual: "abstract",
    accent: "#00d936",
    visualLabel: "Assessment practice",
    type: "Developer tools",
    role: "Lead Software Engineer · Solo project",
    timeline: "In development",
    description: "A place to practice software engineering assessments. Read a problem, write a JavaScript solution and run the tests directly in the browser.",
    stack: ["JavaScript"],
    projectLinks: [
      { href: "https://oasim.org/demo", label: "Try a problem" },
      { href: "https://oasim.org/", label: "Visit OASim" }
    ]
  },
  {
    slug: "finance-tracker",
    cover: financeIcon,
    name: "FamFinApp",
    gallery: [
      { src: financeCalendar, width: 1698, height: 1077, alt: "Cash flow calendar with paydays, bills and upcoming transactions" },
      { src: financeLogin, width: 1600, height: 881, alt: "FamFinApp sign-in screen" }
    ],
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
    slug: "shade",
    cover: shadeIcon,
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
      { src: shade_dashboard, width: 544, height: 363, alt: "Dashboard screen for project SHADE" },
    ]
  },
  {
    slug: "oltrefoundry",
    cover: oltreIcon,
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
      { src: oltre_dashboard, width: 1600, height: 810, alt: "Dashboard screen for Oltre Foundry" },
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
        href: "https://knw.net",
        label: "Website"
      }
    ]
  },
  {
    slug: "fitgame",
    cover: fitopiaIcon,
    name: "Fitopia",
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
      { src: fitgame_login, width: 1600, height: 807, alt: "Fitopia login screen" },
      { src: fitgame_dashboard, width: 1600, height: 900, alt: "Fitopia dashboard screen" },
      { src: fitgame_weekly, width: 1600, height: 807, alt: "Fitopia weekly progress screen" }
    ]
  },
  {
    slug: "icloud-file-downloader",
    cover: cloudIcon,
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
    slug: "first-portfolio-website",
    cover: firstIcon,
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
    cover: portfolioIcon,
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
      { src: personalPortfolio_projects, width: 1600, height: 870, alt: "Previous portfolio project catalogue" },
      { src: personalPortfolio_menu, width: 1600, height: 875, alt: "Previous portfolio home menu" },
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

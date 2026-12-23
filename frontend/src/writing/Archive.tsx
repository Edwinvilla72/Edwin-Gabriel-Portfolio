import React from 'react'
import { Link } from 'react-router-dom'
import { Frame } from './Frame'
import { headshot, resume } from '../portfolio/profile'
// -- skills --
// languages
import c_logo from "../../assets/images/Skills/languages/C_Logo.png";
import python_logo from "../../assets/images/Skills/languages/Python_Logo.png";
import ts_logo from "../../assets/images/Skills/languages/Typescript_Logo.png";
import js_logo from "../../assets/images/Skills/languages/Javascript_Logo.png";
import java_logo from "../../assets/images/Skills/languages/Java_Logo.png";
import cpp_logo from "../../assets/images/Skills/languages/C++_Logo.png";
import sql_logo from "../../assets/images/Skills/languages/Sql_Logo.png";
import php_logo from "../../assets/images/Skills/languages/Php_Logo.png";
import html_css_logo from "../../assets/images/Skills/languages/HTML_CSS_Logo.png";

// frameworks
import react_logo from "../../assets/images/Skills/frameworks/React_logo.png";
import vite_logo from "../../assets/images/Skills/frameworks/Vite_Logo.png";
import fastapi_logo from "../../assets/images/Skills/frameworks/fastapi_logo.png";
import nodejs_logo from "../../assets/images/Skills/frameworks/nodejs_logo.webp";
import nextjs_logo from "../../assets/images/Skills/frameworks/nextjs_logo.png";
import tailwind_logo from "../../assets/images/Skills/frameworks/Tailwind_logo.png";
import rest_api_logo from "../../assets/images/Skills/frameworks/rest-api.png";

// tools
import aws_logo from "../../assets/images/Skills/tools/aws.png";
import docker_logo from "../../assets/images/Skills/tools/docker.png";
import git_logo from "../../assets/images/Skills/tools/git.png";
import github_logo from "../../assets/images/Skills/tools/github.svg";
import linux_logo from "../../assets/images/Skills/tools/linux.gif";
import mongodb_logo from "../../assets/images/Skills/tools/mongodb.png";
import dynamodb_logo from "../../assets/images/Skills/tools/DynamoDB.png";
import cicd_logo from "../../assets/images/Skills/tools/CICD.webp";
import openai_logo from "../../assets/images/Skills/tools/openai.png";
import sam_logo from "../../assets/images/Skills/tools/sam.svg";
import manager_logo from "../../assets/images/Skills/tools/manager.png";

type DashboardProject = {
  name: string;
  type: string;
  summary: string;
  route?: string;
  githubUrl: string;
  accent: string;
};

type SkillItem = {
  name: string;
  image?: string;
  imageAlt?: string;
};

type SkillGroup = {
  title: string;
  items: SkillItem[];
};

const emailAddress = "edwin.villa2@icloud.com";
const githubUrl = "https://github.com/Edwinvilla72";
const portfolioRepo = "https://github.com/Edwinvilla72/Edwin-Gabriel-Portfolio";
const intelligentBrowserAgentsRepo =
  "https://github.com/Intelligent-Browser-Agents/Intelligent-Browser-Agents";

// great example of recursion
const portfolioURL = "https://edwingabriel.com";
const knwURL = "https://knw.net/en"

const skillLanes: SkillItem[][] = [
  [
    { name: "C", image: c_logo },
    { name: "Python", image: python_logo },
    { name: "TypeScript", image: ts_logo },
    { name: "JavaScript", image: js_logo },
    { name: "Java", image: java_logo },
    { name: "C++", image: cpp_logo },
    { name: "SQL", image: sql_logo },
    { name: "PHP", image: php_logo },
    { name: "HTML/CSS", image: html_css_logo }
  ],
  [
    { name: "React", image: react_logo },
    { name: "Vite", image: vite_logo },
    { name: "FastAPI", image: fastapi_logo },
    { name: "Node.js/Express", image: nodejs_logo },
    { name: "Next.js", image: nextjs_logo },
    { name: "Tailwind", image: tailwind_logo },
    { name: "REST APIs", image: rest_api_logo },
  ],
  [
    { name: "AWS", image: aws_logo },
    { name: "Docker", image: docker_logo },
    { name: "Git", image: git_logo },
    { name: "GitHub", image: github_logo },
    { name: "Linux", image: linux_logo },
    { name: "MongoDB", image: mongodb_logo },
    { name: "DynamoDB", image: dynamodb_logo },
    { name: "CI/CD", image: cicd_logo },
    { name: "LLM APIs", image: openai_logo },
    { name: "SAM CLI", image: sam_logo },
    { name: "Project Management", image: manager_logo },
  ]
];

const skillGroups: SkillGroup[] = [
  { title: "Languages", items: skillLanes[0] },
  { title: "Frameworks", items: skillLanes[1] },
  { title: "Tools", items: skillLanes[2] }
];

const featuredProjects: DashboardProject[] = [
  {
    name: "Intelligent Browser Agents",
    type: "Academic / Project Manager",
    summary:
      "Senior design project where I was the project manager, full stack developer, UI/UX designer, and execution agent developer.",
    route: "/projects?project=intelligent-browser-agents",
    githubUrl: intelligentBrowserAgentsRepo,
    accent: "#E60012"
  },
  // {
  //   name: "My Portfolio Website",
  //   type: "Personal",
  //   summary: "My personal portfolio, showcasing myself and my experiences. This could make for a great recursion joke....",
  //   route: "/projects?project=wii-portfolio",
  //   githubUrl: portfolioRepo,
  //   accent: "#E60012"
  // },
  {
    name: "knw.",
    type: "Professional",
    summary: "Dashboard and analytics work for a live-event platform focused on audience attention and emotion signals.",
    route: "/projects?project=knw",
    githubUrl: knwURL,
    accent: "#E60012"
  },
  {
    name: "SHADE",
    type: "Professional",
    summary: "Human-like cyber-defense simulation work built to make defensive testing more believable and useful.",
    route: "/projects?project=shade",
    githubUrl,
    accent: "#E60012"
  }
] as const;


export default function Archive() {
  return <Frame color="blue">
    <div className="archive">
      <div><div className="pub-meta">Portfolio archive</div>
        <h1>Edwin Gabriel<br/><em>Villanueva.</em></h1>
        <p className="deck">I am a full-stack developer based in Orlando, Florida. My focus is on backend development, intuitive user experiences, and agentic AI systems.</p>
        <nav className="pub-actions">
          <Link className="eg-link" to="/about">About Me</Link>
          <Link className="eg-link" to="/classic/projects">Projects</Link>
          <Link className="eg-link" to="/blog">Blog</Link>
          <Link className="eg-link" to="/contact">Contact</Link>
        </nav>
      </div>
      <img src={headshot} alt="Edwin Gabriel Villanueva"/>
    </div>
    <h2>Skills</h2>
    {skillGroups.map(group => <div key={group.title} className="archive-row">
      <span className="pub-meta">{group.title}</span>
      <div>{group.items.map(skill => <span key={skill.name}><img loading="lazy" alt="" src={skill.image}/>{skill.name}</span>)}</div>
    </div>)}
    <h2>Featured projects</h2>
    {featuredProjects.map(p => <div key={p.name} className="archive-row">
      <span className="pub-meta">{p.type}</span>
      <div><Link className="eg-link" to={p.route!}>{p.name}</Link><p>{p.summary}</p><a className="eg-link" href={p.githubUrl}>Visit ↗</a></div>
    </div>)}
    <nav className="pub-actions"><a href={'mailto:' + emailAddress}>{emailAddress}</a><a href={githubUrl}>GitHub</a><a href={resume} download>Résumé</a></nav>
  </Frame>
}

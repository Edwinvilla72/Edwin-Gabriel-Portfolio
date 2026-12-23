import React from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams, useSearchParams } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { Missing } from './writing/Frame'
import Home from './portfolio/Home'
import Project from './portfolio/Project'
import { getProjectBySlug } from './components/projectsData'

const Studio = React.lazy(() => import('./writing/Studio'))
const Blog = React.lazy(() => import('./writing/Blog'))
const Internship = React.lazy(() => import('./components/InternshipPortfolio'))
const Message = React.lazy(() => import('./writing/Message'))
const Archive = React.lazy(() => import('./writing/Archive'))

function Writing() {
  const { pathname } = useLocation()
  const { section } = useParams()
  if (section && !['personal', 'professional'].includes(section)) return <Missing/>
  return <Blog key={pathname}/>
// Edwin Villanueva
import React, { useLayoutEffect } from "react";
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// styling
import './App.css';

// pages
import './styles/styles.css';
import WiiMenuPage from './pages/WiiMenuPage'
import AboutMePage from './pages/AboutMePage';
import BlogPage from './pages/BlogPage'
import PersonalBlogPage from "./pages/PersonalBlog";
import ProfessionalBlogPage from "./pages/ProfessionalBlog";
import PersonalBlogEntryPage from "./pages/PersonalBlogEntry";
import ProfessionalBlogEntryPage from "./pages/ProfessionalBlogEntry";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";
import InternshipPortfolioPage from "./pages/InternshipPortfolioPage";

// Navbar and Footer Components 
import Footer from "./components/Footer";
import ChannelNavbar from "./components/ChannelNavbar";

const routeTransition = {
  initial: { opacity: 0, y: 18, scale: 0.992 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -14, scale: 0.996 },
  transition: {
    duration: 0.34,
    ease: [0.22, 1, 0.36, 1]
  }
} as const;

// transition between pages of my portfolio
function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={routeTransition.initial}
      animate={routeTransition.animate}
      exit={routeTransition.exit}
      transition={routeTransition.transition}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
}

function ProjectModalRedirect() {
  const { slug } = useParams();

  return <Navigate to={slug ? `/projects?project=${slug}` : "/projects"} replace />;
}

function ProjectRoute() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug ?? '')
  return project ? <Project key={project.slug} project={project}/> : <Navigate replace to="/#projects"/>
}

function ProjectRedirect() {
  const [search] = useSearchParams()
  const project = getProjectBySlug(search.get('project') ?? '')
  return <Navigate replace to={project ? '/projects/' + project.slug : '/#projects'}/>
}

export default function App() {
  return <BrowserRouter>
    <React.Suspense fallback={<main className="eg publication" role="status">Loading…</main>}>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/projects" element={<ProjectRedirect/>}/>
      <Route path="/projects/:slug" element={<ProjectRoute/>}/>
      <Route path="/blog/:section?/:slug?" element={<Writing/>}/>
      <Route path="/studio" element={<Studio/>}/>
      <Route path="/about" element={<Navigate replace to="/#about"/>}/>
      <Route path="/contact" element={<Message/>}/>
      <Route path="/classic" element={<Archive/>}/>
      <Route path="/classic/projects" element={<ProjectRedirect/>}/>
      <Route path="/internship-portfolio" element={<Internship/>}/>
      <Route path="*" element={<Missing/>}/>
    </Routes>
    </React.Suspense>
  </BrowserRouter>
}

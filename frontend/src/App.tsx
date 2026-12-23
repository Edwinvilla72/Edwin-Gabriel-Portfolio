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

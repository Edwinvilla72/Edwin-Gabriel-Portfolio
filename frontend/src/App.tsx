import React from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams, useSearchParams } from 'react-router-dom'
import './styles/styles.css'
import Home from './portfolio/Home'
import Project from './portfolio/Project'
import { getProjectBySlug } from './components/projectsData'

const LegacyRoutes = React.lazy(() => import('./LegacyRoutes'))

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
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/projects" element={<ProjectRedirect/>}/>
      <Route path="/projects/:slug" element={<ProjectRoute/>}/>
      <Route path="*" element={<React.Suspense fallback={null}><LegacyRoutes/></React.Suspense>}/>
    </Routes>
  </BrowserRouter>
}

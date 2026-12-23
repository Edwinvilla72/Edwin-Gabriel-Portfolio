import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { accent } from '../portfolio/Dock'
import { ProfileAvatar } from '../portfolio/Library'
import './reading.css'

export function Frame({ children, color = 'orange', back = '/', label = 'Home' }: {
  children: React.ReactNode, color?: string, back?: string, label?: string
}) {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return <main className="eg publication" style={accent(color)}>
    <header className="pub-head">
      <Link className="wordmark" to="/">eg<em>.</em></Link>
      <Link className="eg-link" to={back}><ArrowLeft size={17}/>{label}</Link>
      <ProfileAvatar/>
    </header>
    {children}
  </main>
}

export function Missing() {
  return <Frame><h1 className="pub-title">Page <em>not found.</em></h1>
    <Link className="eg-link" to="/">Return to Edwin Gabriel</Link></Frame>
}

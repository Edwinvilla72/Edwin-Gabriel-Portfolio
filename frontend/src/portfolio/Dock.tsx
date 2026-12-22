import React from 'react'
import { Link } from 'react-router-dom'
import { House, UserRound, BriefcaseBusiness, CodeXml, Camera, Mail, type LucideIcon } from 'lucide-react'

export type Destination = {
  id: string
  label: string
  icon: LucideIcon
  color: string
  to: string
}

export const chapters: Destination[] = [
  { id: 'home', label: 'Home', icon: House, color: 'blue', to: '/#home' },
  { id: 'about', label: 'About', icon: UserRound, color: 'orange', to: '/#about' },
  { id: 'journey', label: 'Journey', icon: BriefcaseBusiness, color: 'green', to: '/#journey' },
  { id: 'projects', label: 'Projects', icon: CodeXml, color: 'purple', to: '/#projects' },
  { id: 'personal', label: 'Personal', icon: Camera, color: 'yellow', to: '/#personal' },
  { id: 'contact', label: 'Contact', icon: Mail, color: 'red', to: '/#contact' },
]

export const accent = (color: string) => ({ '--accent': 'var(--' + color + ')' } as React.CSSProperties)

function magnet(event: React.PointerEvent<HTMLAnchorElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - left - width / 2
  const y = event.clientY - top - height / 2
  const factor = 3 / Math.max(width / 2, Math.hypot(x, y))
  event.currentTarget.style.setProperty('--pull', `translate(${x * factor}px,${y * factor}px) scale(1.14)`)
}

export function Dock({ items, active }: { items: Destination[], active: string }) {
  return <nav className="eg-dock" aria-label="Section navigation">
    {items.map(({ id, label, to, icon: Icon, color }) =>
      <Link key={id} to={to} style={accent(color)} aria-label={label}
        aria-current={id === active ? 'location' : undefined}
        onPointerMove={magnet} onPointerLeave={e => e.currentTarget.style.removeProperty('--pull')}>
        <span><Icon size={19} strokeWidth={2.3} aria-hidden /></span>
        <small aria-hidden>{label}</small>
      </Link>)}
  </nav>
}

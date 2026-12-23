import React from 'react'

type Props = {
  id: string
  label: string
  tabs: readonly string[]
  selected: number
  onSelect: (index: number) => void
}

export function InterestTabs({ id, label, tabs, selected, onSelect }: Props) {
  return <div role="tablist" className={id==='interest' ? 'eg-options' : 'favorite-tabs'} aria-label={label}>
    {tabs.map((tab,i) => <button key={tab} role="tab" id={id+'-'+i}
      aria-selected={selected===i} tabIndex={selected===i ? 0 : -1} aria-controls={id+'-panel-'+i}
      onClick={()=>onSelect(i)} onKeyDown={event=>{
        const count = tabs.length
        const targets: Record<string,number> = {
          ArrowLeft:(i+count-1)%count, ArrowRight:(i+1)%count, Home:0, End:count-1
        }
        const next = targets[event.key]
        if (next === undefined) return
        event.preventDefault()
        onSelect(next)
        document.getElementById(id+'-'+next)?.focus({preventScroll:true})
      }}>{tab}</button>)}
  </div>
}

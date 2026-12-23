import { BoxGeometry, IcosahedronGeometry, TorusKnotGeometry, TorusGeometry } from 'three'

export const objects = [
  { id:'projects', title:'Projects', caption:'Software, hardware and browser agents.', color:'#ff5729', shape: () => new TorusKnotGeometry(.68,.24,128,24) },
  { id:'about', title:'About me', caption:'From UCF to software engineering.', color:'#71d69f', shape: () => new IcosahedronGeometry(1.08) },
  { id:'writing', title:'Writing', caption:'Personal reflections and engineering notes.', color:'#fec643', shape: () => new BoxGeometry(1.35,1.55,.65) },
  { id:'contact', title:'Contact', caption:'A place to start a conversation.', color:'#9399fe', shape: () => new TorusGeometry(.77,.31,32,80) }
].map((object, i) => ({
  ...object, asset: '', scale: 1, rotation: [.24,.38,-.2] as const,
  position: [Math.sin(i*Math.PI/2)*3,0,Math.cos(i*Math.PI/2)*3] as const
}))

import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import * as T from 'three'
import { objects } from './scene'

const canvas = document.querySelector('canvas')!
const status = document.querySelector('span')!
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const ring = new T.Group()
const scene = new T.Scene()
const camera = new T.PerspectiveCamera(36,1,.1,40)
const key = new T.DirectionalLight(0xffffff,3)
key.position.set(-4,6,4)
scene.add(key, new T.HemisphereLight(0xfff5ff,0x9587dc,2),ring)
let renderer: T.WebGLRenderer | undefined
let step = 0, frame = 0, disposed = false
const stride = 2*Math.PI/objects.length
function render() {
  cancelAnimationFrame(frame)
  if (!renderer || disposed) return
  const delta = -step*stride-ring.rotation.y
  const moving = !reduced.matches && Math.abs(delta)>.001
  ring.rotation.y += moving ? delta*.12 : delta
  ring.children.forEach((group,i)=>{
    group.visible = Math.cos(ring.rotation.y+i*stride) > -.8
  })
  camera.position.set(0,1.35,9 + Math.max(0,1/camera.aspect-1)*4 + (moving ? Math.min(Math.abs(delta),1) : 0))
  camera.lookAt(0,-.25,3)
  renderer.render(scene,camera)
  if (moving) frame=requestAnimationFrame(render)
}
function select(change:number) {
  step+=change
  const i=((step%objects.length)+objects.length)%objects.length
  document.documentElement.style.setProperty('--ink',objects[i].color)
  document.querySelector('h1')!.textContent=objects[i].title
  document.querySelector('p')!.textContent=objects[i].caption
  status.textContent=renderer ? '0'+(i+1)+' / 0'+objects.length : 'WebGL unavailable'
  render()
}
document.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>select(i?1:-1))
window.onkeydown=e=>{ if (e.key==='ArrowLeft' || e.key==='ArrowRight') select(e.key==='ArrowLeft'?-1:1) }

function release(root:T.Object3D) {
  root.traverse(child=>{
    if (!(child instanceof T.Mesh)) return
    child.geometry.dispose()
    for (const material of [child.material].flat()) {
      for (const value of Object.values(material)) if (value instanceof T.Texture) value.dispose()
      material.dispose()
    }
  })
}
if (canvas.getContext('webgl2',{alpha:true,antialias:true})) {
  renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  objects.forEach(async (entry,i)=>{
    const group=new T.Group()
    group.position.set(...entry.position)
    group.rotation.y=i*stride
    const base=new T.Mesh(new T.CylinderGeometry(1.28,1.28,.26,64),new T.MeshStandardMaterial({color:0x222222}))
    base.position.y=-1.4
    const shape=new T.Mesh(entry.shape(),new T.MeshStandardMaterial({color:0xfff7e7,roughness:.32}))
    shape.rotation.set(...entry.rotation)
    group.add(base,shape)
    ring.add(group)
    if (!entry.asset) return
    try {
      const {GLTFLoader}=await import('three/examples/jsm/loaders/GLTFLoader.js')
      const {scene:model}=await new GLTFLoader().loadAsync(entry.asset)
      if (disposed) return release(model)
      model.rotation.set(...entry.rotation)
      model.scale.setScalar(entry.scale)
      group.remove(shape)
      release(shape)
      group.add(model)
      render()
    } catch { console.warn('Using placeholder for',entry.id) }
  })
  const resize=new ResizeObserver(()=>{
    camera.aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight)
    camera.updateProjectionMatrix()
    renderer!.setSize(canvas.clientWidth,canvas.clientHeight,false)
    render()
  })
  resize.observe(canvas)
  let x=0
  canvas.onpointerdown=e=>{ x=e.clientX }
  canvas.onpointerup=e=>{
    if (Math.abs(e.clientX-x)>35) return select(e.clientX<x?1:-1)
    const r=canvas.getBoundingClientRect()
    const ray=new T.Raycaster()
    ray.setFromCamera(new T.Vector2((e.clientX-r.x)*2/r.width-1,1-(e.clientY-r.y)*2/r.height),camera)
    let hit:T.Object3D|undefined=ray.intersectObject(ring,true)[0]?.object
    while(hit && hit.parent!==ring) hit=hit.parent || undefined
    if (hit) {
      const offset=((ring.children.indexOf(hit)-step)%objects.length+objects.length)%objects.length
      select(offset>objects.length/2 ? offset-objects.length : offset || 1)
    }
  }
  window.onpagehide=e=>{
    if (e.persisted) return
    disposed=true
    resize.disconnect()
    cancelAnimationFrame(frame)
    release(scene)
    renderer?.dispose()
  }
}
select(0)

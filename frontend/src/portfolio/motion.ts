import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export const motion = {
  lerp: 0.085,
  wheelMultiplier: 1,
  centerSpeed: 0.16,
  navigationSeconds: 0.92,
  headingAt: 0.26,
  visualAt: 0.41,
  copyAt: 0.57,
  parallax: 4
}

// A full cycle per transition keeps every chapter and halfway point aligned.
// The positive minimum slope lets even small wheel movements pass the center.
export function chapterEase(transitions: number) {
  const cycles = 2 * Math.PI * transitions
  return (progress: number) => progress - (1 - motion.centerSpeed) * Math.sin(cycles * progress) / cycles
}

export function createInertia() {
  const lenis = new Lenis({
    autoRaf: false,
    autoResize: false,
    lerp: motion.lerp,
    wheelMultiplier: motion.wheelMultiplier,
    virtualScroll(input) {
      const { event, deltaX, deltaY } = input
      if (event.type !== 'wheel') return true
      if (Math.abs(deltaX) > Math.abs(deltaY) && event.target instanceof Element &&
          event.target.closest('.eg-shelf')) return false
      // Drop unspent travel on reversal, keeping the new input interpolated.
      if ((lenis.targetScroll - lenis.animatedScroll) * deltaY < 0) lenis.reset()
      return true
    }
  })

  const tick = (seconds: number) => lenis.raf(seconds * 1000)
  const update = () => ScrollTrigger.update()
  const resize = () => lenis.resize()
  const cancel = () => { if (lenis.isScrolling === 'smooth') lenis.reset() }
  const onKey = (event: KeyboardEvent) => {
    if (['PageUp', 'PageDown', 'ArrowUp', 'ArrowDown', 'Home', 'End', ' '].includes(event.key)) cancel()
  }
  lenis.on('scroll', update)
  gsap.ticker.add(tick)
  ScrollTrigger.addEventListener('refresh', resize)
  window.addEventListener('keydown', onKey)
  window.addEventListener('pointerdown', cancel)

  return {
    navigate(top: number, smooth: boolean) {
      lenis.reset()
      lenis.scrollTo(top, {
        immediate: !smooth,
        duration: motion.navigationSeconds,
        easing: gsap.parseEase('power2.inOut')
      })
    },
    destroy() {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', cancel)
      ScrollTrigger.removeEventListener('refresh', resize)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }
}

// Motion layer. Lenis gives smooth scrolling; GSAP ScrollTrigger drives scroll storytelling.
// Everything here is skipped when the visitor asks for reduced motion.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ anchors: { offset: -76 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Story beats are added here, one per section, e.g.
  // gsap.from('#problem .leak', { scrollTrigger: { trigger: '#problem', start: 'top 70%' }, y: 24, opacity: 0, stagger: 0.06 });
}

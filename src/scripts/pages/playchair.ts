// Playchair: badge entrance, chair-to-child scenes, scroll-driven assembly, drawn dimensions, scrolling website, film player.
import gsap from 'gsap';
import type { MotionCtx } from '../motion';
import { DUR, EASE } from '../motion';
import { heroParallax } from './shared';

// How far each part travels from the exploded render to the assembled chair, in the render's own 1072px-wide units.
const STAGE_WIDTH = 1072;
const TRAVEL: { part: string; x: number; y: number; at: number }[] = [
  { part: 'wheels', x: 0, y: -62, at: 0 },
  { part: 'seat', x: 92, y: 158, at: 0.15 },
  { part: 'belt', x: 170, y: 316, at: 0.2 },
  { part: 'bucket', x: 200, y: 312, at: 0.3 },
  { part: 'handle', x: -70, y: 2, at: 0.45 },
];

export default function playchair(ctx: MotionCtx) {
  const { reduced } = ctx;
  heroParallax(ctx, { depth: 8 });

  // The film plays in place; its player is only requested once someone asks for it.
  const film = document.querySelector<HTMLElement>('[data-film]');
  const poster = film?.querySelector<HTMLAnchorElement>('a');
  if (film && poster) {
    const play = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const frame = document.createElement('iframe');
      frame.src = film.dataset.film!;
      frame.title = 'Playchair film';
      frame.allow = 'autoplay; fullscreen';
      frame.allowFullscreen = true;
      poster.replaceWith(frame);
      frame.focus();
    };
    poster.addEventListener('click', play);
    ctx.onCleanup(() => poster.removeEventListener('click', play));
  }

  if (reduced) return;

  const badge = document.querySelector<HTMLElement>('[data-award-badge]');
  if (badge) {
    gsap.from(badge, {
      opacity: 0,
      scale: 0.8,
      rotation: -8,
      duration: 1.4,
      ease: 'back.out(1.6)',
      scrollTrigger: { trigger: badge, start: 'top 82%', toggleActions: 'play none none none' },
    });
  }

  // Each scene opens on the empty chair, then the child appears as it scrolls to the middle of the screen.
  gsap.utils.toArray<HTMLElement>('[data-scene]').forEach((scene) => {
    const kid = scene.querySelector<HTMLElement>('[data-scene-kid]');
    if (!kid) return;
    gsap.fromTo(
      kid,
      { clipPath: 'circle(0% at 55% 60%)' },
      { clipPath: 'circle(120% at 55% 60%)', duration: 1.6, ease: EASE.inOut, scrollTrigger: { trigger: scene, start: 'top 45%', toggleActions: 'play none none reverse' } },
    );
  });

  const assembly = document.querySelector<HTMLElement>('[data-assembly]');
  const stage = assembly?.querySelector<HTMLElement>('[data-stage]');
  if (assembly && stage) {
    const unit = (v: number) => () => (v / STAGE_WIDTH) * stage.offsetWidth;
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut', duration: 0.5 },
      scrollTrigger: { trigger: assembly, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
    });
    tl.to(assembly.querySelectorAll('[data-part-label]'), { opacity: 0, duration: 0.15, stagger: 0.02 }, 0.08);
    TRAVEL.forEach(({ part, x, y, at }) => {
      tl.to(stage.querySelector(`[data-part="${part}"]`), { x: unit(x), y: unit(y) }, at + 0.1);
    });
    // Hold on the finished chair before the section releases.
    tl.to({}, { duration: 0.25 });
  }

  // Charts: bars grow from their baseline, lines draw in, the highlighted person and map nodes pop.
  const enter = (trigger: Element, start = 'top 80%') => ({ trigger, start, toggleActions: 'play none none none' });
  gsap.utils.toArray<HTMLElement>('[data-grow]').forEach((bar) => {
    gsap.from(bar, { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: EASE.inOut, scrollTrigger: enter(bar, 'top 88%') });
  });
  gsap.utils.toArray<HTMLElement>('[data-market], [data-slope]').forEach((chart) => {
    // clip-path wipes work for stretched SVGs too, where dash lengths would be off.
    gsap.from(chart.querySelector('svg'), { clipPath: 'inset(-10% 100% -10% -5%)', duration: 1.6, ease: EASE.inOut, scrollTrigger: enter(chart) });
  });
  const crowd = document.querySelector<HTMLElement>('[data-crowd]');
  if (crowd) gsap.from(crowd.children, { opacity: 0, y: 12, duration: DUR.s, ease: EASE.out, stagger: 0.015, scrollTrigger: enter(crowd, 'top 88%') });
  document.querySelectorAll<HTMLElement>('[data-rings], [data-map]').forEach((group) => {
    const items = group.querySelectorAll('.ring, [data-node]');
    gsap.from(items, { scale: 0.6, opacity: 0, duration: DUR.l, ease: 'back.out(1.5)', stagger: 0.12, scrollTrigger: enter(group, 'top 70%') });
  });

  const size = document.querySelector<HTMLElement>('[data-size]');
  if (size) {
    const lines = size.querySelectorAll<SVGPathElement>('[data-dim]');
    lines.forEach((l) => gsap.set(l, { strokeDasharray: l.getTotalLength(), strokeDashoffset: l.getTotalLength() }));
    gsap
      .timeline({ scrollTrigger: { trigger: size, start: 'top 55%', toggleActions: 'play none none none' } })
      .to(lines, { strokeDashoffset: 0, duration: DUR.l, ease: EASE.inOut, stagger: 0.15 })
      .from(size.querySelectorAll('p'), { opacity: 0, duration: DUR.s, stagger: 0.2 }, 0.6);
  }

  // The website scrolls inside its window as the section passes.
  const site = document.querySelector<HTMLElement>('[data-site]');
  const page = site?.querySelector<HTMLElement>('[data-site-page]');
  if (site && page) {
    gsap.to(page, {
      y: () => -(page.offsetHeight - page.parentElement!.offsetHeight),
      ease: 'none',
      scrollTrigger: { trigger: site, start: 'top 70%', end: 'bottom 30%', scrub: 0.6, invalidateOnRefresh: true },
    });
  }
}

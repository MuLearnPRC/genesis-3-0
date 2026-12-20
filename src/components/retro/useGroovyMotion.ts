import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Orchestrates tasteful, compositor-only GSAP + ScrollTrigger retro-groovy
 * motion across the entire site while strictly honoring prefers-reduced-motion:
 *  - Multi-colour scroll progress ribbon at viewport top
 *  - Scroll-scrubbed parallax drift & playful rotation on groovy stickers
 *  - Timeline dashed spine progress fill drawing down from 01 -> 06
 *  - Staggered spring-pop entrance for vintage ticket passes & track posters
 */
export function useGroovyMotion(ready: boolean) {
  useEffect(() => {
    if (!ready || typeof window === 'undefined') return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: '(prefers-reduced-motion: no-preference)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { motionOk } = context.conditions ?? {};
        if (!motionOk) {
          gsap.set('.groovy-reveal', { clearProps: 'all', opacity: 1, y: 0 });
          gsap.set('.groovy-scroll-ribbon-fill', { scaleX: 1 });
          return;
        }

        // 1. Top multi-colour scroll progress ribbon (scrubbed smoothly)
        const ribbon = document.querySelector<HTMLElement>('.groovy-scroll-ribbon-fill');
        if (ribbon) {
          gsap.fromTo(
            ribbon,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: document.documentElement,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.25,
              },
            }
          );
        }

        // 2. Skip hero jump-in here so the intro -> hero handoff stays seamless
        // without snapping the wordmark after the overlay fades out.

        // 3. Scroll-scrubbed playful rotation & drift on decorative stickers
        gsap.utils.toArray<HTMLElement>('.gsap-parallax-sticker').forEach((el, idx) => {
          const dir = idx % 2 === 0 ? 1 : -1;
          gsap.to(el, {
            y: dir * -32,
            rotation: dir * 28,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section, footer') ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          });
        });

        // 4. Timeline spine progress fill drawing smoothly down 01 -> 06
        const spineFill = document.querySelector<HTMLElement>('.timeline-spine-fill');
        const timelineTrack = document.querySelector<HTMLElement>('.timeline-track');
        if (spineFill && timelineTrack) {
          gsap.fromTo(
            spineFill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: timelineTrack,
                start: 'top 68%',
                end: 'bottom 58%',
                scrub: 0.4,
              },
            }
          );
        }

        // 5. Staggered evaluation & participation card entrances
        const evalCards = gsap.utils.toArray<HTMLElement>('.eval-cards-grid .eval-card');
        if (evalCards.length > 0) {
          gsap.from(evalCards, {
            y: 26,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'back.out(1.4)',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: '.eval-cards-grid',
              start: 'top 84%',
              once: true,
            },
          });
        }

        const tickets = gsap.utils.toArray<HTMLElement>('.participation-tickets-grid .retro-ticket');
        if (tickets.length > 0) {
          gsap.from(tickets, {
            y: 28,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'back.out(1.4)',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: '.participation-tickets-grid',
              start: 'top 84%',
              once: true,
            },
          });
        }

        // 6. Staggered previous edition card entrance
        const editionCards = gsap.utils.toArray<HTMLElement>('.editions-grid .edition-card');
        if (editionCards.length > 0) {
          gsap.from(editionCards, {
            y: 26,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'back.out(1.35)',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: '.editions-grid',
              start: 'top 84%',
              once: true,
            },
          });
        }

        // 7. Timeline milestone cards alternate slide-in gently
        gsap.utils.toArray<HTMLElement>('.timeline-row').forEach((row) => {
          const isLeft = row.classList.contains('is-left');
          const ticket = row.querySelector<HTMLElement>('.timeline-ticket');
          const node = row.querySelector<HTMLElement>('.timeline-node');
          if (ticket) {
            gsap.from(ticket, {
              x: isLeft ? -26 : 26,
              opacity: 0,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'opacity,transform',
              scrollTrigger: {
                trigger: row,
                start: 'top 86%',
                once: true,
              },
            });
          }
          if (node) {
            gsap.from(node, {
              scale: 0.6,
              opacity: 0,
              duration: 0.4,
              ease: 'back.out(1.8)',
              clearProps: 'opacity,transform',
              scrollTrigger: {
                trigger: row,
                start: 'top 86%',
                once: true,
              },
            });
          }
        });

        ScrollTrigger.refresh();
      }
    );

    return () => mm.revert();
  }, [ready]);
}

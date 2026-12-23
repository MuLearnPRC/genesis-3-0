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

        // 5. Prize pool ₹1,00,000 roll-up + stepped podium rise (3rd -> 2nd -> 1st)
        const prizeAmountEl = document.querySelector<HTMLElement>('.prizes-amount');
        if (prizeAmountEl) {
          const counter = { val: 0 };
          gsap.to(counter, {
            val: 100000,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: prizeAmountEl,
              start: 'top 86%',
              once: true,
            },
            onUpdate: () => {
              prizeAmountEl.textContent = `₹${Math.round(counter.val).toLocaleString('en-IN')}`;
            },
            onComplete: () => {
              prizeAmountEl.textContent = '₹1,00,000';
            },
          });
        }

        const podiumOrder = [
          document.querySelector<HTMLElement>('.prize-podium-step.is-rank-3'),
          document.querySelector<HTMLElement>('.prize-podium-step.is-rank-1'),
          document.querySelector<HTMLElement>('.prize-podium-step.is-rank-2'),
        ].filter((el): el is HTMLElement => Boolean(el));
        if (podiumOrder.length > 0) {
          gsap.from(podiumOrder, {
            y: 26,
            scale: 0.94,
            opacity: 0,
            duration: 0.45,
            stagger: 0.11,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: '.prize-podium',
              start: 'top 86%',
              once: true,
            },
          });
        }

        const prizeExtras = document.querySelector<HTMLElement>('.prize-extras-strip');
        if (prizeExtras) {
          gsap.from(prizeExtras, {
            y: 16,
            opacity: 0,
            duration: 0.38,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: prizeExtras,
              start: 'top 88%',
              once: true,
            },
          });
        }

        // 5b. Phase 1 ≠ Phase 2 spotlight & domain chips stagger
        const diffLeft = document.querySelector<HTMLElement>('.diff-visual-flow .diff-pill.is-yellow');
        const diffBurst = document.querySelector<HTMLElement>('.diff-visual-flow .diff-not-equal');
        const diffRight = document.querySelector<HTMLElement>('.diff-visual-flow .diff-pill.is-sky');
        if (diffLeft && diffBurst && diffRight) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '.diff-visual-flow',
              start: 'top 84%',
              once: true,
            },
          });
          tl.from(diffLeft, { x: -18, opacity: 0, duration: 0.42, ease: 'power3.out', clearProps: 'opacity,transform' })
            .from(diffBurst, { scale: 0.9, rotation: -8, opacity: 0, duration: 0.34, ease: 'back.out(1.5)', clearProps: 'opacity,transform' }, '-=0.28')
            .from(diffRight, { x: 18, opacity: 0, duration: 0.42, ease: 'power3.out', clearProps: 'opacity,transform' }, '-=0.28');
        }

        const domainChips = gsap.utils.toArray<HTMLElement>('.domains-pill-grid .domain-chip');
        if (domainChips.length > 0) {
          gsap.from(domainChips, {
            y: 12,
            opacity: 0,
            duration: 0.34,
            stagger: 0.035,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: '.domains-pill-grid',
              start: 'top 86%',
              once: true,
            },
          });
        }

        // 5c. Staggered evaluation & participation card entrances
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
              scale: 0.88,
              opacity: 0,
              duration: 0.38,
              ease: 'back.out(1.4)',
              clearProps: 'opacity,transform',
              scrollTrigger: {
                trigger: row,
                start: 'top 86%',
                once: true,
              },
            });
          }
        });

        const rafId = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
        return () => {
          window.cancelAnimationFrame(rafId);
          if (prizeAmountEl) {
            prizeAmountEl.textContent = '₹1,00,000';
          }
        };
      }
    );

    return () => mm.revert();
  }, [ready]);
}

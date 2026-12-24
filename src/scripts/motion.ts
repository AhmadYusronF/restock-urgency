import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function formatIdDecimal(value: number): string {
  return value.toFixed(2).replace('.', ',');
}

// -------------------------------------------------------------------------
// 1. Header solid state & sleek 2px scroll progress bar
// -------------------------------------------------------------------------
const header = document.getElementById('site-header');
const headerProgressBar = document.getElementById('header-progress-bar');

function syncHeader() {
  if (!header) return;
  if (header.dataset.solid === 'true' || window.scrollY > 24) {
    header.classList.add('is-scrolled');
  } else {
    header.classList.remove('is-scrolled');
  }

  if (headerProgressBar) {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    headerProgressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
  }
}

syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });
window.addEventListener('resize', syncHeader, { passive: true });

// -------------------------------------------------------------------------
// 2. Interactive 3-Phone Hero Fan Switcher (always works, reduced-motion safe)
// -------------------------------------------------------------------------
type PhoneKey = 'kalkulator' | 'riwayat' | 'tentang';
const PHONE_ORDER: PhoneKey[] = ['riwayat', 'kalkulator', 'tentang'];

const fanRoot = document.getElementById('hero-phone-fan');
if (fanRoot) {
  const phoneCards = Array.from(fanRoot.querySelectorAll<HTMLElement>('.hero-phone-card'));
  const pillButtons = Array.from(fanRoot.querySelectorAll<HTMLButtonElement>('[data-phone-tab]'));

  function setActivePhone(activeKey: PhoneKey) {
    fanRoot!.dataset.activePhone = activeKey;

    const idx = PHONE_ORDER.indexOf(activeKey);
    const leftKey = PHONE_ORDER[(idx + 2) % 3];
    const rightKey = PHONE_ORDER[(idx + 1) % 3];

    phoneCards.forEach((card) => {
      const key = card.dataset.phone as PhoneKey;
      if (key === activeKey) {
        card.dataset.slot = 'center';
        card.setAttribute('aria-hidden', 'false');
      } else if (key === leftKey) {
        card.dataset.slot = 'left';
        card.setAttribute('aria-hidden', 'true');
      } else if (key === rightKey) {
        card.dataset.slot = 'right';
        card.setAttribute('aria-hidden', 'true');
      }
    });

    pillButtons.forEach((btn) => {
      const isSelected = btn.dataset.phoneTab === activeKey;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
  }

  pillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.phoneTab as PhoneKey;
      if (target) setActivePhone(target);
    });
  });

  phoneCards.forEach((card) => {
    card.addEventListener('click', () => {
      const slot = card.dataset.slot;
      const target = card.dataset.phone as PhoneKey;
      if (slot !== 'center' && target) {
        setActivePhone(target);
      }
    });
  });

  setActivePhone('kalkulator');
}

// -------------------------------------------------------------------------
// 3. Motion Choreography vs. Reduced Motion Static Fallback
// -------------------------------------------------------------------------
if (prefersReduced) {
  document.documentElement.classList.remove('motion-ready');
  const indicator = document.getElementById('s04-stage-indicator');
  if (indicator) {
    indicator.textContent = 'Tahap 01–03 · Mode Gerak Terbatas';
  }
} else {
  // Smooth scrolling via Lenis synced with GSAP ScrollTrigger
  const lenis = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on('scroll', () => {
    ScrollTrigger.update();
    syncHeader();
  });
  gsap.ticker.add((time: number) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor navigation via Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -64 });
      }
    });
  });

  // Hero crisp staggered load choreography (0-500ms)
  const heroTargets = document.querySelectorAll('[data-hero-reveal]');
  if (heroTargets.length > 0) {
    gsap.to(heroTargets, {
      opacity: 1,
      y: 0,
      duration: 0.44,
      stagger: 0.06,
      ease: 'power2.out',
      clearProps: 'transform',
    });
  }

  // Subtle desktop scroll parallax separating the 3-phone fan
  const heroSection = document.getElementById('beranda');
  if (heroSection && fanRoot) {
    const mmFan = gsap.matchMedia();
    mmFan.add('(min-width: 768px)', () => {
      const cards = fanRoot.querySelectorAll<HTMLElement>('.hero-phone-card');
      const stFan = ScrollTrigger.create({
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.35,
        onUpdate: (self) => {
          const offsetPx = self.progress * 32;
          cards.forEach((c) => {
            c.style.setProperty('--fan-parallax-x', `${offsetPx.toFixed(1)}px`);
          });
        },
      });
      return () => {
        stFan.kill();
        cards.forEach((c) => c.style.removeProperty('--fan-parallax-x'));
      };
    });
  }

  // One-shot below-the-fold reveals (once: true — never disappears scrolling back up)
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = Array.from(group.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (items.length === 0) return;

    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.56,
      stagger: 0.07,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: group,
        start: 'top 86%',
        once: true,
      },
    });
  });

  // Standalone [data-reveal] blocks outside [data-reveal-group]
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.closest('[data-reveal-group]')) return;

    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.58,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // Band 3 (S04) desktop sticky kinetic scrub (unpinned static stack on mobile/tablet)
  const stage = document.getElementById('s04-stage');
  if (stage) {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const progressLine = document.getElementById('s04-progress-line');
      const indicator = document.getElementById('s04-stage-indicator');
      const chapters = Array.from(stage.querySelectorAll<HTMLElement>('[data-s04-chapter]'));
      const barFills = Array.from(stage.querySelectorAll<HTMLElement>('.s04-bar-fill'));
      const scoreEl = document.getElementById('s04-score-counter');
      const pointerEl = document.getElementById('s04-ruler-pointer');
      const verdictEl = document.getElementById('s04-verdict-badge');
      const inputsPanel = stage.querySelector<HTMLElement>('[data-s04-panel="inputs"]');
      const rulesPanel = stage.querySelector<HTMLElement>('[data-s04-panel="rules"]');
      const outputPanel = stage.querySelector<HTMLElement>('[data-s04-panel="output"]');

      gsap.set(barFills, { scaleX: 0, transformOrigin: 'left center' });
      if (progressLine) gsap.set(progressLine, { scaleX: 0, transformOrigin: 'left center' });

      const scoreState = { value: 0 };

      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top 68%',
        end: 'bottom 58%',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;

          if (progressLine) {
            progressLine.style.transform = `scaleX(${p.toFixed(4)})`;
          }

          let activeIdx = 0;
          if (p >= 0.72) activeIdx = 2;
          else if (p >= 0.33) activeIdx = 1;

          chapters.forEach((ch, idx) => {
            if (idx === activeIdx) {
              ch.style.borderColor = '#B5CC45';
              ch.style.opacity = '1';
            } else {
              ch.style.borderColor = '#303229';
              ch.style.opacity = '0.52';
            }
          });

          if (indicator) {
            if (p < 0.33) indicator.textContent = 'Tahap 01 · Input & Fuzzifikasi';
            else if (p < 0.72) indicator.textContent = 'Tahap 02 · Aktivasi Aturan (Min)';
            else indicator.textContent = 'Tahap 03 · Defuzzifikasi → 69,57';
          }

          if (inputsPanel) {
            inputsPanel.style.opacity = p < 0.33 ? '1' : '0.82';
          }

          const barProgress = Math.max(0, Math.min(1, (p - 0.25) / 0.47));
          barFills.forEach((bar) => {
            bar.style.transform = `scaleX(${barProgress.toFixed(4)})`;
          });
          if (rulesPanel) {
            rulesPanel.style.opacity = p >= 0.22 ? '1' : '0.62';
          }

          const scoreProgress = Math.max(0, Math.min(1, (p - 0.65) / 0.35));
          scoreState.value = scoreProgress * 69.57;
          if (scoreEl) {
            scoreEl.textContent = formatIdDecimal(scoreState.value);
          }
          if (pointerEl) {
            pointerEl.style.left = `${scoreState.value.toFixed(2)}%`;
          }
          if (outputPanel) {
            outputPanel.style.opacity = p >= 0.58 ? '1' : '0.65';
          }
          if (verdictEl) {
            if (scoreState.value >= 65) {
              verdictEl.textContent = '✓ Beli Bal';
              verdictEl.style.borderColor = '#B5CC45';
              verdictEl.style.color = '#B5CC45';
              verdictEl.style.backgroundColor = '#30391B';
            } else if (scoreState.value >= 35) {
              verdictEl.textContent = '◷ Pertimbangkan';
              verdictEl.style.borderColor = '#5A461C';
              verdictEl.style.color = '#F5B841';
              verdictEl.style.backgroundColor = '#2B2416';
            } else {
              verdictEl.textContent = '— Tunda Beli';
              verdictEl.style.borderColor = '#303229';
              verdictEl.style.color = '#A4A899';
              verdictEl.style.backgroundColor = '#252720';
            }
          }
        },
      });

      return () => {
        st.kill();
        gsap.set(barFills, { clearProps: 'transform' });
        chapters.forEach((ch) => {
          ch.style.borderColor = '';
          ch.style.opacity = '';
        });
        if (scoreEl) scoreEl.textContent = '69,57';
        if (pointerEl) pointerEl.style.left = '69.57%';
      };
    });
  }
}

import { useLayoutEffect, useRef } from 'react';
import { ChatBox, DEMO, Footer, gsap, Logo, LogoRow, ProductScreen, REDUCE, ScrollTrigger, SIGNUP, STORY, TRUST, USE_CASES, useHeroEntrance, useRise } from '../shared.jsx';
import './daylight.css';

/* Direction 5: Daylight. One documentary photograph, calm type, product cards that stack as you scroll.
   Signature: slow image parallax in the hero, then a sticky card stack that tells the run. */
export default function Daylight() {
  const root = useRef(null);
  useHeroEntrance(root);
  useRise(root);

  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.to('.v5-hero-img img', { yPercent: 10, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.v5-hero', start: 'top top', end: 'bottom top', scrub: true } });
      if (matchMedia('(max-width: 980px)').matches) return;
      const cards = gsap.utils.toArray('.v5-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        ScrollTrigger.create({ trigger: card, start: 'top 96px', endTrigger: cards[cards.length - 1], end: 'top 96px', pin: true, pinSpacing: false });
        gsap.to(card, { scale: 0.94, yPercent: -3, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 96px', scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="v5" ref={root}>
      <header className="v5-nav">
        <Logo />
        <nav aria-label="Main"><a href="#">Platform</a><a href="#">Use cases</a><a href="#">Workflows</a><a href="#">Pricing</a><a href="#">Docs</a></nav>
        <div className="v5-nav-r"><a href={DEMO}>Book a demo</a><a className="v5-btn" href={SIGNUP}>Start Free</a></div>
      </header>

      <main>
        <section className="v5-hero">
          <picture className="v5-hero-img" aria-hidden="true">
            <source media="(max-width: 760px)" srcSet="./img/port-m.jpg" />
            <img src="./img/port.jpg" alt="" fetchpriority="high" />
          </picture>
          <div className="v5-wrap v5-hero-in">
            <div className="v5-hero-copy">
              <h1 data-lead>Ship software the way ports ship cargo.</h1>
              <p data-sup>Around the clock, in order, with a person signing for every load. Revolte is the AI SDLC platform for engineering teams.</p>
            </div>
            <div className="v5-hero-chat" data-art><ChatBox className="v5-chat on-light" /></div>
          </div>
        </section>

        <section className="v5-logos"><div className="v5-wrap"><LogoRow count={6} /></div></section>

        <section className="v5-sec">
          <div className="v5-wrap">
            <h2 data-rise>Follow one bug to the dock.</h2>
            <p className="v5-lead" data-rise>PAY-482: a retried card capture charges the customer twice.</p>
            <div className="v5-stack">
              {STORY.slice(1).map(([name, screen, title, body], k) => (
                <article className="v5-card" key={name}>
                  <div className="v5-card-t"><span>{name}</span><h3>{title}</h3><p>{body}</p></div>
                  <div className="v5-card-s"><ProductScreen name={screen} progress={0.44 + k * 0.14} label={`Revolte: ${title}`} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v5-sec v5-uc">
          <div className="v5-wrap">
            <h2 data-rise>Eight kinds of work, already running.</h2>
            <ul>{USE_CASES.map(([name, body]) => <li key={name} data-rise><b>{name}</b><span>{body}</span></li>)}</ul>
          </div>
        </section>

        <section className="v5-sec v5-proof">
          <div className="v5-wrap v5-proof-in">
            <div data-rise><strong>8x</strong><p>Up to 8x faster release cycles.</p></div>
            <dl>{TRUST.map(([t, b]) => <div key={t} data-rise><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
          </div>
        </section>

        <section className="v5-cta">
          <img src="./img/port.jpg" alt="" loading="lazy" aria-hidden="true" />
          <div className="v5-wrap">
            <h2 data-rise>What should ship next?</h2>
            <div data-rise><ChatBox className="v5-chat on-light" /></div>
            <a className="v5-link" href={DEMO} data-rise>Rolling out to a team? Book a demo</a>
          </div>
        </section>
      </main>
      <Footer className="v5-foot" />
    </div>
  );
}

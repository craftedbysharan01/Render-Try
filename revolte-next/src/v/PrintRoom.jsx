import { useLayoutEffect, useRef } from 'react';
import ScrollReveal from '../bits/ScrollReveal.jsx';
import { ChatBox, CustomerLogo, CUSTOMERS, DEMO, Footer, gsap, Logo, ProductScreen, REDUCE, SIGNUP, STORY, USE_CASES, useHeroEntrance, useRise } from '../shared.jsx';
import './printroom.css';

/* Direction 3: Print room. Editorial, very large light type, product screens shown as framed plates.
   Signature: the plates pan sideways while the section is pinned. */
export default function PrintRoom() {
  const root = useRef(null);
  const pan = useRef(null);
  const track = useRef(null);
  useHeroEntrance(root);
  useRise(root);

  useLayoutEffect(() => {
    if (REDUCE || matchMedia('(max-width: 980px)').matches) return;
    const ctx = gsap.context(() => {
      const dist = () => track.current.scrollWidth - innerWidth;
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: pan.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="v3" ref={root}>
      <header className="v3-nav">
        <Logo />
        <nav aria-label="Main"><a href="#">Platform</a><a href="#">Use cases</a><a href="#">Workflows</a><a href="#">Pricing</a></nav>
        <div className="v3-nav-r"><a href={DEMO}>Book a demo</a><a className="v3-btn" href={SIGNUP}>Start Free</a></div>
      </header>

      <main>
        <section className="v3-hero">
          <div className="v3-wrap">
            <h1 data-lead>Engineers decide.<br />Revolte does the rest.</h1>
            <div className="v3-hero-grid">
              <div>
                <p data-sup>An AI SDLC platform that plans, builds, tests and proves the work, then stops for your sign-off.</p>
                <div data-sup><ChatBox className="v3-chat on-light" /></div>
              </div>
              <figure data-art>
                <img src="./img/junction.jpg" alt="Many railway tracks merging into a single line, seen from above" fetchpriority="high" />
                <figcaption>Many paths in. One gate out.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="v3-state">
          <div className="v3-wrap">
            <ScrollReveal baseOpacity={0.14} enableBlur={false} baseRotation={0} containerClassName="v3-reveal" textClassName="v3-reveal-t">
              Humans define intent. Revolte executes inside workflows that declare a trigger, a gate and an exit. Evidence closes the work, not a claim in a ticket.
            </ScrollReveal>
          </div>
        </section>

        <section className="v3-pan" ref={pan}>
          <div className="v3-track" ref={track}>
            <div className="v3-plate v3-plate-intro">
              <h2>One bug, in five plates.</h2>
              <p>PAY-482: a retried card capture charges the customer twice.</p>
            </div>
            {STORY.map(([name, screen, title, body], k) => (
              <figure className="v3-plate" key={name}>
                <div className="v3-plate-frame"><ProductScreen name={screen} progress={0.3 + k * 0.14} label={`Revolte: ${title}`} /></div>
                <figcaption><b>{title}</b><span>{body}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="v3-sec">
          <div className="v3-wrap">
            <h2 data-rise>Eight kinds of work.</h2>
            <ul className="v3-index">
              {USE_CASES.map(([name, body]) => <li key={name} data-rise><b>{name}</b><span>{body}</span></li>)}
            </ul>
          </div>
        </section>

        <section className="v3-sec v3-proof">
          <div className="v3-wrap v3-proof-in">
            <div data-rise><strong>8x</strong><p>Up to 8x faster release cycles.</p></div>
            <ul>{CUSTOMERS.slice(0, 8).map(([f, n]) => <li key={f} data-rise><CustomerLogo file={f} name={n} /></li>)}</ul>
          </div>
        </section>

        <section className="v3-cta">
          <div className="v3-wrap">
            <h2 data-rise>Start with one ticket.</h2>
            <div data-rise><ChatBox className="v3-chat on-light" /></div>
            <a className="v3-link" href={DEMO} data-rise>Rolling out to a team? Book a demo</a>
          </div>
        </section>
      </main>
      <Footer className="v3-foot" />
      <div className="v3-mark" aria-hidden="true"><Logo /></div>
    </div>
  );
}

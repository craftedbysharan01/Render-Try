import { useLayoutEffect, useRef, useState } from 'react';
import CardSwap, { Card } from '../bits/CardSwap.jsx';
import ScrollReveal from '../bits/ScrollReveal.jsx';
import { ChatBox, COMPONENTS, DEMO, Footer, gsap, Logo, LogoRow, ProductScreen, REDUCE, ScrollTrigger, SIGNUP, STORY, TRUST, useHeroEntrance, useRise } from '../shared.jsx';
import './nightshift.css';

/* Direction 2: Night shift. Dark graphite, mono display type, one warm signal colour.
   Signature: a pinned scroll story that follows one ticket from trigger to evidence. */
export default function NightShift() {
  const root = useRef(null);
  const story = useRef(null);
  const [step, setStep] = useState(0);
  useHeroEntrance(root);
  useRise(root);

  useLayoutEffect(() => {
    if (REDUCE || matchMedia('(max-width: 980px)').matches) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: story.current, start: 'top top', end: () => `+=${innerHeight * 2.6}`, pin: true, scrub: true,
        onUpdate: self => {
          const i = Math.min(STORY.length - 1, Math.floor(self.progress * STORY.length));
          setStep(prev => (prev === i ? prev : i));
          gsap.set('.v2-bar i', { scaleX: self.progress });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="v2" ref={root}>
      <header className="v2-nav">
        <Logo />
        <nav aria-label="Main"><a href="#">Platform</a><a href="#">Use cases</a><a href="#">Workflows</a><a href="#">Pricing</a><a href="#">Docs</a></nav>
        <div className="v2-nav-r"><a href={DEMO}>Book a demo</a><a className="v2-btn" href={SIGNUP}>Start Free</a></div>
      </header>

      <main>
        <section className="v2-hero">
          <picture className="v2-hero-img" aria-hidden="true">
            <source media="(max-width: 760px)" srcSet="./img/signal-m.jpg" />
            <img src="./img/signal.jpg" alt="" fetchpriority="high" />
          </picture>
          <div className="v2-wrap v2-hero-in">
            <h1 data-lead>Always on.<br />Never unsupervised.</h1>
            <p data-sup>Revolte runs your software delivery around the clock. A named engineer still signs off every change.</p>
            <div data-sup><ChatBox className="v2-chat" /></div>
          </div>
        </section>

        <section className="v2-logos"><div className="v2-wrap"><LogoRow count={6} dark /></div></section>

        <section className="v2-state">
          <div className="v2-wrap">
            <ScrollReveal baseOpacity={0.18} enableBlur={false} baseRotation={0} containerClassName="v2-reveal" textClassName="v2-reveal-t">
              Most AI tools write code and stop. Revolte carries the work across the whole lifecycle: it plans, builds, tests and proves the result, then waits for a person to approve it.
            </ScrollReveal>
          </div>
        </section>

        <section className="v2-story" ref={story}>
          <div className="v2-wrap v2-story-in">
            <div className="v2-story-l">
              <h2>One ticket, start to finish.</h2>
              <ol>
                {STORY.map(([name, , title, body], k) => (
                  <li key={name} className={k === step ? 'on' : k < step ? 'done' : ''}>
                    <span>{name}</span>
                    <div><b>{title}</b><p>{body}</p></div>
                  </li>
                ))}
              </ol>
              <div className="v2-bar" aria-hidden="true"><i /></div>
            </div>
            <div className="v2-story-r">
              {STORY.map(([name, screen], k) => (
                <div key={name} className={`v2-shot ${k === step ? 'on' : ''}`}>
                  <ProductScreen name={screen} progress={0.3 + k * 0.14} label={`Revolte: ${STORY[k][2]}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="v2-sec">
          <div className="v2-wrap v2-plat">
            <div>
              <h2 data-rise>Six parts, one platform.</h2>
              <ul>
                {COMPONENTS.map(([name, body]) => <li key={name} data-rise><b>{name}</b><span>{body}</span></li>)}
              </ul>
            </div>
            <div className="v2-swap" data-rise aria-hidden="true">
              <CardSwap width={520} height={340} cardDistance={46} verticalDistance={52} delay={3600} skewAmount={4} visibleCards={3} theme="dark">
                <Card><ProductScreen name="canvas" /></Card>
                <Card><ProductScreen name="gate" /></Card>
                <Card><ProductScreen name="code" /></Card>
              </CardSwap>
            </div>
          </div>
        </section>

        <section className="v2-sec v2-trust">
          <div className="v2-wrap">
            <h2 data-rise>Built to be reviewed.</h2>
            <dl>{TRUST.map(([t, b]) => <div key={t} data-rise><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
          </div>
        </section>

        <section className="v2-cta">
          <div className="v2-wrap">
            <h2 data-rise>Hand it tonight's ticket.</h2>
            <div data-rise><ChatBox className="v2-chat" /></div>
            <a className="v2-link" href={DEMO} data-rise>Rolling out to a team? Book a demo</a>
          </div>
        </section>
      </main>
      <Footer className="v2-foot" />
    </div>
  );
}

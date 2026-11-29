import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import SpotlightCard from '../bits/SpotlightCard.jsx';
import GlareHover from '../bits/GlareHover.jsx';
import { ChatBox, COMPONENTS, CustomerLogo, CUSTOMERS, DEMO, Footer, gsap, Logo, ProductScreen, REDUCE, SIGNUP, STORY, TRUST, USE_CASES, useRise } from '../shared.jsx';
import './controlsurface.css';

const Tile = ({ className = '', children, dark }) => (
  <SpotlightCard theme={dark ? 'dark' : 'light'} spotlightColor={dark ? 'rgba(255,255,255,.14)' : 'rgba(47,91,255,.14)'} borderGlow={0.5} className={`v4-tile ${className}`}>
    {children}
  </SpotlightCard>
);

/* Direction 4: Control surface. The whole homepage is one bento grid, and the product is in most tiles.
   Signature: tiles respond to the pointer (React Bits spotlight and glare), and the run tile is live. */
export default function ControlSurface() {
  const root = useRef(null);
  const [step, setStep] = useState(0);
  useRise(root);

  useLayoutEffect(() => {
    if (REDUCE) return;
    const ctx = gsap.context(() => {
      gsap.from('.v4-a .v4-tile', { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: { each: 0.08, from: 'start' } });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (REDUCE) return;
    const id = setInterval(() => setStep(s => (s + 1) % STORY.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="v4" ref={root}>
      <header className="v4-nav">
        <Logo />
        <nav aria-label="Main"><a href="#">Platform</a><a href="#">Use cases</a><a href="#">Workflows</a><a href="#">Pricing</a><a href="#">Docs</a></nav>
        <a className="v4-btn" href={SIGNUP}>Start Free</a>
      </header>

      <main className="v4-wrap">
        <div className="v4-grid v4-a">
          <Tile className="c7 v4-hero">
            <h1>The AI SDLC platform your engineers stay in charge of.</h1>
            <p>Describe the work. Revolte plans it, builds it, tests it and waits for sign-off.</p>
            <ChatBox className="v4-chat on-light" />
          </Tile>
          <Tile className="c5 v4-photo">
            <GlareHover width="100%" height="100%" background="transparent" borderRadius="20px" glareOpacity={0.25} glareSize={40}>
              <img src="./img/panel.jpg" alt="A control panel with one red sign-off button" fetchpriority="high" />
            </GlareHover>
            <p>Nothing merges until a person presses this.</p>
          </Tile>
          <Tile className="c8 v4-run" dark>
            <ProductScreen name="run" live label="A Revolte run in progress" />
          </Tile>
          <Tile className="c4 v4-stat">
            <strong>8x</strong>
            <p>Up to 8x faster release cycles.</p>
            <ul>{CUSTOMERS.slice(0, 5).map(([f, n]) => <li key={f}><CustomerLogo file={f} name={n} /></li>)}</ul>
          </Tile>
        </div>

        <div className="v4-grid">
          <Tile className="c4 v4-steps">
            <h2>One ticket, five moves.</h2>
            <ol>{STORY.map(([name, , title], k) => <li key={name} className={k === step ? 'on' : ''}><span>{name}</span>{title}</li>)}</ol>
          </Tile>
          <Tile className="c8 v4-shot" dark>
            {STORY.map(([name, screen], k) => (
              <div key={name} className={k === step ? 'on' : ''} aria-hidden={k !== step}><ProductScreen name={screen} progress={0.3 + k * 0.14} /></div>
            ))}
          </Tile>

          <Tile className="c5 v4-wf" dark>
            <div className="v4-wf-art"><ProductScreen name="canvas" label="A workflow with a trigger, two agents, a sign-off gate and a pull request" /></div>
            <h2>Edit a workflow node by node.</h2>
          </Tile>
          <Tile className="c7 v4-parts">
            <h2>Six parts, one platform.</h2>
            <ul>{COMPONENTS.map(([name, body]) => <li key={name} data-rise><b>{name}</b><span>{body}</span></li>)}</ul>
          </Tile>

          <Tile className="c7 v4-uc">
            <h2>Eight jobs it already does.</h2>
            <ul>{USE_CASES.map(([name, , n]) => <li key={name}>{name}<i>{n}</i></li>)}</ul>
          </Tile>
          <Tile className="c5 v4-trust">
            <h2>Built to be reviewed.</h2>
            <dl>{TRUST.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
          </Tile>

          <Tile className="c12 v4-cta" dark>
            <h2>Run your first workflow.</h2>
            <ChatBox className="v4-chat-d" />
            <a href={DEMO}>Rolling out to a team? Book a demo</a>
          </Tile>
        </div>
      </main>
      <Footer className="v4-foot" />
    </div>
  );
}

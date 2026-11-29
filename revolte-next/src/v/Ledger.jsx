import { useRef, useState } from 'react';
import DotGrid from '../bits/DotGrid.jsx';
import SpotlightCard from '../bits/SpotlightCard.jsx';
import { ChatBox, COMPONENTS, DEMO, Footer, Logo, LogoRow, ProductScreen, SIGNUP, STORY, TRUST, USE_CASES, useHeroEntrance, useRise } from '../shared.jsx';
import './ledger.css';

/* Direction 1: Ledger. Light, square, one coral accent. Evolves the pixel grid Revolte already uses. */
export default function Ledger() {
  const root = useRef(null);
  const [step, setStep] = useState(1);
  useHeroEntrance(root);
  useRise(root);
  return (
    <div className="v1" ref={root}>
      <header className="v1-nav">
        <Logo />
        <nav aria-label="Main"><a href="#">Platform</a><a href="#">Use cases</a><a href="#">Workflows</a><a href="#">Pricing</a><a href="#">Docs</a></nav>
        <div className="v1-nav-r"><a href={DEMO}>Book a demo</a><a className="v1-btn" href={SIGNUP}>Start Free</a></div>
      </header>

      <main>
        <section className="v1-hero">
          <div className="v1-dots" aria-hidden="true">
            <DotGrid dotSize={3} gap={22} baseColor="#d9dbdc" activeColor="#ff4a3d" shape="square" proximity={150} glow={0} fade={0.35} />
          </div>
          <div className="v1-wrap v1-hero-grid">
            <div className="v1-hero-copy">
              <h1 data-lead>Software delivery, run by agents. Signed off by you.</h1>
              <p data-sup>Revolte takes a ticket through plan, build, test and review. Your engineers approve at the gate.</p>
              <div data-sup><ChatBox className="v1-chat on-light" /></div>
            </div>
            <div className="v1-hero-art" data-art>
              <div className="v1-frame"><ProductScreen name="run" live label="Revolte working on a Jira bug, waiting for an answer" /></div>
            </div>
          </div>
        </section>

        <section className="v1-logos">
          <div className="v1-wrap v1-logos-in">
            <span>Trusted by engineering teams at</span>
            <LogoRow count={6} />
          </div>
        </section>

        <section className="v1-sec">
          <div className="v1-wrap">
            <h2 data-rise>Every run leaves a record.</h2>
            <p className="v1-lead" data-rise>One bug, followed from the ticket to the evidence that closed it.</p>
            <div className="v1-ledger">
              <ol className="v1-rows">
                {STORY.map(([name, , title, body], k) => (
                  <li key={name}>
                    <button type="button" className={k === step ? 'on' : ''} aria-pressed={k === step} onMouseEnter={() => setStep(k)} onFocus={() => setStep(k)} onClick={() => setStep(k)}>
                      <span className="k">{name}</span>
                      <span className="t">{title}</span>
                      <span className="b">{body}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="v1-stage">
                {STORY.map(([name, screen], k) => (
                  <div key={name} className={`v1-shot ${k === step ? 'on' : ''}`} aria-hidden={k !== step}>
                    <ProductScreen name={screen} progress={0.3 + k * 0.14} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="v1-sec v1-tint">
          <div className="v1-wrap">
            <h2 data-rise>One platform, six parts.</h2>
            <div className="v1-bento">
              {COMPONENTS.map(([name, body], k) => (
                <SpotlightCard key={name} theme="light" spotlightColor="rgba(255,74,61,.16)" borderGlow={0.4} className={`v1-tile t${k}`}>
                  {k === 0 && <div className="v1-tile-art"><ProductScreen name="canvas" /></div>}
                  {k === 5 && <img className="v1-tile-img" src="./img/panel-m.jpg" alt="A single red sign-off button on a control panel" loading="lazy" />}
                  <h3>{name}</h3>
                  <p>{body}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        <section className="v1-sec">
          <div className="v1-wrap v1-uc">
            <div>
              <h2 data-rise>Eight jobs it already does.</h2>
              <p className="v1-lead" data-rise>Each one is a set of workflows with a trigger, a gate and an exit.</p>
              <a className="v1-link" href="#" data-rise>See all use cases</a>
            </div>
            <ul>
              {USE_CASES.map(([name, body, n]) => (
                <li key={name} data-rise><b>{name}</b><span>{body}</span><i>{n} workflows</i></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="v1-sec v1-tint">
          <div className="v1-wrap v1-proof">
            <div className="v1-stat" data-rise><strong>8x</strong><span>Up to 8x faster release cycles for teams that run on Revolte.</span></div>
            <dl>
              {TRUST.map(([t, b]) => <div key={t} data-rise><dt>{t}</dt><dd>{b}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="v1-cta">
          <div className="v1-wrap">
            <h2 data-rise>Give it one ticket.</h2>
            <div data-rise><ChatBox className="v1-chat on-light" /></div>
            <a className="v1-link" href={DEMO} data-rise>Rolling out to a team? Book a demo</a>
          </div>
        </section>
      </main>
      <Footer className="v1-foot" />
    </div>
  );
}

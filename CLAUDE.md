# Revolte website

Marketing site for Revolte, the AI SDLC platform. The current baseline lives in `revolte-next/` (React, Vite, GSAP, React Bits) and builds to `next/`, which GitHub Pages serves at `/Render-Try/next/` (`#/light` and `#/dark`). Read `HANDOVER.md` for the brand rules and `WONDERFUL-BLUEPRINT.md` for the sitemap.

## Design skills: use them on every design task

Project skills are installed in `.claude/skills/`. For any work on the site's look, layout, copy or motion, load the relevant ones before writing code, and run `better-interface` on the result before calling it done.

| Area | Skill |
| --- | --- |
| Direction and build | `frontend-design` |
| Type scale, spacing, wrapping, font features | `better-typography` |
| Palettes, semantic tokens, contrast | `better-colors` |
| Grouping, alignment, responsive structure | `better-layout` |
| Radius, shadows, icons, optical alignment | `better-ui` |
| What animates and exact values | `better-motion`, `apple-design` |
| Interface copy | `better-writing` |
| Keyboard, focus, ARIA, WCAG 2.2 | `better-accessibility` |
| Full ranked review of a screen | `better-interface` |
| Review a branch or change | `interface-review` |
| Build from a Figma frame or image | `build-from-design` |
| Every state of one component | `component-states` |
| Several variants of one component | `component-variants` |
| Stress test one component | `stress-test-component` |
| Anti-generic direction, AI-tell checklist | `design-taste-frontend-v1` |
| Agency-level surfaces, spacing and motion | `high-end-visual-design` |
| GSAP scroll work (pinning, scrubbing, stacking), AIDA page flow | `gpt-taste` |
| Long code output, no truncation or placeholders | `full-output-enforcement` |
| How a site or effect was built | `explain-interface` |

When a taste skill conflicts with the brand rules below or with the user's direction (for example the centred hero, pure white and pure black pages), the brand rules and the user win.

Also available: `work-while-away` (works through the project and leaves a report) and `suggest-automations` (proposes skills and hooks from past sessions).

## Brand rules that never change

- Name: Revolte. Tagline: "Your always-on Software Factory". Category: "The AI SDLC Platform for engineering teams".
- Only stat: "Up to 8x faster release cycles".
- Trust: SOC 2 Type 2, GDPR, zero code retention, BYOC. Never show Slack.
- The centred prompt box is the hero. CTAs: Start Free (console signup) and Book a Demo.
- Never call it a coding assistant, code generator, copilot, IDE or vibe-coding tool.
- Sentence case, no em dashes, no emoji, no "seamless", "unleash" or "elevate".
- No Stack Notch font. No heavy 3D scenes; small 3D-style icons are fine.

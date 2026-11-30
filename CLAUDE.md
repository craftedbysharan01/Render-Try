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

## Direction decisions (November 2026)

- Approved base: "Fields" (`revolte-next/src/v4`). Its pinned six-part scroll is the pattern to keep.
- Rejected, keep for reference only and never reuse their look or quality: v1 Live run, v2 Edition, v3 Telemetry, v5 Conversation, and `revolte-basalt`. Only two ideas carry forward: the 33-workflow wall and enterprise layout from v3, and the page-as-a-thread idea from v5.
- Wanted from older work: the Daylight line wireframes and Salt's platform architecture diagram (IDP band, Context, Workflows, Delivery Intelligence, Harness, inside a Governance frame), rebuilt with better type.
- Imagery: photoreal machined-metal macro shots (`public/img/m-b-*`, `m-w-*`) set the quality bar.
- Fonts: premium free-for-commercial faces only, self-hosted from Fontshare (`public/fonts`: Zodiak, Switzer, Clash Grotesk, Satoshi) plus Geist Mono. No basic defaults.

## Current base (30 November 2026, corrected)

- The base for all further work is `revolte-home/`: the client's own "Revolte Home" artifact (colour-field photographs, dark prompt hero with a run console, pinned "How every run works" walkthrough), plain HTML, CSS and JS. Keep its design direction. `revolte-home/AUDIT.md` lists the visual and logic problems being fixed. Work continues section by section from this base.
- The Figma "Okay" section (file "Website", page "v4 - Ideation") shows ideas only, not visuals to copy: the Evidence and Anatomy frames are about the thinking (explain one thing, show the evidence); the Horizon frame is about restraint and focus on the prompt box, it is not the hero; Institution is the feel for teaching pages (blog, resources, guides).
- Mix evidence-style explanation into the base's sections; do not rebuild the page in the Figma frames' look. `revolte-next/src/v8` ("Evidence") did that and was the wrong move; keep it for reference only.
- Not too enterprisey. The sitemap is a guide, not a restriction.
- Type: Satoshi for headings, body and UI; Geist Mono for small data labels. No Stack Notch, no Stack Text.
- Hero: no description paragraph, no "Sign in", the prompt is the focus with breathing room.
- Logo row: Fiserv, Kaseya, DCB Bank, Lucid, PAMS, AWS, Google Cloud, one quiet centred line at equal visual weight.

# Revolte homepage: handover

Date: 29 Nov 2026. This bundle has everything needed to continue locally.

## Start here (new account)
This bundle moves the whole project to another Claude account. In the new session, upload the zip, ask Claude to unzip it and read `HANDOVER.md` and `WONDERFUL-BLUEPRINT.md` first, then continue from "Where things stand".

The published links below belong to the personal account, and a new account cannot update them. Either share each one with the organisation account from its Share menu, or have Claude republish each folder from this bundle, which creates new links owned by the organisation.

## Live links (owned by the personal account)
- Home page, new system: https://claude.ai/artifact/1sm88CRRjedQD2sPCQaGrG (source `revolte-site/`)
- Basalt: https://claude.ai/artifact/6frWjAgmaKrsnsPnZ7J8Fh (source `revolte-basalt/`)
- Signal: https://claude.ai/artifact/Ecv78nn1daTpzhBAwLeYT7 (source `revolte-signal/`)
- Plain: https://claude.ai/artifact/RgZVeyWgLoi8wXuRf693n9 (source `revolte-plain/`)
- Daylight: https://claude.ai/artifact/1tY9mmpZf7nBtKSzD1mrdS (source `revolte-daylight/`)
- Salt sections kept for reuse: https://claude.ai/artifact/KFvK51CdBTBK4E1bvcgxWj (source `revolte-salt-sections/`)
- Index of all earlier directions (A to I): https://claude.ai/artifact/CsbWCSnEWNcnG9fp5pLaga (source `revolte-hero/`)
- Sitemap mock, the fixed base: https://claude.ai/artifact/3FgEjcQY8J8ZJM1UnQGt57
- Figma inspiration: https://www.figma.com/design/CKCwFzsQAPr1AXhGddsbR3/Website?node-id=12173-1278
- Reference sites: wonderful.ai (main), giga.ai, wafer.ai
- Empty repo for hosting: https://github.com/craftedbysharan01/render-try

## Folders in this bundle
- `inputs/`: the original brief (`revolte-website-hero-brief.md`) and the Directory Listing Master Kit (docx).
- `revolte-site/`: the new multi-page site. Home is built (`index.html`, `assets/site.css`, `assets/site.js`, `assets/home.*`). Later pages reuse the shared files.
- `revolte-basalt/`, `revolte-signal/`, `revolte-plain/`, `revolte-daylight/`: the four kept directions, one folder each.
- `revolte-salt-sections/`: Salt's platform and enterprise layouts, kept for reuse. The rest of Salt is in the file, hidden by CSS.
- `revolte-hero/`: every earlier variation (A to I), the index, and `wonderful-study/` with contact sheets of each wonderful.ai page.
- `WONDERFUL-BLUEPRINT.md`: the wonderful.ai study and the page-by-page plan for the sitemap.
- `tools/`: Playwright screenshot scripts and the 3D render pages.

## Where things stand (29 Nov 2026)
- The CEO saw the drafts. He liked the 3D directions most, found Basalt and Plain okay, and was not impressed overall ("Claude could do this"). The goal now is a site that makes people stop and start onboarding.
- Decision: build the whole site "exactly like wonderful.ai" in structure and craft, with the sitemap as the fixed base. Do not add, remove or rename sitemap pages.
- Home is built in that system and awaiting feedback. Next in the build order: Platform overview, Harness, Workflows and agents, Governance, Workflow library, one workflow page, Use cases, Enterprise, Pricing, then Customers, Trust Center and About.
- Biggest gap: real product screenshots or recordings of the Revolte console. Every console on Home is an HTML recreation in a named `data-slot`, ready to be replaced.
- Open calls for the owner: the sitemap has Slack integration pages (the brief says never show Slack); the sitemap's home headline is the category line (Home uses the tagline); the sitemap says "Context Management" (earlier drafts said "Context Studio").
- Images: five generated colour fields in `revolte-site/img/`; more would remove the visible repetition. AI video was not available in the old session; the prompts are below.
- Keys do not move. The OpenAI and Gemini keys were saved in the old cloud environment only. Add them again in the new environment through the secure credential form, never in chat.

## Run locally
The 3D pages (G, H, I and Basalt) use ES modules, so they won't open from `file://`. Serve them:

```bash
cd revolte-hero && python3 -m http.server 8780
```

Then open http://localhost:8780/index.html. Basalt works the same way from its own folder.

## The brief, unchanged
- **Name and positioning:**
  - Name: Revolte. Never "Revolt", and no "AI" suffix.
  - Tagline: "Your always-on Software Factory".
  - Category: "The AI SDLC Platform for engineering teams".
- **The only allowed stat:** "Up to 8x faster release cycles". Never 6x, 10x, 95%, 85% or 40%.
- **Trust:** SOC 2 Type 2, GDPR, zero code retention, BYOC.
- **Customers:** Fiserv, Kaseya, DCB Bank, Mohawk, Lucid. Then Indium, Hedge Legal, Carbon One, PAMS, Fieldpro, Swimlab, HR Opal.
- **Awards:** TiE50 Global Finalist 2026; Product Hunt #4 Product of the Day.
- **Integrations:** Jira, GitHub and Figma native; others via MCP. Never show Slack.
- **CTAs:**
  - Start free: https://console.revolte.ai/auth/signup
  - Book a demo: https://revolte.ai/contact
- **Banned descriptions:** never call it a coding assistant, code generator, copilot, IDE or vibe-coding tool.
- **Copy style:** sentence case, no em dashes, no emoji, no "seamless", "unleash" or "elevate".
- **Logos:** the logo never changes. Use real official logos only (all in `logos/`), never generic icons.
- **Visuals to avoid:** AI slop, neon, purple or mesh gradients, glows, glass orbs, robots, night skies, literal factory metaphors.
- **Hero:** the centred chat box is the hero, for acquisition. Never put it on the left or right.
- **Overall feel:** minimal yet enterprise (wonderful.ai, giga.ai, wafer.ai). Show workflow minimally.
- **Goal:** pick 5 final variations to show stakeholders.

## Where each direction stands
| Page | File | Status |
|---|---|---|
| A Signal | `A-signal.html` | Keep. Iteration 2 done: lighter headline, coral send button, anatomy track, platform system map, compact use cases, real logos. |
| B Plain | `B-plain.html` | Keep. Just reworked: pastel washes, product cards around the chat, pinned black "how it works" text scroll, SDLC drawn as a workflow into a sign-off gate, run record, new 8x (quarter of releases), Salt enterprise layout, "For developers" removed. |
| C Daylight | `C-daylight.html` | Keep. Just reworked: pale dunes photo (`img/c-day*.jpg`), full-width nav, chips, run line and "Workflow: Auto" removed, eyebrow moved to the hero foot, real customer logos. |
| D Run | `D-run.html` | Keep as an option. Not changed. |
| E Basalt | `revolte-basalt/index.html` | Keep. River replaced by the live three.js "Gates" hero (`js/gates.js`), plus `media/gate.mp4` and `media/tun.mp4` loops. `revolte-hero/E-basalt.html` is the old river version, unlisted. |
| F Salt | `F-salt.html` | Removed from the list but kept. The user likes its platform boxes (workflow agent, build test run, harness, IDP) and its enterprise layout; reuse them. |
| G Bench | `G-bench.html` | New. Light studio 3D, blocks on a rail through stations and a gate. Risk: reads as a conveyor, close to the "no factory" rule. |
| H Atrium | `H-atrium.html` | New. Dark scroll-driven corridor, a chamber per stage, coral gate, then the page turns light. |
| I Strata | `I-strata.html` | New. Editorial warm grey, live stack of seven plates, sign-off plate in coral. |

`index.html` lists G, H, I, E (as a link), A, B, C and D. The review switcher in `shared.js` (the `pages` array) lists A, B, C, D, G, H and I.

## Known issues to fix next
- **Basalt:** the coral gate halo is close to a glow, so tone it down. The Test label sits near the chips. The gate loop crops a frame corner at points.
- **Daylight:** the hero foot text is only just readable over the sand.
- **Plain:** the hero cards show only at 1340px and up. The Gate card sits under the review switcher at 1440 (review only).
- **G:** the run section is about 5 screens long. The gate arm looks like a pole mid-open. There's a gap on mobile in the final CTA.
- **H:** headless Chrome left the top of the canvas unpainted at the very bottom of the page; check in a real browser. Floating labels are hidden on mobile.
- **I:** the mobile run rail shows bars without labels. TiE50 uses a neutral star because there's no official logo file.
- **Everywhere:** the 3D was tested only with a software renderer, so check real phones. The DCB logo is a processed white PNG and reads more like text.

## Image and video generation
- **In the cloud session:** OpenAI images worked through the environment's saved key (`gpt-image-2.6-sunburst`, `/v1/images/generations` and `/v1/images/edits`). Locally you'll need your own key in an env var. The Gemini key had no image quota until billing is on.
- **Video wasn't available from the cloud session:** there's no Sora model on the OpenAI key, ElevenLabs video needs a paid plan, and Gemini isn't billed. All current motion is real three.js, with loops rendered by `tools/*-render.html`, Playwright frames and ffmpeg.
- **With ChatGPT and Gemini connected locally:** generate the clips below, then put each in the matching page as a muted, looping, inline video with a poster frame. Compress to about 2 to 4 MB:

```bash
ffmpeg -i in.mp4 -an -vf scale=1920:-2 -c:v libx264 -crf 26 -preset slow -movflags +faststart out.mp4
```

  Show only the poster to people with reduced motion turned on.

### Video prompts (16:9, 1080p+, 8 to 10 s, no audio)
Add to each: "Photoreal, shot on a cinema camera, very slow and calm motion, seamless loop where the last frame matches the first, no text, no logos, no people, no robots, no glowing orbs, no neon, no purple, no sci-fi interface graphics."

1. **Basalt hero:**
   > Extreme close-up macro shot gliding slowly across a dark graphite metal surface with fine machined parallel grooves, lit by a single soft overhead light. A thin bead of warm coral light travels steadily along one groove, splits into three parallel grooves, rejoins, then pauses at a precise seam cut across the surface. After a beat the seam lights up softly and the bead continues out of frame. Deep blacks, subtle reflections, shallow depth of field, premium industrial design photography mood.
2. **Light studio (G):**
   > Studio product shot on a seamless warm off-white background. Small matte ceramic blocks in off-white and graphite glide slowly along a precise grey track, one after another. They stop at a slim gate with a small coral indicator light. The light turns on, the gate lifts, and the blocks continue and settle neatly into a tidy stacked assembly. Soft diffused light, gentle shadows, high-end hardware photography in the style of a premium electronics brand. The camera drifts very slowly sideways.
3. **Dark corridor (H):**
   > A slow forward camera glide through a minimal dark architectural space made of tall matte charcoal planes and thin lines of cool white light, with light haze in the air. The space opens into a series of calm chambers. In the final chamber, one thin vertical line of warm coral light stands at a threshold. Restrained, monochrome, architectural photography mood, deep shadows, no people.
4. **Editorial object (I):**
   > Top-down, then slowly orbiting, shot of thin matte layers of warm grey and off-white paper-like material that slide in one by one and stack into a precise, perfectly aligned block on a mid-grey surface. The final top layer has a thin coral edge. Soft daylight from one side, crisp shadows, editorial still-life photography, calm and exact.
5. **Platform loop:**
   > Macro shot of a stack of thin dark graphite plates, slightly separated, slowly rotating. Fine lines of soft white light move between the layers like signals passing through, and one line glows warm coral briefly at the top layer. Black background, studio lighting, premium and minimal.
6. **Enterprise loop:**
   > Close-up of a heavy dark brushed-metal enclosure with a precise hinged lid closing slowly and sealing with a soft click motion. Fine machined edges catch a thin rim light. Black background, calm, secure, premium industrial photography.
7. **Final CTA background:**
   > Wide, slow aerial drift over a vast, calm, dark grey sand plain at dusk with subtle wind ripples forming long parallel lines toward the horizon. Muted, almost monochrome, faint warm light on the horizon. Minimal and quiet.

## Tech notes
- **Fonts** (self-hosted, OFL) live in `fonts/`: Stack Sans Notch/Text, Geist, Geist Mono, Host Grotesk, Instrument Serif and Funnel Display.
- **`shared.js` provides:** LOGO (the exact brand SVG), SIGNUP and DEMO URLs, the composer HTML and typed prompts, `mount()`, `makeNoise()` and the review switcher. The switcher hides inside iframes and under 700px.
- **three.js 0.170** is vendored in `vendor/`. Pages use an importmap: `{"three":"./vendor/three.module.min.js","three/addons/":"./vendor/addons/"}`.
- **Motion rules used everywhere:** transform and opacity only, 30fps caps, pause offscreen, DPR cap 1.5, prefers-reduced-motion fallbacks.
- **Checks:** at 1440x900 and 390x844 with `tools/snap.js`, `tools/full.js` and `tools/snapgl.js`. For 3D pages, point them at the http server.
- **Repo:** https://github.com/craftedbysharan01/render-try is empty (one README). It can host this site, for example on Render as a static site with the publish directory set to `revolte-hero`.

## Suggested next steps
1. Generate clips 1 to 3 and drop them into Basalt, G and H.
2. Fix the known issues above.
3. Choose the final 5 for stakeholders. A suggestion: Plain, Daylight, Basalt, Strata, plus Signal or Atrium.
4. Push the bundle to the repo and deploy it as a static site for a shareable URL.

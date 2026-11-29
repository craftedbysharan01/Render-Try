# Revolte website v3: hero brief for Claude Code

Paste this file into Claude Code as the first message (or save it as `CLAUDE.md` in the project folder). It is self-contained.

---

## 1. The job

Build the **hero section** of the new revolte.ai homepage as real code (HTML/CSS/JS, or Next.js if the project uses it), with real motion, rendered and checked in a browser at 1440x900 and 390x844 before showing it.

The hero has one job: **get a visitor to type a prompt and sign in.** Enterprise trust is the second job. Everything else on the page comes later, section by section.

Work on **one direction at a time**. Do not produce five options unless asked.

## 2. What Revolte is (positioning: do not change)

Source: *Revolte Directory Listing Master Kit* (Nov 2026). Copy these exactly.

- **Name:** Revolte (capital R, never "Revolt", no "AI" suffix).
- **Tagline:** Your always-on Software Factory
- **Category:** The AI SDLC Platform for engineering teams
- **Short description:** Revolte is an AI SDLC Platform: an always-on software factory where AI workflows and long-running agents deliver engineering work, and engineers sign off.
- **One-line value:** Ship up to 8x faster across the whole SDLC, with engineers in control.
- **Primary CTA:** Start free (https://console.revolte.ai/auth/signup). **Enterprise CTA:** Book a demo (https://revolte.ai/contact).
- **Never** call Revolte a coding assistant, code generator, copilot, IDE or vibe-coding tool.
- **Only allowed stat:** "Up to 8x faster release cycles". Banned: 6x, 10x, 95%, 85%, 40%.
- **Trust:** SOC 2 Type 2, GDPR, zero code retention, BYOC.
- **Customers you may name:** Fiserv, Kaseya, DCB Bank, Mohawk, Lucid (then Indium, Hedge Legal, Carbon One, PAMS, Fieldpro, Swimlab, HR Opal).
- **Awards:** TiE50 Global Finalist 2026; Product Hunt #4 Product of the Day.
- **Integrations:** native Jira, GitHub, Figma; others via MCP. **Do not show Slack.**
- **Platform pieces:** AI Workflows and Agents (Workflow Studio, Saved Agents), Context Studio, Revolte Harness, Revolte IDP and Platform, Governance, Delivery Intelligence.

Audience: B2B only. Engineering leaders (CTO, VP Engineering, Head of Platform) at mid to large enterprises, plus developers who try the product first. Revolte needs sign-ups and traction now (for funding), so anyone who lands must be able to start immediately, without the site turning consumer.

Competitors already saying "software factory": clears.ai ("Your AI Software Factory"), autonomyai.io ("The software factory for product teams"), factory.com. The **words cannot be the difference; the visual must be.**

## 3. Feedback so far (the most important section)

### Liked
- **wafer.ai**: premium B2B feel at first glance; small, precise feature visualisations; one idea per drawing.
- **wonderful.ai/ai-os**: very simple and plain, yet sells (they raised $550M Series C). Security cards just explain.
- **giga.ai**: build, observe, improve framing.
- **Current revolte.ai**: the "See it run" workflow section, black with orange, the 10x-style big metric treatment (but use 8x).
- **First Revolte site pages (Figma "v3 - New design" page: Infrastructure, DevX, Observability)**: depth and craft of assets. The "next era developer experience" section felt powerful.
- **Estate direction headline**: "One change. / Every repository." Two lines, second line greyed out. **Keep this headline treatment.**
- **Terrain direction idea**: the best concept so far ("Software delivery that knows your terrain"). Appreciated as thinking.
- **Prompt-first hero** with the real composer UI.

### Rejected (do not repeat)
- Anything that looks like AI slop, glowing night scenes, neon, purple gradients, mesh gradients ("gradients don't feel premium").
- Coral funnel of particles: "looks like a wine glass, a nighttime bar website".
- Ledger (audit sheet with signature), Signal (giant halftone "Always on."), Architecture (isometric layer stack): "purely bad".
- Terrain v1: contour background too dense and deep; the route between pins made it "a Google Maps platform", not intelligence. Pins, service names and plane-like markers are not wanted in a hero.
- Literal metaphors (factory floor plans, night sky for "always-on").
- Text-heavy rationale slides and boards. Show work, not slides.
- Using the user's reference images as proof of quality.
- Indian-scale or startup-template look. It must feel like a global studio made it.

### Standing rules
- **Logo never changes.** Colours, fonts and everything else may change, including going black and white with no orange.
- Real official logos for third-party tools. Never generic icons.
- Copy: human, sentence case, verb-led buttons, no em dashes, no emoji, no filler ("seamless", "unleash", "elevate").
- Simple at first glance; not too much to take in.

## 4. Brand assets

- **Revolte logo (SVG, keep exactly):** in the Website Figma file, page "v3.0 HFD", node `10572:153411`. Also inline at the end of this file.
- Current brand fonts: Stack Sans Notch (headlines), Playfair Display Italic (one accent word), Geist Mono (labels), Creato Display (body). Product UI uses Host Grotesk.
- Brand colours today: near-black `#0D0D0D` / `#141414`, coral `#FF473A`, off-white `#F9F9F9`. May change.
- Figma files:
  - Website: `CKCwFzsQAPr1AXhGddsbR3` (new work on page "v3 - New design", id `12044:2534`; brand references and the 42 reference images live there; "Brand Guidelines" page `11:69` is outdated).
  - Revolte 3.0 product: `l54mmj8h08TvFAl09nqb4z` (hero concept W01 on "Product UX" page, node `4699:563`; composer design).
- Sitemap mock (pages and sections of the new site): https://claude.ai/artifact/QLHL86AJ1QKFren2BT3xKt
- Master kit: `Revolte___Directory_Listing_Master_Kit_2.docx`.

## 5. Fonts

Use free, commercially licensed fonts. Sources the user approved:
- https://www.fontshare.com/ (Satoshi, General Sans, Switzer, Cabinet Grotesk, Clash Display, Supreme, Erode, Gambetta)
- https://uncut.wtf/
- https://open-foundry.com/
- https://bestfreefonts.com/
- https://fonts.google.com/

Self-host the woff2 files in the project. Check each licence allows commercial web use.

## 6. References in the user's Pinterest (account designersaran01)

Useful: Reboot "Rebooting the Creative Connection" (ASCII forms leaking in from the sides, empty centre), Hagongur Mountains map poster (thin contour lines on warm grey, restraint). Avoid: glossy blob AI heroes, glass orbs, robot faces.

## 7. How to work (what failed before, and what to do instead)

- **Do not design in Figma via scripts.** It produced diagram-like, cheap results. Build in code and look at real rendered pixels.
- Render every change in a headless browser at desktop and phone sizes, look at the screenshots, fix, repeat. Check several moments of any animation.
- Start each direction from **one insight about Revolte**, not from a visual genre.
- Look at reference sites live (motion matters on wafer.ai) before building.
- Animate only transform/opacity or a canvas; respect `prefers-reduced-motion`; keep it light on a normal laptop.
- Present the result as the page itself, with a short note: what it is, what changed, what is open. No slide decks.

## 8. Open questions for the user

- Keep coral at all, or go fully black and white on warm paper?
- Final headline: "Software delivery that knows your terrain" vs the kit tagline "Your always-on Software Factory".
- Hosting/build stack for the real site (Framer, Webflow or Next.js).

## Appendix: Revolte logo SVG

```svg
<svg width="117" height="24" viewBox="0 0 117 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M43.2954 11.104C44.2088 11.104 45.0941 10.7619 45.7501 10.1271C46.4166 9.48169 47.0091 8.52415 47.0091 7.15222C47.0091 4.59704 45.2457 2.54443 41.5055 2.54443H33.6055V20.9774H35.7392V12.6823H43.0591C43.9549 12.6823 44.7449 13.4723 44.7449 14.3928V20.9774H46.7464V14.3416C46.7464 13.6909 46.5013 13.0808 46.0992 12.6029C45.5755 11.9787 44.7767 11.6524 43.962 11.6524H43.2831V11.104H43.2954ZM41.2975 10.7337H35.7656V4.49124H41.2975C43.0891 4.49124 44.8507 5.54399 44.8507 7.60013C44.8507 9.65626 43.0873 10.7337 41.2975 10.7337Z" fill="#111110"/>
<path d="M55.3059 7.80859C50.8286 7.80859 49.1445 11.4165 49.1445 14.5237C49.1445 17.6308 50.8568 21.2916 55.3059 21.2916C59.0461 21.2916 60.7037 18.7629 61.2045 16.6574H59.0972C58.5435 18.3697 57.3585 19.5018 55.2794 19.5018C52.2517 19.5018 51.25 16.9219 51.1707 14.998H61.4408C61.573 11.1802 59.6245 7.80859 55.3059 7.80859ZM51.2236 13.6296C51.4334 11.7339 52.6184 9.60022 55.2794 9.60022C57.9404 9.60022 59.2559 11.8644 59.3617 13.6296H51.2236Z" fill="#111110"/>
<path d="M69.106 17.2638C68.9544 17.6676 68.8521 18.0538 68.7815 18.3624V19.4486H68.1643V18.3236C68.0903 18.0203 67.9809 17.65 67.8399 17.2638L64.3924 8.12402H62.2305L66.9441 20.9757H69.9983L74.7119 8.12402H72.5535L69.106 17.2638Z" fill="#111110"/>
<path d="M81.5349 7.80859C77.1105 7.80859 75.4775 11.443 75.4775 14.5501C75.4775 17.6572 77.1105 21.2916 81.5349 21.2916C85.9592 21.2916 87.5922 17.6572 87.5922 14.5501C87.5922 11.443 85.9328 7.80859 81.5349 7.80859ZM81.5349 19.6323C78.5071 19.6323 77.375 16.9201 77.375 14.5501C77.375 12.1801 78.5071 9.46796 81.5349 9.46796C84.5626 9.46796 85.6683 12.1801 85.6683 14.5501C85.6683 16.9201 84.5626 19.6323 81.5349 19.6323Z" fill="#111110"/>
<path d="M92.332 2.54297H90.1719V20.9759H92.332V2.54297Z" fill="#111110"/>
<path d="M96.0207 2.54297H93.8623V17.0276C93.8623 19.0802 95.2818 20.9776 97.7841 20.9776H99.6551V19.0291H97.9957C96.8901 19.0291 96.0225 18.1333 96.0225 17.0012V10.0745H99.6551V8.12592H96.0225V2.54297H96.0207Z" fill="#111110"/>
<path d="M107.158 7.80859C102.681 7.80859 100.997 11.4165 100.997 14.5237C100.997 17.6308 102.709 21.2916 107.158 21.2916C110.899 21.2916 112.556 18.7629 113.057 16.6574H110.95C110.396 18.3697 109.211 19.5018 107.132 19.5018C104.104 19.5018 103.103 16.9219 103.023 14.998H113.293C113.426 11.1802 111.477 7.80859 107.158 7.80859ZM103.078 13.6296C103.288 11.7339 104.473 9.60022 107.134 9.60022C109.795 9.60022 111.11 11.8644 111.216 13.6296H103.078Z" fill="#111110"/>
<path d="M24.7211 16.9888H18.916C18.7167 16.9888 18.6232 17.2339 18.7731 17.3661L22.9647 21.0781C23.0388 21.1434 23.134 21.1804 23.2328 21.1804H29.9725L25.5146 17.2885C25.2942 17.0963 25.0121 16.9905 24.7193 16.9905L24.7211 16.9888Z" fill="#111110"/>
<path d="M25.7041 8.73933C25.6812 8.52243 25.5806 8.31788 25.4025 8.1627L19.5533 3.07526C19.2394 2.80194 18.8374 2.65381 18.423 2.65381H2.49233C2.42003 2.65381 2.38652 2.74198 2.44119 2.78959L8.42796 8.10274C8.89879 8.51185 9.50011 8.73757 10.1244 8.73757H18.4353L5.58711 20.7182C5.41782 20.8875 5.53773 21.1784 5.77756 21.1784H13.7341L25.4466 9.46586C25.6477 9.26483 25.7323 8.99503 25.7041 8.73757V8.73933Z" fill="#111110"/>
</svg>
```

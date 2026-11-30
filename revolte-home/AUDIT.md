# Revolte home: audit and fix list

Base: the client's own artifact (Revolte Home, colour-field photographs, prompt hero, run walkthrough), copied unchanged into this folder as `index.html`, `assets/`, `img/`. The client likes its design direction. The job is to keep that direction and fix its problems, not to redesign it.

## Visual imbalance

1. Type. "Notch" and "Stack Text" are tracked so tightly that letters collide, and Notch is ruled out by the brand notes. Replace both with Satoshi (`fonts/satoshi-1.woff2` roman 300-900, `fonts/satoshi-2.woff2` italic). Display weight 500, tracking -0.03em at display sizes, -0.01em body; keep Geist Mono (`fonts/geist-mono-normal.woff2`) for the small data labels. Set one type scale and use it everywhere: display, h2, h3, lead, body, small, mono.
2. Hero. The prompt must be the focus with room around it. Remove the repeated logo in the category line (plain text only). Inside the prompt keep the text, one quiet source row (Jira, GitHub, Figma icons with "Reads Jira, GitHub and Figma") and the Start free button; drop the repo and workflow chips. Reduce the suggestion pills to one quiet row of at most three, or remove them. Replace "Rolling out to a team? Book a demo" with a single "Book a demo" link. No "Sign in" in the nav. The console below should start lower and read as a deliberate peek, not a cut-off panel.
3. Logo strip. One centred, quiet row at equal visual weight: fiserv.svg 23px, kaseya.svg 27px, dcb-white.png 20px, lucid.svg 21px, PAMS-logo.svg 19.5px, aws-runon.svg 28px, gcloud.svg 16px (heights tuned by ink area). No label on the left, no 8x claim on the right.
4. Vertical rhythm. Section gaps range from about 80px to 250px. Use one section padding token (clamp(96px, 12vh, 160px)) and one inner gap scale (8, 16, 24, 40, 64). Remove the dead bands after "Read the manifesto", above the 8x block and under the use-case card.
5. Platform cards. Column gap 8px, row gap about 90px: make them equal (16px). All six cards share one title size and one baseline for title and description; the Governance card needs a lighter image treatment or a scrim so its text passes contrast. Integrations row aligned to the same grid.
6. Use cases. The giant "Plan" word competes with the real title: remove it or make it a quiet watermark; fix the empty dark bar under the card; tabs must wrap cleanly.
7. Audience cards. Titles break 1 line vs 2 lines, so descriptions and "Open" buttons misalign: one title size that fits one line for all three (or reserve two lines), descriptions with equal min-height, buttons on one baseline. Remove the "D TRACK / L TRACK / S TRACK" labels.
8. Trust. Three-line headline, four link rows, then four cards with mismatched icon sizes and baselines: one compact block. Headline max two lines; the four facts (SOC 2 Type 2, GDPR, zero code retention, bring your own cloud) in one row with icons at one optical size and titles on one baseline; the four links as one quiet row or list below.
9. Essays. Each card has a large empty dark area where art is missing: either give each a cropped colour-field image (img/field-*.jpg) in that area or remove the area and tighten the cards.
10. Background rhythm. The page flips between dark, white and grey about fourteen times. Group sections into a few chapters so the background changes at most six or seven times.
11. Alignment. Everything sits on one 12-column grid with one max width and one gutter; headings share one left edge; mono eyebrow labels above headings are removed unless they carry information.

## Logic

1. Order. The run walkthrough ("How every run works": trigger, agents work, human sign-off, evidence step, artefact set) is the most concrete part and must come early. New order:
   1. Hero (prompt)
   2. Logos
   3. Statement: humans define intent, Revolte executes, evidence closes the work
   4. How every run works (the pinned walkthrough)
   5. Platform: six components and integrations
   6. Use cases: eight across the lifecycle
   7. Where do you want to start: three audiences, followed directly by the three steps (connect, run, review) with the Start free and Browse the workflow library buttons attached to that block
   8. Built to be reviewed (compact trust)
   9. Proof: up to 8x and the customer wall
   10. Why we build it this way (essays)
   11. FAQ
   12. Closing prompt and footer
2. One story. The hero console says "Upgrade Spring Boot to 3.3" while its activity feed reads PAY-482. Use the PAY-482 defect story everywhere a run is shown (console, walkthrough, three steps, pull request #3172, run R-3214, approver "Platform lead").
3. Repetition. "8x" appears three times: keep it once, in the proof block (brand line: "Up to 8x faster release cycles"). Customer logos appear twice: hero row keeps seven, the proof wall keeps the customers (remove the "Fieldpro" text placeholder). The three steps must not retell the walkthrough: they are about getting started (connect, run, review), keep the copy short.
4. Orphaned buttons. "Start Free" and "Browse the workflow library" sit alone in a black strip: attach them to the three-steps block.
5. Copy. Sentence case everywhere ("Start free", "Book a demo"). No em dashes. Never "coding assistant" for Revolte itself (the FAQ question comparing against AI coding assistants is fine).

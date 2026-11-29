# Revolte site blueprint, modelled on wonderful.ai

Captured live on 29 Nov 2026 at 1440 and 390 wide. The Revolte sitemap mock is the fixed base: no page, title or nav item is added, removed or renamed here. Wonderful supplies the page grammar and the craft level only; none of its copy is reused.

- Contact sheets (one per wonderful page): this folder, `home.jpg`, `aios.jpg`, `agents.jpg`, `systems.jpg`, `gateway.jpg`, `wonders.jpg`, `deployment.jpg`, `transformation.jpg`, `customers.jpg`, `about.jpg`, `banking.jpg`.
- Full-size captures: `/tmp/claude-0/-home-user/dea9e1ac-0e03-553e-9d3a-a55ca0b78328/scratchpad/shots/w-<page>-d.png` (desktop), `w-<page>-m.png` (mobile), `w-<page>-hero.png`, plus `w-gw-s*.png` (gateway pinned scroller) and `w-home-s*.png` (home statement reveal).
- Raw measurements: `/tmp/claude-0/-home-user/dea9e1ac-0e03-553e-9d3a-a55ca0b78328/scratchpad/wstudy/tokens.json`.

## 1. What wonderful actually is

It is a Framer site. There is no WebGL, no 3D and no canvas anywhere. Every page is built from five ingredients:

1. **Motion-blur photography and soft blurred colour fields with film grain.** One per product, used as that product's identity: grey sea for AI OS, sky blue for Agents, red-orange for Systems, amber-green for Gateway, indigo dusk for Wonders. The same image returns on that product's card everywhere else on the site.
2. **Real product UI**, shown large and sharp on top of those fields (the Gateway dashboard, agent builder panels, chat threads). Small UI fragments float as chips over the photography.
3. **One very light display face at large sizes with tight tracking**, and a neutral sans for everything else.
4. **Hard alternation of black and white sections**, full bleed, with 120px vertical padding.
5. **A few scroll moments only**: a statement paragraph whose words darken as you scroll, a pinned product scroller on Gateway, tabbed panels, a horizontal customer carousel.

The premium feeling comes from restraint and consistency, not effects: two fonts, two weights, almost no borders, no shadows, no gradients drawn in CSS, one button style, and photography doing all the colour.

Where a visitor stops:
- **Home hero:** a full-bleed video of a product session being typed, blurred behind the headline. It reads as "this is a real product working" within one second.
- **Gateway hero:** the dashboard rising out of the colour field, then a pinned black section where a model list scrolls inside a frame.
- **Home statement:** a 48px paragraph revealed word by word.
- **Customers:** a wall of 50+ photo cards with logos. Volume itself is the argument.
- **Industry pages:** a 200px one-word headline over a photograph.

## 2. Measured design system

| Token | Value |
|---|---|
| Display font | ABC Favorit Light, weight 300 only |
| Text font | Inter 400 (500 for small UI labels) |
| h1 | 64px / 67px, tracking -3.84px (-0.06em). Wonders uses 72px; industry pages use 200px / 210px, -12px |
| h2 | 48px / 50.4px, tracking -1.92px (-0.04em) |
| h3 | 32px / 36.8px, -1.28px (cards); 24 to 26px / 30px, about -1.05px (small cards) |
| Lead paragraph | Inter 20px / 25px, -0.4px |
| Body | Inter 17px / 21.8px, -0.34px; small 14px / 17px |
| Product lockup | wordmark + product name in the display face, about 20px, centred above the h1 |
| Colours | #080808 and #000 (dark), #FFFFFF and #FAFAFA (light), #F5F5F5 (panels), text #FAFAFA on dark, #171719 and #393939 on light, muted #777 and #6B6B6B, on dark rgba(255,255,255,.55 to .7) |
| Accent | none. Colour comes only from photography and product UI |
| Containers | 1280 to 1400px content with 60px side padding at 1440; some bands run to 1680 |
| Section rhythm | 120px top and bottom; hero 100vh or about 850px; final CTA band about 500px |
| Radii | 6 to 8px on cards and media, 12px on large panels, full pill on buttons |
| Borders and shadows | 1px hairlines at about 8 to 10% between feature cells; no shadows |
| Buttons | white pill, black text, 36 to 37px high in content, 50px in the hero, Inter 12 to 14px; secondary is an outlined pill. No icons, no arrows |
| Nav | fixed, transparent over the hero, about 60px; logo left, five links, language pill and one white CTA right. It switches to a light translucent bar once past the hero. An announcement bar sits above it on first load |
| Footer | black, logo + line + CTA left, five link columns, and the wordmark set huge and cropped at the bottom edge |
| Motion | fade and 20px rise on entry; word-by-word colour reveal; pinned scroller; hover on cards is a slight image scale. Nothing bounces |

Mobile (390): the same order, single column, h1 about 40px, cards stack, carousels become swipe rows, the pinned scroller becomes a plain stack.

## 3. Page grammar

Every product page uses the same seven beats, in this order:

1. **Identity hero:** blurred colour field, product lockup, h1, one-line lead. Optionally the product UI rising from the bottom edge.
2. **"What it changes" row:** three tall cards mixing product UI, photography and a caption.
3. **"How it is built" split on black:** a left list of four or five capabilities (accordion, one open), and a right media panel that changes with the open item.
4. **Proof carousel:** customer story cards with photo, logo and one line.
5. **Feature grid on white:** 4 x 2 small cells, icon, title, two lines, hairline dividers.
6. **Enterprise list:** oversized two-tone heading, then full-width rows with a title left and two lines right.
7. **Cross-sell row, final CTA band, footer.** The four product cards return, each with its own colour field.

## 4. Anatomy of each wonderful page

### Home (6,575px)
| # | Section | Layout | Visual | Motion |
|---|---|---|---|---|
| 1 | Hero | full-bleed, text bottom-left, two pills, logo row at the foot | background video of product use, blurred and dimmed | video loop |
| 2 | Customer stories | h2 left, arrows right, horizontal cards 4:5 | photo + centred logo + caption | drag carousel |
| 3 | Statement | centred 48px paragraph on white | none | words darken on scroll |
| 4 | Platform band | grey sea image, dot matrix, lockup, h2, pill | UI chips typing on the dot grid | chips type and move |
| 5 | Two cards | 2 columns on dark, photo top, text and pill below | motion-blur photos | fade in |
| 6 | Industries | centred h2, pill tabs, one large photo panel with a huge word | photo per tab | tab cross-fade |
| 7 | Team band | blurred colour, h2 left, text right, two large link tiles | colour field | hover |
| 8 | Footer | columns + cropped giant wordmark | | |

### AI OS (platform overview, 6,441px)
| # | Section | Layout | Visual |
|---|---|---|---|
| 1 | Hero | centred lockup + h1 over grey sea and dot matrix | typing chips |
| 2 | Infrastructure | black split: h2 and one open item left, layered stack diagram right on a blue field | glassy stack of labelled layers; the active layer lights up as the left item changes |
| 3 | Products | h2, four tall colour-field cards with lockup, line and pill | one colour per product |
| 4 | Advantages | h2 + lead, 3 x 2 cells with icon, hairlines | line icons |
| 5 | Enterprise | white, two-tone heading, four full-width rows | none |
| 6 | CTA band, footer | blue field | |

### Agents (5,962px)
Hero (sky field) → three tall cards (UI, photo, UI) → black split "built for real work" with a five-item list and a media panel of floating tool chips → customer carousel on black → white 4 x 2 feature grid → deployment split → cross-sell → CTA.

### Systems (6,118px)
Hero (red-orange field) → white split: h2 and three short points left, photo of a person with product UI on a laptop right → black three-cell row → black 2 x 2 grid of dashboard screenshots, each captioned → white split with photo cards → cross-sell → CTA.

### AI Gateway (7,295px), the strongest product page
Hero (amber-green field) with the full dashboard rising out of it → **pinned black section, 2,160px tall**, where a framed model list scrolls and one row is highlighted → two-tone problem statement with a side note → 2 x 2 dark cards, each with a real UI fragment on top and title and two lines below → further UI cards → cross-sell → CTA.

### Wonders (6,634px)
72px h1 with a pill → product frame over a mountain photo → black: h2 and three photo cards with UI chips → white: three stacked text blocks, large left heading, generous whitespace → black: three security cells → cross-sell → CTA.

### Deployment (4,417px)
Hero over blurred people photo → white: h2 left, a large "40+" number right, two photo cards for the two roles → black: "from led to owned" with phase tabs and a progress bar ending at a big percentage → white: four deployment cells (multi-tenant, single-tenant, own cloud, on-prem) → CTA.

### AI transformation (4,350px)
Statement h1 over blur → white long-form essay split (title left, text right) → numbered principles as an accordion → two large link tiles → CTA.

### Customers (7,285px)
Dark, h1 left with lead right, logo wall, filter, then a masonry wall of photo and video story cards (7 videos) → footer.

### About (4,709px)
Light, h1 left over a wide photo → three essay splits (title left, text right, one inline image) → investor logos → four story tiles → CTA.

### Industry: Banking (6,191px)
Photo hero with a 200px word and a side note, logo row → customer stories (three cards) → black three-cell outcomes → white split: accordion of five process areas with a photo → "why us" two-tone heading and four rows each with a black isometric line illustration → CTA.

Not captured: the hover mega-menu (it did not open under automation; the footer columns show the same structure) and the Trust Center, which is hosted off-site.

## 5. The Revolte base (from the sitemap mock)

**Top nav, unchanged:** Platform (Overview; Workflows, agents and templates; Harness; Context Management; IDP and Platform; Delivery Intelligence; Governance; Integrations) · Solutions (by job: eight use cases + All use cases; by role: Developers, Platform teams, Engineering leaders, Security and compliance) · Workflows · Pricing · Enterprise · Resources (Manifesto, Guides, Glossary, Compare, Blog, Customers, Changelog, Trust Center) · Docs · Sign in · Book a Demo · Start Free.

**Footer, unchanged:** Platform, Solutions (by job, by role), Workflows and Resources, Company (About, Manifesto, Contact, Partners, Newsroom), Trust and legal.

**Flags, not changes:**
- The mock has a Slack integration page and a Slack registry entry. The brief says never show Slack. Keep the page in the sitemap; leave Slack out of every visual, logo row and diagram until this is decided.
- The mock's home h1 is "The AI SDLC platform for engineering teams". The brief's tagline is "Your always-on Software Factory" with that line as the category. Use the tagline as h1 and the category as the lockup line above it, as in all current drafts.
- The mock calls the component "Context Management"; earlier drafts said "Context Studio". Use the sitemap name.
- Customers pages are placeholders with no names. The brief allows the named customers and logos; use them in logo rows and keep story cards honest (no invented metrics).
- Body copy in the mock is placeholder; structure and titles are the proposal.

## 6. Mapping: every Revolte page to a wonderful template

| Revolte page(s) | Count | Follows | Notes |
|---|---|---|---|
| Home | 1 | Home | chat-first hero replaces the two pills; see 7.1 |
| Platform (overview) | 1 | AI OS | stack diagram = the six components |
| Workflows, agents and templates; Harness; Context Management; IDP and Platform; Delivery Intelligence; Governance | 6 | Gateway / Agents | one colour field each; see 7.3 |
| Integrations (index) | 1 | AI OS advantages grid + Gateway "connectivity" card | real logos by category |
| Integration detail pages | 9 | Systems split, short | reads / writes / workflows that use it |
| Use cases (index) | 1 | Home industries tabs + AI OS product cards | eight cards |
| Use case pages | 8 | Industry (Banking) | giant one-word hero; see 7.5 |
| Industries: financial services | 1 | Industry (Banking) | |
| Role pages (for/…) | 4 | Deployment | "what you stop doing / keep", steps, questions |
| Workflows (library) | 1 | Customers wall | filterable wall of 33 workflow cards |
| Workflow category pages | 8 | Customers wall, filtered | |
| Workflow detail pages | 33 | Gateway, shortened | run diagram as the hero product UI; see 7.6 |
| Workflow request | 1 | Contact | form |
| Enterprise | 1 | AI OS enterprise rows + Deployment | |
| Deployment options | 1 | Deployment "deploy anywhere" | three models |
| Pricing; Credits | 2 | no wonderful equivalent | build in the same system: plan cards on white, comparison table, FAQ rows |
| Customers (index); customer stories | 4 | Customers; story = About essay split | |
| Trust Center; integration registry; registry entries | 11 | AI OS enterprise rows, then plain tables | |
| About | 1 | About | |
| Manifesto | 1 | AI transformation | eight principles as the numbered accordion |
| Resources; Guides (index + 4); Compare (index + 1); Glossary (index + terms); Blog (index, categories, posts); Changelog; Community; Partners; Newsroom | many | About essay split for long-form; Customers wall for indexes | one article template, one index template |
| Start Free; Book a Demo; Contact; thanks pages | 5 | Contact | short, form-first |
| Terms, Privacy, Cookies, 404 | 4 | Legal | plain text template |

Ten templates cover the whole sitemap: home, platform overview, component, use case, workflow detail, wall index, role, essay/article, pricing, form/legal.

## 7. Section plans for the key pages

Revolte colour fields (the equivalent of wonderful's per-product photography; each one is a single generated still or 8-second loop, heavily blurred with grain, reused wherever that component appears):

| Component | Field |
|---|---|
| Platform overview | graphite sea, near-monochrome |
| Workflows, agents and templates | warm coral into sand |
| Harness | steel blue |
| Context Management | moss green into grey |
| IDP and Platform | pale sky |
| Delivery Intelligence | amber dusk |
| Governance | deep ink with one thin coral line |

Coral stays reserved for the human sign-off gate inside product UI.

### 7.1 Home
| # | Section (from the mock) | Borrowed pattern | Revolte content | Visual to make | Motion |
|---|---|---|---|---|---|
| 1 | Hero | Home hero, but centred | category line, "Your always-on Software Factory", the chat box, customer logo row, trust line | background loop of a real run in the product (ticket read, plan, sandboxes, tests, gate), blurred and dimmed. The chat is sharp on top | typed prompts; on send, the background run sharpens for a moment, then the signup opens |
| 2 | Definition + "Humans define intent. Revolte executes." | Home statement | one paragraph, 48px | none | words darken on scroll |
| 3 | One platform, six components | AI OS stack + four product cards | six component cards, each on its own field, Integrations as a seventh slim row | six fields + small UI chip per card | hover scales the field |
| 4 | 8 use cases across the lifecycle | Home industries tabs | eight pill tabs, one large panel with the use case name set huge | one photo or field per use case | tab cross-fade |
| 5 | A trigger, a gate, an exit path, an evidence step | Gateway pinned scroller | one run, four pinned steps | real run UI: trigger, gate with Approve, exit branch, evidence record | pinned; the UI advances per step |
| 6 | Where do you want to start? | Home two cards | Developers, Engineering leaders, Security and compliance | three photo cards | fade |
| 7 | From a ticket to evidence in three steps | Agents three tall cards | Connect, Run, Review | UI fragment per card | |
| 8 | Built to be reviewed | AI OS enterprise rows | Governance, Trust Center, For security teams, Enterprise + real SOC 2 and GDPR badges | none | |
| 9 | Why we build it this way | About story tiles | three blog cards | | |
| 10 | FAQ | AI transformation accordion | | | |
| 11 | Bring AI execution to your engineering team | CTA band | the chat again + Book a Demo | field | |

### 7.2 Platform overview
Hero on the graphite field with a dot matrix and chips naming run stages → black split "Six components, one record": left accordion of the six, right a layered stack diagram where the active layer lights (Governance wraps the stack) → "From trigger to evidence" as a pinned run → integrations logo grid (Jira, GitHub, Figma native; the rest through MCP) → FAQ rows → link tile to the engineering leader view → CTA.

### 7.3 Component page (six pages, one template)
| # | Mock section | Pattern | Visual |
|---|---|---|---|
| 1 | h1 + Definition | Gateway hero | the component's real screen rising out of its field |
| 2 | Problem statement h2 | Gateway two-tone statement with side note | none |
| 3 | What it does (six items) | Gateway 2 x 3 UI cards | six real UI fragments, one per capability |
| 4 | Four steps | Deployment phase tabs + progress bar | step UI |
| 5 | Where you see it in the workflow library | customer carousel | three workflow cards |
| 6 | Controls and governance | AI OS enterprise rows | none |
| 7 | FAQ | accordion | |
| 8 | The rest of the platform | cross-sell row | the other components' fields |

Harness example: the hero shows four live sandboxes for one run; the six cards are sandbox per run, golden-path templates, pinned commit, masked data, scoped permissions, teardown on every path.

### 7.4 Enterprise and deployment options
Enterprise: statement hero → "Four things reviewers look for" as four rows → "A path from review to scale" (Align, Review, Pilot, Publish, Extend) as the Deployment phase tabs with a progress bar → "What stays with you" as three cells → FAQ → four review tiles → CTA. Deployment options: three models (Hosted, Dedicated, Customer-controlled) as the four-cell "deploy anywhere" row with AWS and Google Cloud marks.

### 7.5 Use case page (eight pages)
Hero with the use case name at 160 to 200px over a photo → Definition as the statement → "How it reaches a pull request today" as a two-tone problem → "Four changes to the work" as four rows, each with a black line illustration → "What Revolte executes, what humans approve" as a two-column split with the gate in coral → workflows in this use case as a card wall → "How each workflow runs" as an accordion of run diagrams → CTA.

### 7.6 Workflow detail (33 pages)
Hero: workflow name, one line, and its run diagram as the product UI (trigger, nodes, gate, exit) → "Trigger, inputs and outputs" as three cells → "How it is designed to run" pinned, step by step → "How this workflow closes" (evidence) → "Good fit, and not a fit" as a two-column split → "What it connects to" logo row → "What the run will not do" rows → related workflows → "Start free and run a workflow" with the chat prefilled for this workflow.

### 7.7 Workflow library
Customers-wall layout: h1 left, counts right, category filter pills (the eight groups), then a wall of 33 cards. Each card shows the run shape as a small diagram, so the wall itself demonstrates the product.

### 7.8 Pricing
Four plan cards on white (Free, Starter, Growth, Enterprise) → "What is always included" as four cells → comparison table with hairlines → FAQ rows → credits link tile → CTA.

## 8. Gap analysis against our current drafts

The CEO's reaction ("Claude could do this", liked the 3D pages more than Plain or Basalt) is consistent with what the comparison shows. What wonderful has and Plain, Basalt, Signal and Daylight lack:

1. **Real product on screen.** Wonderful shows its actual dashboards, large and sharp, on every product page. Our drafts show hand-drawn SVG diagrams and mock cards that stand in for the product. This is the largest gap and the main reason the drafts read as generated. Fix: real screenshots or recordings of the Revolte console, redrawn at high fidelity only where a screen does not exist yet.
2. **Art-directed photography.** Every wonderful page has photographic colour that no CSS produces. Our drafts are flat fills, dither or one stock-like photo. Fix: a commissioned or generated family of motion-blur stills and loops, one per component, consistent grain and lens.
3. **A distinctive display typeface.** ABC Favorit Light at 64px with -6% tracking is half of wonderful's look. Geist at 400 reads as a default. Revolte's own Stack Sans Notch at weight 200 to 300 (it is in the sitemap mock's font set) should be the display face everywhere, tracked tight.
4. **A multi-page system.** Wonderful is convincing because eleven pages share one grammar. We have shown single homepages. A CEO judges a homepage against whole sites.
5. **Proof density.** Customer logo rows, a story carousel on most pages and a wall of 50+ stories. We show five logos once.
6. **Scale contrast.** 200px words, 100vh heroes, 120px section padding. Our sections are evenly sized and evenly dense.
7. **Fewer, bigger ideas per section.** One heading, one visual. Plain in particular puts several small ideas in each band.

What we have that wonderful lacks, and should keep:
- **A chat-first hero that converts.** Wonderful's only CTA is "Get in touch". Ours lets the visitor type the work and start.
- **Motion that explains the product** (the run, the gate). Wonderful's motion is atmospheric only.
- **Real 3D**, which the CEO responded to. Use it in one place with purpose (the pinned run or the platform stack), not as a page theme.

Honest limit: matching wonderful exactly needs assets a layout cannot fake: real product captures and a photo and video set. Without them the result will again look like a capable draft.

## 9. Wow moments to engineer

1. **The hero runs your sentence.** Behind the centred chat, a real run plays, blurred. As the visitor types, stage labels resolve from their words (repo, ticket, framework). On send, the run snaps into focus for a second and hands off to signup with the prompt carried over.
2. **The pinned run.** One section, pinned for four screens: trigger, agents working in sandboxes, the gate holding in coral with a named approver, evidence filed. Real UI, one step per scroll.
3. **The platform stack.** Six layers on a field; scrolling the list lights each layer and Governance closes around all of them. This is the one place for 3D.
4. **The workflow wall.** 33 run shapes, filterable, each opening its page. Volume as proof.
5. **Use case heroes.** One word at 200px over a photograph.
6. **The footer.** The Revolte wordmark set huge and cropped, exact logo artwork, unaltered.

## 10. Onboarding pull

- The chat is the hero on Home and returns in every final CTA band and on each workflow page, prefilled for that workflow.
- Every page ends with the same two actions: Start Free (primary, through the chat) and Book a Demo (secondary pill).
- Sending a prompt goes to `/start` (console signup) with the prompt and UTM preserved, as the mock's Start page specifies.
- Suggestion pills under the chat come from the eight use cases, with Jira, GitHub and Figma marks only.
- The nav keeps Sign in, Book a Demo and Start Free exactly as in the sitemap.

## 11. Shared components

Nav with mega-menu (Platform, Solutions, Resources) and scroll state · announcement bar · footer with cropped wordmark · chat composer · identity hero · product hero with rising UI · giant-word hero · statement reveal · tall card row · black split with accordion and media panel · pinned run scroller · feature cell grid · UI card grid · enterprise rows · phase tabs with progress bar · story carousel · card wall with filter pills · logo row · FAQ accordion · link tiles · cross-sell row · CTA band · essay split · plan cards and comparison table · form block.

## 12. Build order

1. Design system and shared components (type, colour fields, nav, footer, composer, CTA band).
2. Home.
3. Platform overview.
4. Harness (sets the component template).
5. Workflows, agents and templates.
6. Governance.
7. Workflow library (the wall).
8. One workflow detail: Framework upgrades.
9. Use cases index + Forward engineering.
10. Enterprise + Deployment options.
11. Pricing.
12. Customers + Trust Center + About.

Then the remaining component, use case, role and workflow pages are fills of existing templates, and resources, blog, glossary and legal use the essay and wall templates.

Assets needed before step 2 to reach wonderful's level: console screenshots or recordings for a run, the gate, Harness sandboxes, the workflow editor and Delivery Intelligence; seven colour-field stills or loops; eight use case photographs.

/* Revolte site: shared nav, footer, chat composer and reveals. No modules, works from file://. */
var LOGO = `<svg viewBox="0 0 117 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-label="Revolte"><path d="M43.2954 11.104C44.2088 11.104 45.0941 10.7619 45.7501 10.1271C46.4166 9.48169 47.0091 8.52415 47.0091 7.15222C47.0091 4.59704 45.2457 2.54443 41.5055 2.54443H33.6055V20.9774H35.7392V12.6823H43.0591C43.9549 12.6823 44.7449 13.4723 44.7449 14.3928V20.9774H46.7464V14.3416C46.7464 13.6909 46.5013 13.0808 46.0992 12.6029C45.5755 11.9787 44.7767 11.6524 43.962 11.6524H43.2831V11.104H43.2954ZM41.2975 10.7337H35.7656V4.49124H41.2975C43.0891 4.49124 44.8507 5.54399 44.8507 7.60013C44.8507 9.65626 43.0873 10.7337 41.2975 10.7337Z"/><path d="M55.3059 7.80859C50.8286 7.80859 49.1445 11.4165 49.1445 14.5237C49.1445 17.6308 50.8568 21.2916 55.3059 21.2916C59.0461 21.2916 60.7037 18.7629 61.2045 16.6574H59.0972C58.5435 18.3697 57.3585 19.5018 55.2794 19.5018C52.2517 19.5018 51.25 16.9219 51.1707 14.998H61.4408C61.573 11.1802 59.6245 7.80859 55.3059 7.80859ZM51.2236 13.6296C51.4334 11.7339 52.6184 9.60022 55.2794 9.60022C57.9404 9.60022 59.2559 11.8644 59.3617 13.6296H51.2236Z"/><path d="M69.106 17.2638C68.9544 17.6676 68.8521 18.0538 68.7815 18.3624V19.4486H68.1643V18.3236C68.0903 18.0203 67.9809 17.65 67.8399 17.2638L64.3924 8.12402H62.2305L66.9441 20.9757H69.9983L74.7119 8.12402H72.5535L69.106 17.2638Z"/><path d="M81.5349 7.80859C77.1105 7.80859 75.4775 11.443 75.4775 14.5501C75.4775 17.6572 77.1105 21.2916 81.5349 21.2916C85.9592 21.2916 87.5922 17.6572 87.5922 14.5501C87.5922 11.443 85.9328 7.80859 81.5349 7.80859ZM81.5349 19.6323C78.5071 19.6323 77.375 16.9201 77.375 14.5501C77.375 12.1801 78.5071 9.46796 81.5349 9.46796C84.5626 9.46796 85.6683 12.1801 85.6683 14.5501C85.6683 16.9201 84.5626 19.6323 81.5349 19.6323Z"/><path d="M92.332 2.54297H90.1719V20.9759H92.332V2.54297Z"/><path d="M96.0207 2.54297H93.8623V17.0276C93.8623 19.0802 95.2818 20.9776 97.7841 20.9776H99.6551V19.0291H97.9957C96.8901 19.0291 96.0225 18.1333 96.0225 17.0012V10.0745H99.6551V8.12592H96.0225V2.54297H96.0207Z"/><path d="M107.158 7.80859C102.681 7.80859 100.997 11.4165 100.997 14.5237C100.997 17.6308 102.709 21.2916 107.158 21.2916C110.899 21.2916 112.556 18.7629 113.057 16.6574H110.95C110.396 18.3697 109.211 19.5018 107.132 19.5018C104.104 19.5018 103.103 16.9219 103.023 14.998H113.293C113.426 11.1802 111.477 7.80859 107.158 7.80859ZM103.078 13.6296C103.288 11.7339 104.473 9.60022 107.134 9.60022C109.795 9.60022 111.11 11.8644 111.216 13.6296H103.078Z"/><path d="M24.7211 16.9888H18.916C18.7167 16.9888 18.6232 17.2339 18.7731 17.3661L22.9647 21.0781C23.0388 21.1434 23.134 21.1804 23.2328 21.1804H29.9725L25.5146 17.2885C25.2942 17.0963 25.0121 16.9905 24.7193 16.9905L24.7211 16.9888Z"/><path d="M25.7041 8.73933C25.6812 8.52243 25.5806 8.31788 25.4025 8.1627L19.5533 3.07526C19.2394 2.80194 18.8374 2.65381 18.423 2.65381H2.49233C2.42003 2.65381 2.38652 2.74198 2.44119 2.78959L8.42796 8.10274C8.89879 8.51185 9.50011 8.73757 10.1244 8.73757H18.4353L5.58711 20.7182C5.41782 20.8875 5.53773 21.1784 5.77756 21.1784H13.7341L25.4466 9.46586C25.6477 9.26483 25.7323 8.99503 25.7041 8.73757V8.73933Z"/></svg>`;
const MARK = {
  jira: (mono) => `<svg viewBox="0 0 24 24" aria-label="Jira"><path fill="${mono ? 'currentColor' : '#2684FF'}" d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z"/></svg>`,
  github: () => `<svg viewBox="0 0 24 24" aria-label="GitHub"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  figma: (mono) => mono
    ? `<svg viewBox="0 0 38 57" aria-label="Figma"><g fill="currentColor"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" opacity=".85"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" opacity=".7"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" opacity=".55"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" opacity=".4"/></g></svg>`
    : `<svg viewBox="0 0 38 57" aria-label="Figma"><path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>`,
};
const SIGNUP = "https://console.revolte.ai/auth/signup";
const DEMO = "https://revolte.ai/contact";
const UP = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 10V2M6 2L2.5 5.5M6 2L9.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const BASE = document.documentElement.dataset.base || "./";
const U = p => BASE + p;
const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Sitemap. Do not add, remove or rename entries here. */
const SITE = {
  platform: [
    ["Overview", "What the platform is and how its parts fit.", "platform/index.html"],
    ["Workflows, agents and templates", "Compose, fork and run.", "platform/workflows-and-agents/index.html"],
    ["Harness", "Sandboxed, permissioned execution.", "platform/harness/index.html"],
    ["Context Management", "Your codebase as a graph.", "platform/context-management/index.html"],
    ["IDP and Platform", "Portal, golden paths, evidence.", "platform/idp-platform/index.html"],
    ["Delivery Intelligence", "Outcome, cost and cycle time.", "platform/delivery-intelligence/index.html"],
    ["Governance", "Gates, permissions, audit.", "platform/governance/index.html"],
    ["Integrations", "Where Revolte connects.", "platform/integrations/index.html"],
  ],
  jobs: [
    ["Plan and specify", "use-cases/plan-and-specify/index.html"],
    ["Forward engineering", "use-cases/forward-engineering/index.html"],
    ["Quality engineering", "use-cases/quality-engineering/index.html"],
    ["Non-functional assurance", "use-cases/non-functional-assurance/index.html"],
    ["Modernisation and migration", "use-cases/modernisation-and-migration/index.html"],
    ["Fleet operations", "use-cases/fleet-operations/index.html"],
    ["Run and operate", "use-cases/run-and-operate/index.html"],
    ["One-off assessments", "use-cases/one-off-assessments/index.html"],
    ["All use cases", "use-cases/index.html"],
  ],
  roles: [
    ["Developers", "for/developers/index.html"],
    ["Platform teams", "for/platform-teams/index.html"],
    ["Engineering leaders", "for/engineering-leaders/index.html"],
    ["Security and compliance", "for/security-compliance/index.html"],
  ],
  resources: [
    ["Manifesto", "manifesto/index.html"], ["Guides", "guides/index.html"], ["Glossary", "glossary/index.html"], ["Compare", "compare/index.html"],
    ["Blog", "blog/index.html"], ["Customers", "customers/index.html"], ["Changelog", "changelog/index.html"], ["Trust Center", "trust-center/index.html"],
  ],
  company: [["About", "about/index.html"], ["Manifesto", "manifesto/index.html"], ["Contact", "contact/index.html"], ["Partners", "partners/index.html"], ["Newsroom", "newsroom/index.html"]],
  legal: [["Trust Center", "trust-center/index.html"], ["Terms", "terms/index.html"], ["Privacy", "privacy/index.html"], ["Cookies", "cookies/index.html"], ["llms.txt", "llms.txt"]],
};
const A = (l, h, c = "") => `<a ${c ? `class="${c}" ` : ""}href="${U(h)}">${l}</a>`;

function navHTML() {
  const m = (l, d, h) => `<a class="m" href="${U(h)}"><span>${l}</span>${d ? `<small>${d}</small>` : ""}</a>`;
  return `<header class="nav" id="nav"><div class="wrap in">
    <a class="logo" href="${U("index.html")}" aria-label="Revolte home">${LOGO}</a>
    <nav class="links" aria-label="Main">
      <div class="it"><button type="button" aria-haspopup="true" aria-expanded="false">Platform</button>
        <div class="mega"><div class="wrap min"><div><div class="mh">Platform</div><p>One platform, six components and the connections between them.</p></div>
          <div class="cols">${SITE.platform.map(p => m(...p)).join("")}</div></div></div></div>
      <div class="it"><button type="button" aria-haspopup="true" aria-expanded="false">Solutions</button>
        <div class="mega"><div class="wrap min"><div><div class="mh">Solutions</div><p>8 use cases across the lifecycle, and a path for each role.</p></div>
          <div class="cols two"><div class="grp split"><b>By job</b>${SITE.jobs.map(p => m(p[0], "", p[1])).join("")}</div><div class="grp"><b>By role</b>${SITE.roles.map(p => m(p[0], "", p[1])).join("")}</div></div></div></div></div>
      <div class="it">${A("Workflows", "workflows/index.html")}</div>
      <div class="it">${A("Pricing", "pricing/index.html")}</div>
      <div class="it">${A("Enterprise", "enterprise/index.html")}</div>
      <div class="it"><button type="button" aria-haspopup="true" aria-expanded="false">Resources</button>
        <div class="mega"><div class="wrap min"><div><div class="mh">Resources</div><p>How we think about AI execution, written down.</p></div>
          <div class="cols">${SITE.resources.map(p => m(p[0], "", p[1])).join("")}</div></div></div></div>
      <div class="it">${A("Docs", "r-out/docs/index.html")}</div>
    </nav>
    <div class="right">
      <a class="pill out" href="${DEMO}">Book a demo</a>
      <a class="pill" href="${SIGNUP}">Start free</a>
      <button type="button" class="burger" aria-label="Menu" aria-expanded="false" aria-controls="mobmenu"><i></i><i></i></button>
    </div></div></header>
  <nav class="mobmenu" id="mobmenu" aria-label="Mobile">
    <details><summary>Platform</summary><div>${SITE.platform.map(p => A(p[0], p[2])).join("")}</div></details>
    <details><summary>Solutions</summary><div>${SITE.jobs.concat(SITE.roles).map(p => A(p[0], p[1])).join("")}</div></details>
    ${A("Workflows", "workflows/index.html", "top")}${A("Pricing", "pricing/index.html", "top")}${A("Enterprise", "enterprise/index.html", "top")}
    <details><summary>Resources</summary><div>${SITE.resources.map(p => A(p[0], p[1])).join("")}</div></details>
    ${A("Docs", "r-out/docs/index.html", "top")}
    <div class="acts"><a class="pill out" href="${DEMO}">Book a demo</a><a class="pill" href="${SIGNUP}">Start free</a></div>
  </nav>`;
}

function footHTML() {
  const ul = a => `<ul>${a.map(p => `<li>${A(p[0], p[p.length - 1])}</li>`).join("")}</ul>`;
  return `<footer class="foot"><div class="wrap"><div class="grid">
    <div class="brand">${LOGO}<p>Your always-on Software Factory. The AI SDLC Platform for engineering teams.</p><a class="pill" href="${SIGNUP}">Start free</a></div>
    <div><h2 class="fh">Platform</h2>${ul(SITE.platform)}</div>
    <div><h2 class="fh">Solutions by job</h2>${ul(SITE.jobs)}</div>
    <div><h2 class="fh">By role</h2>${ul(SITE.roles)}<h2 class="fh sub">Workflows</h2>${ul([["Browse the library", "workflows/index.html"], ["Request a workflow", "workflows/request/index.html"]])}</div>
    <div><h2 class="fh">Resources</h2>${ul([["Resources", "resources/index.html"]].concat(SITE.resources.slice(0, 7)))}</div>
    <div><h2 class="fh">Company</h2>${ul(SITE.company)}<h2 class="fh sub">Trust and legal</h2>${ul(SITE.legal)}</div>
  </div>
  <div class="legal"><span>© 2026 Revolte</span><span>SOC 2 Type 2 · GDPR · Zero code retention · BYOC</span><span>${A("LinkedIn", "r-out/linkedin/index.html")} · ${A("X", "r-out/x/index.html")} · ${A("YouTube", "r-out/youtube/index.html")} · ${A("GitHub", "r-out/github/index.html")}</span></div>
  </div><div class="wrap big" aria-hidden="true">${LOGO}</div></footer>`;
}

const PROMPTS = [
  "Turn PAY-482 into a tested pull request",
  "Upgrade Spring Boot to 3.3 across every payments service",
  "Fix every critical CVE before Friday's release",
  "Build the new checkout flow from the Figma file",
  "Plan our Oracle to Postgres migration with parity checks",
];
const SUGG = [
  ["Jira ticket to pull request", "Turn PAY-482 into a tested pull request"],
  ["Fix critical CVEs", "Fix every critical CVE before Friday's release"],
  ["Upgrade a framework", "Upgrade Spring Boot to 3.3 across every payments service"],
];
function chatHTML({ sugg = true } = {}) {
  return `<div class="chat"><form action="${SIGNUP}" method="get">
      <textarea name="prompt" rows="2" placeholder=" " aria-label="Describe the engineering work"></textarea>
      <div class="ph" aria-hidden="true"><span class="t"></span><span class="caret"></span></div>
      <div class="bar">
        <span class="src"><span class="ic" aria-hidden="true">${MARK.jira()}${MARK.github()}${MARK.figma()}</span><span>Reads Jira, GitHub and Figma</span></span>
        <button class="send" type="submit"><span>Start free</span><i>${UP}</i></button>
      </div></form>
    ${sugg ? `<div class="sugg" role="group" aria-label="Example prompts">${SUGG.map(s => `<button type="button" data-p="${s[1]}">${s[0]}</button>`).join("")}</div>` : ""}</div>`;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
function initChat(root) {
  const ta = root.querySelector("textarea"), el = root.querySelector(".ph .t"), form = root.querySelector("form");
  const emit = () => root.dispatchEvent(new CustomEvent("prompt", { detail: ta.value, bubbles: true }));
  ta.addEventListener("input", emit);
  ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
  root.querySelectorAll(".sugg button").forEach(b => b.addEventListener("click", () => { ta.value = b.dataset.p; ta.focus(); emit(); }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const q = ta.value.trim() || el.textContent.trim();
    root.dispatchEvent(new CustomEvent("send", { detail: q, bubbles: true }));
    const url = SIGNUP + "?prompt=" + encodeURIComponent(q) + "&utm_source=site&utm_medium=chat";
    setTimeout(() => { location.href = url; }, REDUCE ? 0 : 900);
  });
  if (REDUCE) { el.textContent = PROMPTS[0]; return; }
  (async () => {
    for (let i = 0; ; i++) {
      const s = PROMPTS[i % PROMPTS.length];
      for (let k = 1; k <= s.length; k++) { el.textContent = s.slice(0, k); if (!ta.value) root.dispatchEvent(new CustomEvent("ghost", { detail: el.textContent, bubbles: true })); await wait(26 + Math.random() * 38); }
      await wait(2600);
      for (let k = s.length; k >= 0; k -= 3) { el.textContent = s.slice(0, k); await wait(12); }
      await wait(350);
    }
  })();
}

function mountSite() {
  document.querySelectorAll("[data-nav]").forEach(n => n.outerHTML = navHTML());
  document.querySelectorAll("[data-foot]").forEach(n => n.outerHTML = footHTML());
  document.querySelectorAll("[data-chat]").forEach(n => { n.innerHTML = chatHTML({ sugg: n.dataset.chat !== "bare" }); initChat(n); });
  document.querySelectorAll("[data-logo]").forEach(n => n.innerHTML = LOGO);
  const nav = document.getElementById("nav"), mm = document.getElementById("mobmenu");
  if (nav) {
    const hero = document.querySelector("[data-hero]");
    const tones = [...document.querySelectorAll("[data-tone=dark], .foot")];
    const on = () => {
      nav.classList.toggle("solid", scrollY > (hero ? hero.offsetHeight - 70 : 40));
      nav.classList.toggle("dk", tones.some(t => { const r = t.getBoundingClientRect(); return r.top <= 32 && r.bottom > 32; }));
    };
    on(); addEventListener("scroll", on, { passive: true });
    nav.querySelectorAll(".it").forEach(it => {
      if (!it.querySelector(".mega")) return;
      it.addEventListener("mouseenter", () => nav.classList.add("menu"));
      it.addEventListener("mouseleave", () => { nav.classList.remove("menu"); it.classList.remove("open"); });
      const b = it.querySelector("button");
      b.addEventListener("click", () => { const o = it.classList.toggle("open"); nav.classList.toggle("menu", o); b.setAttribute("aria-expanded", o); });
      it.addEventListener("mouseleave", () => b.setAttribute("aria-expanded", "false"));
      it.addEventListener("focusout", e => { if (!it.contains(e.relatedTarget)) { it.classList.remove("open"); nav.classList.remove("menu"); b.setAttribute("aria-expanded", "false"); } });
      it.addEventListener("keydown", e => { if (e.key === "Escape" && it.classList.contains("open")) { it.classList.remove("open"); nav.classList.remove("menu"); b.setAttribute("aria-expanded", "false"); b.focus(); } });
    });
    const bg = nav.querySelector(".burger");
    bg.addEventListener("click", () => { const o = mm.classList.toggle("on"); nav.classList.toggle("mob", o); nav.classList.toggle("menu", o); bg.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; });
  }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rv").forEach(n => io.observe(n));
}

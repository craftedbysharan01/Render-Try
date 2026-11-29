/* Shared pieces: logo (exact paths from brand file, fill switched to currentColor), nav, composer. */
var LOGO = `<svg viewBox="0 0 117 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-label="Revolte"><path d="M43.2954 11.104C44.2088 11.104 45.0941 10.7619 45.7501 10.1271C46.4166 9.48169 47.0091 8.52415 47.0091 7.15222C47.0091 4.59704 45.2457 2.54443 41.5055 2.54443H33.6055V20.9774H35.7392V12.6823H43.0591C43.9549 12.6823 44.7449 13.4723 44.7449 14.3928V20.9774H46.7464V14.3416C46.7464 13.6909 46.5013 13.0808 46.0992 12.6029C45.5755 11.9787 44.7767 11.6524 43.962 11.6524H43.2831V11.104H43.2954ZM41.2975 10.7337H35.7656V4.49124H41.2975C43.0891 4.49124 44.8507 5.54399 44.8507 7.60013C44.8507 9.65626 43.0873 10.7337 41.2975 10.7337Z"/><path d="M55.3059 7.80859C50.8286 7.80859 49.1445 11.4165 49.1445 14.5237C49.1445 17.6308 50.8568 21.2916 55.3059 21.2916C59.0461 21.2916 60.7037 18.7629 61.2045 16.6574H59.0972C58.5435 18.3697 57.3585 19.5018 55.2794 19.5018C52.2517 19.5018 51.25 16.9219 51.1707 14.998H61.4408C61.573 11.1802 59.6245 7.80859 55.3059 7.80859ZM51.2236 13.6296C51.4334 11.7339 52.6184 9.60022 55.2794 9.60022C57.9404 9.60022 59.2559 11.8644 59.3617 13.6296H51.2236Z"/><path d="M69.106 17.2638C68.9544 17.6676 68.8521 18.0538 68.7815 18.3624V19.4486H68.1643V18.3236C68.0903 18.0203 67.9809 17.65 67.8399 17.2638L64.3924 8.12402H62.2305L66.9441 20.9757H69.9983L74.7119 8.12402H72.5535L69.106 17.2638Z"/><path d="M81.5349 7.80859C77.1105 7.80859 75.4775 11.443 75.4775 14.5501C75.4775 17.6572 77.1105 21.2916 81.5349 21.2916C85.9592 21.2916 87.5922 17.6572 87.5922 14.5501C87.5922 11.443 85.9328 7.80859 81.5349 7.80859ZM81.5349 19.6323C78.5071 19.6323 77.375 16.9201 77.375 14.5501C77.375 12.1801 78.5071 9.46796 81.5349 9.46796C84.5626 9.46796 85.6683 12.1801 85.6683 14.5501C85.6683 16.9201 84.5626 19.6323 81.5349 19.6323Z"/><path d="M92.332 2.54297H90.1719V20.9759H92.332V2.54297Z"/><path d="M96.0207 2.54297H93.8623V17.0276C93.8623 19.0802 95.2818 20.9776 97.7841 20.9776H99.6551V19.0291H97.9957C96.8901 19.0291 96.0225 18.1333 96.0225 17.0012V10.0745H99.6551V8.12592H96.0225V2.54297H96.0207Z"/><path d="M107.158 7.80859C102.681 7.80859 100.997 11.4165 100.997 14.5237C100.997 17.6308 102.709 21.2916 107.158 21.2916C110.899 21.2916 112.556 18.7629 113.057 16.6574H110.95C110.396 18.3697 109.211 19.5018 107.132 19.5018C104.104 19.5018 103.103 16.9219 103.023 14.998H113.293C113.426 11.1802 111.477 7.80859 107.158 7.80859ZM103.078 13.6296C103.288 11.7339 104.473 9.60022 107.134 9.60022C109.795 9.60022 111.11 11.8644 111.216 13.6296H103.078Z"/><path d="M24.7211 16.9888H18.916C18.7167 16.9888 18.6232 17.2339 18.7731 17.3661L22.9647 21.0781C23.0388 21.1434 23.134 21.1804 23.2328 21.1804H29.9725L25.5146 17.2885C25.2942 17.0963 25.0121 16.9905 24.7193 16.9905L24.7211 16.9888Z"/><path d="M25.7041 8.73933C25.6812 8.52243 25.5806 8.31788 25.4025 8.1627L19.5533 3.07526C19.2394 2.80194 18.8374 2.65381 18.423 2.65381H2.49233C2.42003 2.65381 2.38652 2.74198 2.44119 2.78959L8.42796 8.10274C8.89879 8.51185 9.50011 8.73757 10.1244 8.73757H18.4353L5.58711 20.7182C5.41782 20.8875 5.53773 21.1784 5.77756 21.1784H13.7341L25.4466 9.46586C25.6477 9.26483 25.7323 8.99503 25.7041 8.73757V8.73933Z"/></svg>`;

const SIGNUP = "https://console.revolte.ai/auth/signup";
const DEMO = "https://revolte.ai/contact";
const ARROW = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 9L9 3M9 3H4M9 3V8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const UP = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 10V2M6 2L2.5 5.5M6 2L9.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* Official marks (Simple Icons paths for Jira and GitHub; Figma's five-shape mark). mono=true renders in currentColor. */
const MARK = {
  jira: (mono) => `<svg viewBox="0 0 24 24" aria-label="Jira"><path fill="${mono ? 'currentColor' : '#2684FF'}" d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z"/></svg>`,
  github: () => `<svg viewBox="0 0 24 24" aria-label="GitHub"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  figma: (mono) => mono
    ? `<svg viewBox="0 0 38 57" aria-label="Figma"><g fill="currentColor"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" opacity=".85"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" opacity=".7"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" opacity=".55"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" opacity=".4"/></g></svg>`
    : `<svg viewBox="0 0 38 57" aria-label="Figma"><path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>`,
};

function navHTML(opts = {}) {
  return `<nav class="nav">
    <a class="logo" href="#" aria-label="Revolte home">${LOGO}</a>
    <div class="links"><a href="#">Platform</a><a href="#">Solutions</a><a href="#">Workflows</a><a href="#">Enterprise</a><a href="#">Pricing</a><a href="#">Docs</a></div>
    <div class="right"><a class="signin" href="${SIGNUP}">Sign in</a><a class="btn ghost ${opts.demoClass || ''}" href="${DEMO}">Book a demo</a></div>
    <button class="burger" aria-label="Menu"><i></i><i></i></button>
  </nav>`;
}

const PROMPTS = [
  "Upgrade Spring Boot to 3.3 across every payments service",
  "Turn PAY-482 into a tested pull request",
  "Fix every critical CVE before Friday's release",
  "Build the new checkout flow from the Figma file",
  "Write the migration plan for our Oracle to Postgres move",
];

function composerHTML({ mono = false, sendLabel = "Start free", repo = "acme/payments" } = {}) {
  return `<form class="composer" action="${SIGNUP}" method="get">
    <div class="core">
      <textarea name="prompt" rows="2" placeholder=" " aria-label="Describe the engineering work"></textarea>
      <div class="ph"><span class="t"></span><span class="caret"></span></div>
      <div class="bar">
        <span class="chip">${MARK.github()}<span>${repo}</span></span>
        <span class="chip hide-m"><svg viewBox="0 0 14 14" fill="none"><rect x="1.5" y="1.5" width="4" height="4" rx="1" stroke="currentColor"/><rect x="8.5" y="8.5" width="4" height="4" rx="1" stroke="currentColor"/><path d="M5.5 3.5h3a2 2 0 0 1 2 2v3" stroke="currentColor"/></svg><span>Forward engineering</span></span>
        <span class="tools"><span title="Jira">${MARK.jira(mono)}</span><span title="GitHub">${MARK.github()}</span><span title="Figma">${MARK.figma(mono)}</span></span>
        <button class="send" type="submit"><span>${sendLabel}</span><span class="ic">${UP}</span></button>
      </div>
    </div>
  </form>`;
}

function typePrompts(root) {
  const el = root.querySelector(".ph .t");
  if (!el) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { el.textContent = PROMPTS[0]; return; }
  let i = 0;
  const run = async () => {
    for (;;) {
      const s = PROMPTS[i % PROMPTS.length];
      for (let k = 1; k <= s.length; k++) { el.textContent = s.slice(0, k); await wait(28 + Math.random() * 40); }
      await wait(2200);
      for (let k = s.length; k >= 0; k -= 2) { el.textContent = s.slice(0, k); await wait(12); }
      await wait(300); i++;
    }
  };
  run();
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function mount(opts = {}) {
  document.querySelectorAll("[data-nav]").forEach((n) => (n.outerHTML = navHTML(opts)));
  document.querySelectorAll("[data-composer]").forEach((n) => {
    n.outerHTML = composerHTML({ ...opts, ...n.dataset });
  });
  document.querySelectorAll(".composer").forEach((c) => {
    typePrompts(c);
    const ta = c.querySelector("textarea");
    ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); c.submit(); } });
  });
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("ready")));
}

/* Small value-noise helper used by the canvas directions. */
function makeNoise(seed = 7) {
  const p = new Uint8Array(512);
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const perm = [...Array(256).keys()].sort(() => rnd() - 0.5);
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const grad = (h, x, y, z) => { const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
  return function (x, y, z = 0) {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return lerp(lerp(lerp(grad(p[AA] & 15, x, y, z), grad(p[BA] & 15, x - 1, y, z), u), lerp(grad(p[AB] & 15, x, y - 1, z), grad(p[BB] & 15, x - 1, y - 1, z), u), v),
      lerp(lerp(grad(p[AA + 1] & 15, x, y, z - 1), grad(p[BA + 1] & 15, x - 1, y, z - 1), u), lerp(grad(p[AB + 1] & 15, x, y - 1, z - 1), grad(p[BB + 1] & 15, x - 1, y - 1, z - 1), u), v), w);
  };
}

/* Review switcher: only when viewed directly, not inside the index previews. */
(function () {
  if (window.top !== window || innerWidth < 700) return;
  const here = location.pathname.split('/').pop();
  const pages = [['A-signal.html', 'A'], ['B-plain.html', 'B'], ['C-daylight.html', 'C'], ['D-run.html', 'D'], ['G-bench.html', 'G'], ['H-atrium.html', 'H'], ['I-strata.html', 'I']];
  if (!pages.some(p => p[0] === here)) return;
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;z-index:50;right:8px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:2px;padding:4px;border-radius:999px;background:rgba(20,20,19,.86);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 0 0 1px rgba(255,255,255,.08),0 10px 30px -10px rgba(0,0,0,.5);font:500 12px/1 "Geist Mono",monospace';
  el.innerHTML = `<a href="index.html" style="padding:7px 8px;border-radius:999px;color:#bbb;font-size:10.5px">All</a>` + pages.map(([h, n]) =>
    `<a href="${h}" style="padding:7px 8px;font-size:10.5px;border-radius:999px;color:${h === here ? '#111' : '#bbb'};background:${h === here ? '#F2F0EB' : 'transparent'}">${n}</a>`).join('');
  addEventListener('DOMContentLoaded', () => document.body.appendChild(el));
  if (document.readyState !== 'loading') document.body.appendChild(el);
})();

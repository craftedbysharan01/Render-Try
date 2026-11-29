/* Home page behaviour. */
mountSite();

/* Hero: a live run behind the chat. It takes its title from whatever is being typed. */
(() => {
  const hero = document.getElementById("hero"), title = document.getElementById("hxTitle"), st = document.getElementById("hxSt");
  const rail = [...document.querySelectorAll("#hxRail div")], lanes = [...document.querySelectorAll("#hxLanes .lane")], log = document.getElementById("hxLog");
  const chat = document.getElementById("heroChat");
  if (!title) { chat.addEventListener("send", () => hero.classList.add("sent")); return; }
  const LOG = [
    ["read", "PAY-482 and 2,184 files of context"], ["plan", "4 services, 14 modules affected"], ["sandbox", "r-3214-01 to 04 created"],
    ["build", "javax to jakarta in payments-api"], ["build", "spring-boot 2.7.18 to 3.3.4"], ["test", "ledger-service 62 of 62 passed"],
    ["test", "risk-engine 91 of 91 passed"], ["scan", "0 critical, 0 high"], ["gate", "waiting for Platform lead"],
  ];
  let typed = false;
  chat.addEventListener("ghost", e => { if (!typed) title.textContent = e.detail || "New run"; });
  chat.addEventListener("prompt", e => { typed = !!e.detail; title.textContent = e.detail || "New run"; });
  chat.addEventListener("send", () => hero.classList.add("sent"));
  const set = t => {
    // t: 0..1 through the run, holding at the gate
    const stage = Math.min(5, Math.floor(t * 6));
    rail.forEach((d, i) => { d.classList.toggle("done", i < stage); d.classList.toggle("now", i === stage); d.style.setProperty("--p", i === stage ? (t * 6 - stage).toFixed(2) : 0); });
    lanes.forEach((l, i) => { const p = Math.max(0, Math.min(1, (t * 6 - 1.6 - i * 0.35) / 2.6)); l.querySelector("i").style.setProperty("--p", p.toFixed(2)); l.lastElementChild.textContent = p >= 1 ? "done" : Math.round(p * 100) + "%"; });
    const n = Math.min(LOG.length, Math.floor(t * (LOG.length + 0.5)) + 1);
    log.innerHTML = LOG.slice(Math.max(0, n - 6), n).map(([a, b]) => `<div><b${a === "gate" ? ' class="co"' : ""}>${a}</b> ${b}</div>`).join("");
    const gate = stage === 5;
    st.textContent = gate ? "Waiting for sign-off" : "Running"; st.classList.toggle("wait", gate);
  };
  if (REDUCE) { set(0.62); return; }
  let t = 0.34, vis = true;
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(hero);
  set(t);
  setInterval(() => { if (!vis || document.hidden) return; t += 0.012; if (t > 1.25) t = 0.02; set(Math.min(t, 0.99)); }, 400);
})();

/* Product tour: real console screens, one per tab. */
(() => {
  const T = [
    ["Describe", "chat", "Say what to build or fix. Pick the repository, the environment and the model."],
    ["Answer", "run", "Revolte asks only what changes the build, with the recommended answer already selected."],
    ["Read the code", "run-code", "Every change lands on a branch you can read file by file, with a terminal beside it."],
    ["Preview", "run-preview", "A live preview runs in its own sandbox before anything reaches main."],
    ["Make it a workflow", "canvas", "Turn a run that worked into a workflow: a trigger, agents and actions you can edit node by node."],
    ["Start from a template", "templates", "Tested templates for build, review, test, security and ops."],
  ];
  const tabs = document.getElementById("tourTabs"), frame = document.getElementById("tourFrame"), cap = document.getElementById("tourCap");
  if (!tabs) return;
  tabs.innerHTML = T.map((t, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${t[0]}</button>`).join("");
  frame.innerHTML = T.map((t, i) => `<img src="img/product/${t[1]}.webp" alt="Revolte console: ${t[0].toLowerCase()}" loading="lazy"${i === 0 ? ' class="on"' : ""}>`).join("");
  const bt = [...tabs.children], im = [...frame.children];
  let cur = 0, auto = true, vis = false;
  const go = i => { cur = i; bt.forEach((b, k) => b.setAttribute("aria-selected", k === i)); im.forEach((m, k) => m.classList.toggle("on", k === i)); cap.textContent = T[i][2]; };
  bt.forEach(b => b.addEventListener("click", () => { auto = false; go(+b.dataset.i); }));
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(frame);
  go(0);
  if (!REDUCE) setInterval(() => { if (auto && vis && !document.hidden) go((cur + 1) % T.length); }, 4800);
})();

/* Statement: words darken as you scroll through. */
(() => {
  const p = document.getElementById("statement");
  const words = p.textContent.trim().split(/\s+/);
  p.innerHTML = words.map(w => `<span>${w}</span>`).join(" ");
  const sp = [...p.children];
  if (REDUCE) { sp.forEach(s => s.classList.add("on")); return; }
  let tick = false;
  const up = () => {
    tick = false;
    const r = p.getBoundingClientRect(), vh = innerHeight;
    const k = Math.max(0, Math.min(1, (vh * 0.86 - r.top) / (r.height + vh * 0.42)));
    const n = Math.round(k * sp.length);
    sp.forEach((s, i) => s.classList.toggle("on", i < n));
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(up); } }, { passive: true });
  up();
})();

/* Use cases: eight tabs, one large panel. */
(() => {
  const UC = [
    ["Plan", "Plan and specify", "Epics expanded into stories, and options papers with cost, blast radius and risk.", ["Requirement grooming and decomposition", "Solution blueprint"], "plan-and-specify", "sand", "70% 30%"],
    ["Build", "Forward engineering", "Stories implemented, tested and raised as reviewed pull requests, including triage and defect resolution.", ["Full stack feature development", "Mobile app development", "Triage and defect resolution", "API and integration development", "Data pipeline development", "Pipeline optimisation"], "forward-engineering", "hero", "50% 82%"],
    ["Assure", "Quality engineering", "Test estates designed to be generated, migrated and kept current, with coverage mapped to risk.", ["Regression test automation", "Accessibility testing", "Flaky test triage", "Test case migration", "Test case rationalisation"], "quality-engineering", "steel", "50% 70%"],
    ["Secure", "Non-functional assurance", "Findings designed to reach remediated and verified, with audit evidence from the delivery record.", ["Performance testing", "Security testing and remediation", "VAPT testing and remediation", "Resilience testing", "SOC 2 evidence capture", "Open-source compliance"], "non-functional-assurance", "sea", "50% 70%"],
    ["Modernise", "Modernisation and migration", "Frameworks, legacy programs and databases moved to a target, with equivalence proven per unit.", ["Framework upgrades", "Legacy code migration", "Database migration"], "modernisation-and-migration", "amber", "50% 20%"],
    ["Operate", "Fleet operations", "One change applied across the estate in managed waves, with closure evidenced per repository.", ["Vulnerability remediation", "SBOM maintenance", "Documentation refresh", "Cloud resource FinOps", "Snowflake cost optimisation"], "fleet-operations", "steel", "50% 10%"],
    ["Run", "Run and operate", "Incidents triaged against the live codebase under a human commander, with the record assembled as it runs.", ["Incident management", "Automated production support", "Production support runbook generation", "Release notes generation"], "run-and-operate", "amber", "50% 90%"],
    ["Assess", "One-off assessments", "Fixed-scope assessments that read an estate into the graph and produce a ranked, evidenced backlog.", ["AWS Well-Architected review", "Vendor code assessment"], "one-off-assessments", "sand", "10% 60%"],
  ];
  const tabs = document.getElementById("ucTabs"), panel = document.getElementById("ucPanel");
  tabs.innerHTML = UC.map((u, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${u[1]}</button>`).join("");
  panel.innerHTML = UC.map((u, i) => `<a class="pn${i === 0 ? " on" : ""}" href="use-cases/${u[4]}/index.html" data-slot="usecase-${u[4]}">
    <div class="field grain"><img src="img/field-${u[5]}.jpg" alt="" loading="lazy" style="object-position:${u[6]}"></div><div class="shade"></div>
    <div class="topr"><span>0${i + 1} / 08</span><span>${u[3].length} workflows</span></div>
    <div class="word">${u[0]}</div>
    <div class="meta"><div><h3 class="h3">${u[1]}</h3><p>${u[2]}</p></div><div class="wf">${u[3].map(w => `<span>${w}</span>`).join("")}</div></div></a>`).join("");
  const bt = [...tabs.children], pn = [...panel.children];
  let cur = 0, auto = true, vis = false;
  const go = i => { cur = i; bt.forEach((b, k) => b.setAttribute("aria-selected", k === i)); pn.forEach((p, k) => p.classList.toggle("on", k === i)); };
  bt.forEach(b => b.addEventListener("click", () => { auto = false; go(+b.dataset.i); }));
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(panel);
  if (!REDUCE) setInterval(() => { if (auto && vis && !document.hidden) go((cur + 1) % UC.length); }, 4200);
})();

/* Pinned run: one scene per step. */
(() => {
  const track = document.getElementById("runTrack"), steps = [...document.querySelectorAll("#runSteps .stp")], sc = [...document.querySelectorAll("#runStage .sc")];
  if (REDUCE || matchMedia("(max-width:760px)").matches) return;
  let cur = -1, tick = false;
  const up = () => {
    tick = false;
    const r = track.getBoundingClientRect(), span = r.height - innerHeight;
    const k = Math.max(0, Math.min(0.999, -r.top / span));
    const i = Math.floor(k * sc.length);
    if (i === cur) return; cur = i;
    steps.forEach((s, n) => s.classList.toggle("on", n === i));
    sc.forEach((s, n) => s.classList.toggle("on", n === i));
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(up); } }, { passive: true });
  steps.forEach((s, n) => s.addEventListener("click", () => { const r = track.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * ((n + 0.5) / sc.length), behavior: "smooth" }); }));
  up();
})();

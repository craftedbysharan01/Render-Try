/* Home page behaviour. */
mountSite();

/* Hero: the Revolte console behind the chat, built in HTML, running the PAY-482 story. */
(() => {
  const hero = document.getElementById("hero"), chat = document.getElementById("heroChat"), host = document.getElementById("heroCon");
  if (!host) return;
  const root = mountConsole(host, "run");
  chat.addEventListener("send", () => hero.classList.add("sent"));
  if (REDUCE) { consoleProgress(root, 0.62); return; }
  let t = 0.1, vis = true;
  new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(hero);
  consoleProgress(root, t);
  setInterval(() => { if (!vis || document.hidden) return; t += 0.01; if (t > 1.2) t = 0.1; consoleProgress(root, Math.min(t, 0.99)); }, 400);
})();

/* Product tour: real console screens, one per tab. */
(() => {
  const T = [
    ["Ticket", "home", "Paste the ticket, or let a Jira trigger start the run. Pick the repository and the environment."],
    ["Question", "run", "Revolte reads the ticket and the code, then asks only what changes the fix. The recommended answer is selected."],
    ["Fix", "code", "It reproduces the bug as a failing test, then fixes it on a branch in a sandbox scoped to this run."],
    ["Sign-off", "gate", "The run stops. A named approver sees the diff, the tests and the scan, then approves or sends it back."],
    ["Evidence", "evidence", "Red before, green after, a clean re-scan and the ticket closed. The record is attached to the pull request."],
    ["Workflow", "canvas", "Save the run as a workflow: a Jira trigger, two agents, a sign-off gate and a pull request."],
  ];
  const tabs = document.getElementById("tourTabs"), frame = document.getElementById("tourFrame"), cap = document.getElementById("tourCap");
  if (!tabs) return;
  tabs.innerHTML = T.map((t, i) => `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${t[0]}</button>`).join("");
  frame.innerHTML = T.map((t, i) => `<div class="tsc${i === 0 ? " on" : ""}" role="img" aria-label="Revolte console: ${t[0].toLowerCase()}"></div>`).join("");
  [...frame.children].forEach((d, k) => { const r = mountConsole(d, T[k][1]); consoleProgress(r, 0.25); d.removeAttribute("aria-hidden"); });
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

/* Revolte console UI in HTML, in the product prototype's design language.
   Each screen renders at a fixed design size and scales to fit its slot. */
(() => {
  const P = {
    chat: '<path d="M4 5h16v11H8l-4 4z"/>', wf: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h5a3 3 0 0 1 3 3v7"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/>', folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
    book: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>', grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    bot: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01"/>', cloud: '<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', side: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>', down: '<path d="m6 9 6 6 6-6"/>', right: '<path d="m9 6 6 6-6 6"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', ff: '<path d="m4 6 7 6-7 6zM13 6l7 6-7 6z"/>',
    check: '<path d="m5 12 5 5 9-10"/>', code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>', mon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/>', file: '<path d="M6 3h8l4 4v14H6z"/>',
    play: '<path d="m8 5 11 7-11 7z"/>', cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>', box: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', shield: '<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/>', undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/>',
    term: '<path d="m5 8 4 4-4 4M12 17h7"/>', pr: '<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="M6 8v8M18 16V9a3 3 0 0 0-3-3h-4"/>',
    upl: '<path d="M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z"/><path d="M12 15v-5M9.5 12.5 12 10l2.5 2.5"/>', dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  };
  const i = (n, s = 16) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24">${P[n] || ""}</svg>`;
  const L = (f, w = "") => `<img src="logos/${f}" alt=""${w}>`;

  const side = (mode = "chat", active = "") => `<aside class="sb">
    <div class="lg"><span>${LOGO}</span>${i("side")}</div>
    <div class="seg"><span class="${mode === "chat" ? "on" : ""}">Chat</span><span class="${mode === "wf" ? "on" : ""}">Workflows <i></i></span></div>
    ${mode === "chat"
      ? `<div class="it">${i("edit")}New chat</div><div class="it">${i("search")}Search<kbd>Ctrl+K</kbd></div><div class="it">${i("folder")}Projects</div>`
      : `<div class="it${active === "new" ? " on" : ""}">${i("plus")}New workflow</div><div class="it${active === "tpl" ? " on" : ""}">${i("grid")}Templates</div><div class="it">${i("folder")}Projects</div>`}
    <div class="hd">Workspace ${i("down", 12)}</div>
    <div class="it">${i("book")}Context</div><div class="it">${i("grid")}Integrations</div><div class="it">${i("cpu")}Models</div><div class="it">${i("bot")}Agents</div><div class="it">${i("cloud")}Environments</div>
    ${mode === "chat" ? `<div class="hd">Recents ${i("down", 12)}</div>
    <div class="rc${active === "run" ? " on" : ""}">Upgrade Spring Boot to 3.3</div><div class="rc">Fix flaky checkout tests</div><div class="rc">Triage PAY-482</div><div class="rc">Weekly dependency audit</div>` : ""}
    <div class="plan"><div class="r">Team plan <span>Usage</span></div><div class="bar"><i></i></div><small>214 of 900 runs this month</small></div>
    <div class="me"><span class="av">PL</span>Priya Lal</div>
  </aside>`;

  const progress = (stage = 1) => {
    const S = [["Understand the request", "Read the ticket and 2,184 files", "14s"], ["Answer a few questions", "Two answers change the plan", "Needs you"], ["Agree on a plan", "4 services, 14 modules"], ["Build in sandboxes", "One sandbox per service"], ["Verify", "Tests, scan and a live preview"], ["Sign-off", "Platform lead approves"]];
    return S.map((s, k) => {
      const st = k < stage ? "done" : k === stage ? (k === 5 ? "gate" : "now") : "";
      const r = k < stage ? (s[2] && k === 0 ? s[2] : "") : k === stage ? (k === 5 ? "Waiting" : k === 1 ? "Needs you" : "Running") : "";
      return `<div class="st ${st}"><span class="ic">${k < stage ? i("check", 14) : ""}</span><b>${s[0]}</b><span class="r">${r}</span><p>${s[1]}</p></div>`;
    }).join("");
  };
  const lanes = () => ["payments-api", "ledger-service", "risk-engine", "refunds-worker"].map(n => `<div class="lane"><span>${n}</span><span class="b"><i></i></span><span>0%</span></div>`).join("");
  const pp = (stage, tab = "Overview") => `<div class="pp">
    <div class="tabs"><span class="${tab === "Overview" ? "on" : ""}">${i("grid", 14)}Overview</span><span class="${tab === "Preview" ? "on" : ""}">${i("mon", 14)}</span><span class="${tab === "Code" ? "on" : ""}">${i("code", 14)}</span><span>${i("folder", 14)}</span><span>${i("wf", 14)}</span></div>
    <div class="env"><div>${i("cloud")}Default <small><i></i>Running</small></div><div>${L("github.svg", ' style="width:16px;filter:invert(1)"')}acme/payments <small style="margin-left:auto">${i("down", 12)}</small></div></div>
    <div class="pr"><small>Progress</small><div data-steps>${progress(stage)}</div>
      <div style="margin-top:14px"><small style="font-size:12.5px;color:#a6a6aa">Harness · 4 sandboxes</small><div data-lanes style="margin-top:8px">${lanes()}</div></div></div>
  </div>`;

  const composer = (txt, empty) => `<div class="cmp"><div class="ph${empty ? " e" : ""}"><span data-typed>${txt}</span>${empty ? "" : '<span class="cu"></span>'}</div>
    <div class="bt">${i("plus")}<span>${i("box", 14)}acme/payments</span><span>${i("cloud", 14)}Default ${i("down", 12)}</span><span class="sp"></span><span class="m">${i("ff", 14)}Auto</span><span>Workflow: auto</span>${i("mic")}<span class="go${empty ? " off" : ""}">${i("up", 14)}</span></div></div>`;

  const thread = (title, q = true) => `<div class="thread"><div class="in">
    <div class="bub" data-title>${title}</div>
    <div class="ev">Sandbox ready <em>9s</em> ${i("right", 12)}</div>
    <div class="ev">Read acme/payments <em>14s</em> ${i("right", 12)}</div>
    <div class="msg">Four services run Spring Boot 2.7. Two details change the plan. The recommended answers are selected, so you can skip straight through.</div>
    ${q ? `<div class="qc"><div class="qh"><small>Question 1 of 2</small><b>How should the four services roll out?</b></div>
      <div class="op on"><i>A</i>One pull request per service<span class="rec">Recommended</span></div>
      <div class="op"><i>B</i>One pull request for all four</div>
      <div class="op"><i>C</i>payments-api first, then the rest</div>
      <div class="op"><i>${i("ff", 12)}</i>Skip all, use recommended</div>
      <div class="ft">Or answer in your own words</div></div>
    <div class="meta"><span class="ag">${i("bot", 14)}Developer</span><span class="sp"></span><span class="m">$0.42</span><span class="m">${i("ff", 14)}Auto</span></div>` : ""}
  </div></div>`;

  const topbar = (t, right = "") => `<div class="tb"><span class="tt" data-title>${t}</span>${i("down", 14)}<span class="sp"></span>${right}</div>`;
  const TITLE = "Upgrade Spring Boot to 3.3 across every payments service";

  const SCREENS = {
    home: () => `${side("chat")}<div class="mn grid"><div class="home"><h3>What should <span>Revolte</span> work on?</h3>${composer("Fix every critical CVE before Friday")}
      <div class="promo"><b>Put delivery on autopilot</b><div style="font-size:13px;color:#a6a6aa;max-width:380px">Turn a run that worked into a workflow with a trigger, agents and a sign-off gate.<a>Try Workflows ${i("right", 12)}</a></div></div></div></div>`,
    run: () => `${side("chat", "run")}<div class="mn">${topbar("Upgrade Spring Boot to 3.3", '<span class="chip am"><span class="dot"></span>Needs you</span>')}<div class="split">${thread(TITLE)}${pp(1)}</div></div>`,
    code: () => `${side("chat", "run")}<div class="mn">${topbar("Upgrade Spring Boot to 3.3", '<span class="chip"><span class="dot" style="color:#3dd68c"></span>Building</span>')}<div class="split">
      <div style="width:330px;flex:none;display:flex;flex-direction:column;padding:28px 18px 16px"><div class="bub" style="max-width:none">${TITLE}</div><div class="ev">Plan agreed <em>1m 02s</em></div><div class="ev">Building in 4 sandboxes</div><div class="msg">javax imports move to jakarta, and the security config moves to the new filter chain. Tests run after each service.</div></div>
      <div class="code"><div class="tree"><div class="br">${i("pr", 13)}revolte/upgrade-boot-3.3</div>
        <div>${i("folder", 14)}payments-api</div><div style="--d:1">${i("file", 14)}pom.xml<em>M</em></div><div style="--d:1">${i("folder", 14)}config</div><div class="on" style="--d:2">${i("file", 14)}SecurityConfig.java<em>M</em></div><div style="--d:2">${i("file", 14)}WebConfig.java<em>M</em></div><div style="--d:1">${i("folder", 14)}capture</div><div style="--d:2">${i("file", 14)}CaptureService.java<em>M</em></div><div style="--d:2">${i("file", 14)}CaptureIdemTest.java<em class="a">A</em></div><div>${i("folder", 14)}ledger-service</div><div>${i("folder", 14)}risk-engine</div><div>${i("folder", 14)}refunds-worker</div></div>
      <div class="diff"><div class="fh">SecurityConfig.java<span class="sp"></span><span class="p">+18</span><span class="m">−24</span></div><pre>
<div><i>1</i>package com.acme.payments.config;</div><div><i>2</i></div><div class="d"><i>3</i>import javax.servlet.http.HttpServletRequest;</div><div class="a"><i>3</i>import jakarta.servlet.http.HttpServletRequest;</div><div><i>4</i>import org.springframework.context.annotation.Bean;</div><div class="d"><i>5</i>import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;</div><div class="a"><i>5</i>import org.springframework.security.web.SecurityFilterChain;</div><div><i>6</i></div><div class="d"><i>7</i>public class SecurityConfig extends WebSecurityConfigurerAdapter {</div><div class="a"><i>7</i>public class SecurityConfig {</div><div class="a"><i>8</i>  @Bean</div><div class="a"><i>9</i>  SecurityFilterChain filterChain(HttpSecurity http) throws Exception {</div><div class="a"><i>10</i>    http.authorizeHttpRequests(a -> a</div><div class="a"><i>11</i>      .requestMatchers("/health").permitAll()</div><div class="a"><i>12</i>      .anyRequest().authenticated());</div><div><i>13</i>    return http.build();</div></pre>
        <div class="term">${i("term", 13)} Terminal<br><b>$ mvn -q test -pl payments-api</b><br>Tests run: 184, Failures: 0, Errors: 0, Skipped: 0<br><span class="ok">BUILD SUCCESS</span> in 41s</div></div></div></div></div>`,
    preview: () => `${side("chat", "run")}<div class="mn">${topbar("Upgrade Spring Boot to 3.3", '<span class="chip gr"><span class="dot"></span>Verified</span>')}<div class="split">${thread(TITLE, false)}
      <div class="prev" style="width:640px;flex:none"><div class="bw"><div class="bb"><i></i><i></i><i></i><span class="url">payments-admin.r-3214.sandbox.revolte.app</span>${i("upl", 14)}</div>
        <div class="app"><div class="ah"><b>Refunds</b><span style="color:#77767a">Spring Boot 3.3.4 · Java 21</span></div>
          <div class="kp"><div><small>Processed today</small><strong>1,284</strong></div><div><small>Failed</small><strong>3</strong></div><div><small>Median time</small><strong>1.8s</strong></div><div><small>Pending review</small><strong>12</strong></div></div>
          <div class="tbl"><div><span>Refund</span><span>Amount</span><span>Status</span><span>Time</span></div><div><span>RF-20931</span><span>$184.00</span><span class="ok">Settled</span><span>1.4s</span></div><div><span>RF-20930</span><span>$62.50</span><span class="ok">Settled</span><span>1.9s</span></div><div><span>RF-20929</span><span>$1,120.00</span><span>Review</span><span>2.2s</span></div><div><span>RF-20928</span><span>$18.99</span><span class="ok">Settled</span><span>1.1s</span></div><div><span>RF-20927</span><span>$240.00</span><span class="bad">Failed</span><span>3.0s</span></div></div></div></div></div></div></div>`,
    canvas: () => `${side("wf", "new")}<div class="mn">${topbar("Jira bug to fix, with sign-off", '<span class="chip am"><span class="dot"></span>Unsaved changes</span><span class="btn">' + i("gear", 14) + 'Settings</span><span class="btn w">Save</span>').replace(i("down", 14), "")}<div class="split"><div class="cv grid">
      <div class="nd sel"><div class="nh">${i("play", 11)}Trigger<span class="ns"><span class="dot"></span>Needs setup</span></div><div class="nb"><span class="bx">${L("jira.svg", ' style="width:13px"')}</span><span><b>Jira issue changes</b><small>Bug moves to In progress</small></span></div></div><span class="ln"></span>
      <div class="nd"><div class="nh">${i("bot", 11)}Agent</div><div class="nb"><span class="bx">${i("code", 13)}</span><span><b>Developer</b><small>Reproduces and fixes</small></span></div><dl><dt>Effort</dt><dd>Medium</dd><dt>Sandbox</dt><dd>Per run</dd></dl></div><span class="ln"></span>
      <div class="nd"><div class="nh">${i("bot", 11)}Agent</div><div class="nb"><span class="bx">${i("check", 13)}</span><span><b>QA</b><small>Tests, lint and scan</small></span></div><dl><dt>Effort</dt><dd>High</dd><dt>Output</dt><dd>Structured</dd></dl></div><span class="ln"></span>
      <div class="nd gate"><div class="nh">${i("user", 11)}Gate<span class="ns c"><span class="dot"></span>Human</span></div><div class="nb"><span class="bx">${i("shield", 13)}</span><span><b>Sign-off</b><small>Platform lead</small></span></div></div><span class="ln"></span>
      <div class="nd"><div class="nh">${i("pr", 11)}Action</div><div class="nb"><span class="bx">${L("github.svg", ' style="width:13px;filter:invert(1)"')}</span><span><b>Open pull request</b><small>acme/payments · main</small></span></div></div>
      <div class="zoom">${i("undo", 14)}<span>−</span>65%<span>+</span></div></div>
      <div class="side"><small class="k">Trigger</small><div class="t">Jira issue changes ${i("x", 14)}</div>
        <div class="lab">Start this workflow</div>
        <div class="opt">${i("play")}<span><b>Manually</b><small>From chat, the Workflows page or the CLI</small></span></div>
        <div class="opt">${i("cal")}<span><b>On a schedule</b><small>Runs on its own at set times</small></span></div>
        <div class="opt on">${i("bell")}<span><b>When something happens</b><small>A Jira ticket or a GitHub event</small></span></div>
        <div class="lab">Source</div>
        <div class="opt on">${L("jira.svg")}<span><b>Jira</b><small>Project PAY · connected</small></span></div>
        <div class="opt">${L("github.svg", ' style="filter:invert(1)"')}<span><b>GitHub</b><small>Connected</small></span></div>
        <div class="lab">Event</div>
        <div class="rad on"><i></i>Bug moves to In progress</div><div class="rad"><i></i>Issue is created</div><div class="rad"><i></i>Issue gets a label</div></div></div></div>`,
    templates: () => {
      const T = [["Framework upgrades", "Build", "Moves a framework to a target version, service by service, with tests after each.", "box"], ["Vulnerability remediation", "Security", "Fixes critical findings across repositories and re-scans to prove it.", "shield"], ["Triage and defect resolution", "Build", "Reproduces a Jira bug, fixes it and opens a pull request for sign-off.", "jira"], ["Regression test automation", "Test", "Writes and maintains regression tests mapped to risk.", "check"], ["Review every PR", "Review", "Reviews each new pull request. Someone signs off before it posts.", "github"], ["Secret scan on PRs", "Security", "Blocks leaked keys in each pull request with a comment.", "github"], ["Flaky test triage", "Test", "Reruns suites overnight, finds flaky tests and opens a fix.", "cal"], ["Release notes generation", "Ops", "Writes notes from merged pull requests. You approve them first.", "cal"]];
      return `${side("wf", "tpl")}<div class="mn grid"><div class="tpl"><h3>Workflow templates</h3><div class="srch">${i("search")}Search templates</div>
        <div class="bar"><div class="fl"><span class="on">All</span><span>Build</span><span>Review</span><span>Test</span><span>Security</span><span>Ops</span></div><span class="chip">Sort: Most used ${i("down", 12)}</span></div>
        <div class="cards">${T.map(t => `<div class="tc"><div class="h"><span>${t[3] === "jira" ? L("jira.svg") : t[3] === "github" ? L("github.svg", ' style="filter:invert(1)"') : i(t[3], 14)}</span><span>${t[1]}</span></div><b>${t[0]}</b><p>${t[2]}</p></div>`).join("")}</div></div></div>`;
    },
    "panel-trigger": () => { const d = document.createElement("div"); d.innerHTML = SCREENS.canvas(); return d.querySelector(".side").outerHTML; },
    "panel-progress": () => pp(3),
  };

  const DESIGN = { panel: [360, 640], canvas: [1440, 900], templates: [1360, 850] };
  function fit(w) {
    const c = w.firstElementChild, dw = +c.dataset.w, dh = +c.dataset.h;
    const s = w.clientWidth / dw;
    w.style.setProperty("--s", s);
    if (!w.hasAttribute("data-fixed")) w.style.height = dh * s + "px";
  }
  window.mountConsole = (el, name, opts = {}) => {
    const panel = name.startsWith("panel");
    const [dw, dh] = panel ? DESIGN.panel : DESIGN[name] || [opts.w || 1280, opts.h || 800];
    el.classList.add("rvfit");
    el.innerHTML = `<div class="rvc${panel ? " panel" : ""}" data-w="${dw}" data-h="${dh}" style="width:${dw}px;height:${dh}px">${SCREENS[name]()}</div>`;
    fit(el);
    new ResizeObserver(() => fit(el)).observe(el);
    return el.firstElementChild;
  };
  window.consoleProgress = (root, t) => {
    // t: 0..1 through a run. Steps and sandbox lanes advance; holds at sign-off.
    const stage = Math.min(5, Math.floor(t * 6));
    const steps = root.querySelector("[data-steps]");
    if (steps && steps.dataset.stage != stage) { steps.innerHTML = progress(stage); steps.dataset.stage = stage; }
    root.querySelectorAll("[data-lanes] .lane").forEach((l, k) => {
      const p = Math.max(0, Math.min(1, (t * 6 - 2.6 - k * 0.3) / 1.8));
      l.querySelector("i").style.setProperty("--p", p.toFixed(2));
      l.lastElementChild.textContent = p >= 1 ? "done" : Math.round(p * 100) + "%";
    });
  };
})();

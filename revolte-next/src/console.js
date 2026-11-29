/* Revolte product UI rendered as HTML, following the product prototype and the Figma onboarding screens. */
export const LOGO = `<svg viewBox="0 0 117 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-label="Revolte"><path d="M43.2954 11.104C44.2088 11.104 45.0941 10.7619 45.7501 10.1271C46.4166 9.48169 47.0091 8.52415 47.0091 7.15222C47.0091 4.59704 45.2457 2.54443 41.5055 2.54443H33.6055V20.9774H35.7392V12.6823H43.0591C43.9549 12.6823 44.7449 13.4723 44.7449 14.3928V20.9774H46.7464V14.3416C46.7464 13.6909 46.5013 13.0808 46.0992 12.6029C45.5755 11.9787 44.7767 11.6524 43.962 11.6524H43.2831V11.104H43.2954ZM41.2975 10.7337H35.7656V4.49124H41.2975C43.0891 4.49124 44.8507 5.54399 44.8507 7.60013C44.8507 9.65626 43.0873 10.7337 41.2975 10.7337Z"/><path d="M55.3059 7.80859C50.8286 7.80859 49.1445 11.4165 49.1445 14.5237C49.1445 17.6308 50.8568 21.2916 55.3059 21.2916C59.0461 21.2916 60.7037 18.7629 61.2045 16.6574H59.0972C58.5435 18.3697 57.3585 19.5018 55.2794 19.5018C52.2517 19.5018 51.25 16.9219 51.1707 14.998H61.4408C61.573 11.1802 59.6245 7.80859 55.3059 7.80859ZM51.2236 13.6296C51.4334 11.7339 52.6184 9.60022 55.2794 9.60022C57.9404 9.60022 59.2559 11.8644 59.3617 13.6296H51.2236Z"/><path d="M69.106 17.2638C68.9544 17.6676 68.8521 18.0538 68.7815 18.3624V19.4486H68.1643V18.3236C68.0903 18.0203 67.9809 17.65 67.8399 17.2638L64.3924 8.12402H62.2305L66.9441 20.9757H69.9983L74.7119 8.12402H72.5535L69.106 17.2638Z"/><path d="M81.5349 7.80859C77.1105 7.80859 75.4775 11.443 75.4775 14.5501C75.4775 17.6572 77.1105 21.2916 81.5349 21.2916C85.9592 21.2916 87.5922 17.6572 87.5922 14.5501C87.5922 11.443 85.9328 7.80859 81.5349 7.80859ZM81.5349 19.6323C78.5071 19.6323 77.375 16.9201 77.375 14.5501C77.375 12.1801 78.5071 9.46796 81.5349 9.46796C84.5626 9.46796 85.6683 12.1801 85.6683 14.5501C85.6683 16.9201 84.5626 19.6323 81.5349 19.6323Z"/><path d="M92.332 2.54297H90.1719V20.9759H92.332V2.54297Z"/><path d="M96.0207 2.54297H93.8623V17.0276C93.8623 19.0802 95.2818 20.9776 97.7841 20.9776H99.6551V19.0291H97.9957C96.8901 19.0291 96.0225 18.1333 96.0225 17.0012V10.0745H99.6551V8.12592H96.0225V2.54297H96.0207Z"/><path d="M107.158 7.80859C102.681 7.80859 100.997 11.4165 100.997 14.5237C100.997 17.6308 102.709 21.2916 107.158 21.2916C110.899 21.2916 112.556 18.7629 113.057 16.6574H110.95C110.396 18.3697 109.211 19.5018 107.132 19.5018C104.104 19.5018 103.103 16.9219 103.023 14.998H113.293C113.426 11.1802 111.477 7.80859 107.158 7.80859ZM103.078 13.6296C103.288 11.7339 104.473 9.60022 107.134 9.60022C109.795 9.60022 111.11 11.8644 111.216 13.6296H103.078Z"/><path d="M24.7211 16.9888H18.916C18.7167 16.9888 18.6232 17.2339 18.7731 17.3661L22.9647 21.0781C23.0388 21.1434 23.134 21.1804 23.2328 21.1804H29.9725L25.5146 17.2885C25.2942 17.0963 25.0121 16.9905 24.7193 16.9905L24.7211 16.9888Z"/><path d="M25.7041 8.73933C25.6812 8.52243 25.5806 8.31788 25.4025 8.1627L19.5533 3.07526C19.2394 2.80194 18.8374 2.65381 18.423 2.65381H2.49233C2.42003 2.65381 2.38652 2.74198 2.44119 2.78959L8.42796 8.10274C8.89879 8.51185 9.50011 8.73757 10.1244 8.73757H18.4353L5.58711 20.7182C5.41782 20.8875 5.53773 21.1784 5.77756 21.1784H13.7341L25.4466 9.46586C25.6477 9.26483 25.7323 8.99503 25.7041 8.73757V8.73933Z"/></svg>`;
/* Revolte console UI in HTML, in the product prototype's design language.
   Each screen renders at a fixed design size and scales to fit its slot. */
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
  const L = (f, w = "") => `<img src="./logos/${f}" alt=""${w}>`;

  /* One story everywhere on the page: Jira bug PAY-482, from ticket to sign-off to evidence. */
  const TITLE = "Fix PAY-482: a retried card capture charges the customer twice";
  const SHORT = "Fix PAY-482";

  const side = (mode = "chat", active = "") => `<aside class="sb">
    <div class="lg"><span>${LOGO}</span>${i("side")}</div>
    <div class="seg"><span class="${mode === "chat" ? "on" : ""}">Chat</span><span class="${mode === "wf" ? "on" : ""}">Workflows <i></i></span></div>
    ${mode === "chat"
      ? `<div class="it">${i("edit")}New chat</div><div class="it">${i("search")}Search<kbd>Ctrl+K</kbd></div><div class="it">${i("folder")}Projects</div>`
      : `<div class="it${active === "new" ? " on" : ""}">${i("plus")}New workflow</div><div class="it${active === "tpl" ? " on" : ""}">${i("grid")}Templates</div><div class="it">${i("folder")}Projects</div>`}
    <div class="hd">Workspace ${i("down", 12)}</div>
    <div class="it">${i("book")}Context</div><div class="it">${i("grid")}Integrations</div><div class="it">${i("cpu")}Models</div><div class="it">${i("bot")}Agents</div><div class="it">${i("cloud")}Environments</div>
    ${mode === "chat" ? `<div class="hd">Recents ${i("down", 12)}</div>
    <div class="rc${active === "run" ? " on" : ""}">Fix PAY-482 duplicate charges</div><div class="rc">Upgrade Spring Boot to 3.3</div><div class="rc">Fix flaky checkout tests</div><div class="rc">Weekly dependency audit</div>` : ""}
    <div class="plan"><div class="r">Team plan <span>Usage</span></div><div class="bar"><i></i></div><small>214 of 900 runs this month</small></div>
    <div class="me"><span class="av">MO</span>Meera Oduya</div>
  </aside>`;

  const STEPS = [["Understand the ticket", "Read PAY-482 and 2,184 files", "14s"], ["Answer a question", "One answer changes the fix"], ["Reproduce the bug", "A failing test, red on main"], ["Fix in a sandbox", "payments-api, scoped to this run"], ["Verify", "Tests, re-scan and parity check"], ["Sign-off", "Platform lead approves"]];
  const progress = (stage = 1) => STEPS.map((s, k) => {
    const st = k < stage ? "done" : k === stage ? (k === 5 ? "gate" : "now") : "";
    const r = k < stage ? (k === 0 ? s[2] : "") : k === stage ? (k === 5 ? "Waiting" : k === 1 ? "Needs you" : "Running") : "";
    return `<div class="st ${st}"><span class="ic">${k < stage ? i("check", 14) : ""}</span><b>${s[0]}</b><span class="r">${r}</span><p>${s[1]}</p></div>`;
  }).join("");
  const lanes = () => ["reproduce", "fix payments-api", "tests ledger", "re-scan"].map(n => `<div class="lane"><span>${n}</span><span class="b"><i></i></span><span>0%</span></div>`).join("");
  const pp = stage => `<div class="pp">
    <div class="tabs"><span class="on">${i("grid", 14)}Overview</span><span>${i("mon", 14)}</span><span>${i("code", 14)}</span><span>${i("folder", 14)}</span><span>${i("wf", 14)}</span></div>
    <div class="env"><div>${i("cloud")}Sandbox r-3214 <small><i></i>Running</small></div><div>${L("github.svg", ' style="width:16px"')}acme/payments <small style="margin-left:auto">${i("down", 12)}</small></div></div>
    <div class="pr"><small>Progress</small><div data-steps>${progress(stage)}</div>
      <div style="margin-top:14px"><small class="lt">Harness · 4 sandboxes</small><div data-lanes style="margin-top:8px">${lanes()}</div></div></div>
  </div>`;

  const composer = txt => `<div class="cmp"><div class="ph"><span>${txt}</span><span class="cu"></span></div>
    <div class="bt">${i("plus")}<span>${i("box", 14)}acme/payments</span><span class="hc">${i("cloud", 14)}Default ${i("down", 12)}</span><span class="sp"></span><span class="m hc">${i("ff", 14)}Auto</span><span class="hc">Workflow: auto</span>${i("mic")}<span class="go">${i("up", 14)}</span></div></div>`;

  const head = () => `<div class="bub" data-title>${TITLE}</div>
    <div class="ev">${L("jira.svg", ' style="width:13px"')}Read PAY-482 and 2,184 files <em>14s</em></div>`;

  const thread = (q = true) => `<div class="thread"><div class="in">${head()}
    <div class="msg">A capture that times out is retried without its idempotency key, so the card is charged twice. One answer changes the fix. The recommended answer is selected.</div>
    ${q ? `<div class="qc"><div class="qh"><small>Question 1 of 1</small><b>How should a retried capture behave?</b></div>
      <div class="op on"><i>A</i>Reuse the first capture with its idempotency key<span class="rec">Recommended</span></div>
      <div class="op"><i>B</i>Reject the retry and show an error</div>
      <div class="op"><i>C</i>Leave it to ledger reconciliation</div>
      <div class="ft">Or answer in your own words</div></div>
    <div class="meta"><span class="ag">${i("bot", 14)}Developer</span><span class="sp"></span><span class="m">$0.38</span><span class="m">${i("ff", 14)}Auto</span></div>` : ""}
  </div></div>`;

  const topbar = (t, right = "", caret = true) => `<div class="tb"><span class="tt">${t}</span>${caret ? i("down", 14) : ""}<span class="sp"></span>${right}</div>`;
  const chip = (cls, txt) => `<span class="chip ${cls}"><span class="dot"></span>${txt}</span>`;

  const SCREENS = {
    home: () => `${side("chat")}<div class="mn grid"><div class="home"><div class="h">What should Revolte work on?</div>${composer(TITLE)}
      <div class="sug hc"><span>${i("shield", 13)}Build an auth feature</span><span>${i("gear", 13)}Fix an API 500 error</span><span>${i("undo", 13)}Migrate a .NET service</span><span>${i("cpu", 13)}Speed up slow queries</span></div>
      <div class="wfh hc"><b>Workflows</b><span>View all ${i("right", 12)}</span></div>
      <div class="wfc hc">
        <div><div class="wt"><span class="bx">${i("code", 14)}</span><span class="lg2">${L("jira.svg")}${L("github.svg")}</span></div><b>Feature development</b><p>Turns a ticket or prompt into tested code and a pull request.</p><small>9 steps, 5 agents</small></div>
        <div><div class="wt"><span class="bx">${i("check", 14)}</span><span class="lg2">${L("github.svg")}</span></div><b>QA and validation</b><p>Checks finished work, runs QA and flags issues before release.</p><small>11 steps, 7 agents</small></div>
        <div><div class="wt"><span class="bx">${i("undo", 14)}</span><span class="lg2">${L("github.svg")}</span></div><b>Legacy migration</b><p>Upgrades a legacy service, moves the code and proves nothing broke.</p><small>14 steps, 6 agents</small></div>
      </div></div></div>`,

    run: () => `${side("chat", "run")}<div class="mn">${topbar(SHORT, chip("am", "Needs you"))}<div class="split">${thread()}${pp(1)}</div></div>`,

    code: () => `${side("chat", "run")}<div class="mn">${topbar(SHORT, chip("gr", "Tests passing"))}<div class="split">
      <div class="col hc"><div class="bub">${TITLE}</div><div class="ev">Reproduced on main <em>48s</em></div><div class="ev">Fix written in sandbox r-3214</div><div class="msg">The retry now reuses the first capture's idempotency key. A new test charges once per order, and it failed on main before the fix.</div></div>
      <div class="code"><div class="tree hc"><div class="br">${i("pr", 13)}revolte/pay-482</div>
        <div>${i("folder", 14)}payments-api</div><div style="--d:1">${i("folder", 14)}capture</div><div class="on" style="--d:2">${i("file", 14)}CaptureService.java<em>M</em></div><div style="--d:2">${i("file", 14)}RetryPolicy.java<em>M</em></div><div style="--d:2">${i("file", 14)}CaptureIdempotencyTest.java<em class="a">A</em></div><div>${i("folder", 14)}ledger-service</div><div>${i("folder", 14)}risk-engine</div></div>
      <div class="diff"><div class="fh">CaptureService.java<span class="sp"></span><span class="p">+9</span><span class="m">−3</span></div><pre>
<div><i>41</i>  Capture retry(CaptureRequest req) {</div><div class="d"><i>42</i>    var next = req.withNewId();</div><div class="d"><i>43</i>    return gateway.capture(next);</div><div class="a"><i>42</i>    var key = req.idempotencyKey();</div><div class="a"><i>43</i>    var prior = captures.findByKey(key);</div><div class="a"><i>44</i>    if (prior.isPresent()) {</div><div class="a"><i>45</i>      return prior.get();</div><div class="a"><i>46</i>    }</div><div class="a"><i>47</i>    return gateway.capture(req, key);</div><div><i>48</i>  }</div></pre>
        <div class="term">${i("term", 13)} Terminal<br><b>$ mvn -q test -pl payments-api</b><br>CaptureIdempotencyTest: failed on main, passes here<br>Tests run: 248, Failures: 0<br><span class="ok">BUILD SUCCESS</span> in 38s</div></div></div></div></div>`,

    gate: () => `${side("chat", "run")}<div class="mn">${topbar(SHORT, chip("co", "Waiting for sign-off"))}<div class="split">
      <div class="col hc"><div class="bub">${TITLE}</div><div class="ev">Verified <em>3m 12s</em></div><div class="msg">The run has stopped at the gate. Nothing merges until a person approves.</div></div>
      <div class="gt"><div class="gh">The run has stopped.<span>It needs a person.</span></div>
        <div class="who"><span class="av">TK</span><span><b>Tomas Kerr, Platform lead</b><small>Named approver for payments-api</small></span></div>
        <div class="card"><div class="ch">What the approver is shown</div>
          <div class="rw"><span>Diff</span><span>3 files, +41 −12</span></div><div class="rw"><span>Tests</span><span class="ok">248 passed, 0 failed</span></div><div class="rw"><span>Security scan</span><span class="ok">Clean</span></div><div class="rw"><span>Reproduction</span><span>Red before, green after</span></div></div>
        <div class="acts"><span class="btn c">Approve</span><span class="btn">Send back with a note</span><span class="btn hc">View evidence</span></div></div></div></div>`,

    evidence: () => `${side("chat", "run")}<div class="mn">${topbar(SHORT, chip("gr", "Closed on evidence"))}<div class="split">
      <div class="col hc"><div class="bub">${TITLE}</div><div class="ev">Approved by Tomas Kerr <em>11:42</em></div><div class="msg">Merged. The record below is attached to PAY-482 and the pull request.</div></div>
      <div class="gt"><div class="gh sm">Run record R-3214</div>
        <div class="two"><div class="card"><div class="ch">Reproduction test</div><div class="rg"><span class="r">Red before</span><span class="g">Green after</span></div><small class="lt">CaptureIdempotencyTest, failed on main at 9f2c1a</small></div>
          <div class="card"><div class="ch">Suite</div><div class="bn">248</div><small class="lt">passed, 0 failed, 0 skipped</small></div></div>
        <div class="card"><div class="rw"><span>${L("github.svg", ' style="width:14px"')}Pull request #3172</span><span class="ok">Merged</span></div><div class="rw"><span>Re-scan after fix</span><span class="ok">0 findings</span></div><div class="rw"><span>Parity on ledger entries</span><span class="ok">Match</span></div><div class="rw"><span>${L("jira.svg", ' style="width:14px"')}PAY-482</span><span>Updated and closed</span></div></div></div></div></div>`,

    canvas: () => `${side("wf", "new")}<div class="mn">${topbar("Jira bug to fix, with sign-off", chip("am", "Unsaved changes") + '<span class="btn hc">' + i("gear", 14) + 'Settings</span><span class="btn w">Save</span>', false)}<div class="split"><div class="cv grid">
      <div class="nd sel"><div class="nh">${i("play", 11)}Trigger<span class="ns"><span class="dot"></span>Needs setup</span></div><div class="nb"><span class="bx">${L("jira.svg", ' style="width:13px"')}</span><span><b>Jira issue changes</b><small>Bug moves to In progress</small></span></div></div><span class="ln"></span>
      <div class="nd"><div class="nh">${i("bot", 11)}Agent</div><div class="nb"><span class="bx">${i("code", 13)}</span><span><b>Developer</b><small>Reproduces and fixes</small></span></div><dl><dt>Effort</dt><dd>Medium</dd><dt>Sandbox</dt><dd>Per run</dd></dl></div><span class="ln"></span>
      <div class="nd"><div class="nh">${i("bot", 11)}Agent</div><div class="nb"><span class="bx">${i("check", 13)}</span><span><b>QA</b><small>Tests, lint and scan</small></span></div><dl><dt>Effort</dt><dd>High</dd><dt>Output</dt><dd>Structured</dd></dl></div><span class="ln"></span>
      <div class="nd gate"><div class="nh">${i("user", 11)}Gate<span class="ns c"><span class="dot"></span>Human</span></div><div class="nb"><span class="bx">${i("shield", 13)}</span><span><b>Sign-off</b><small>Platform lead</small></span></div></div><span class="ln"></span>
      <div class="nd"><div class="nh">${i("pr", 11)}Action</div><div class="nb"><span class="bx">${L("github.svg", ' style="width:13px"')}</span><span><b>Open pull request</b><small>acme/payments, main</small></span></div></div>
      <div class="zoom hc">${i("undo", 14)}<span>−</span>65%<span>+</span></div></div>
      <div class="side hc"><small class="k">Trigger</small><div class="t">Jira issue changes ${i("x", 14)}</div>
        <div class="lab">Start this workflow</div>
        <div class="opt">${i("play")}<span><b>Manually</b><small>From chat, the Workflows page or the CLI</small></span></div>
        <div class="opt">${i("cal")}<span><b>On a schedule</b><small>Runs on its own at set times</small></span></div>
        <div class="opt on">${i("bell")}<span><b>When something happens</b><small>A Jira ticket or a GitHub event</small></span></div>
        <div class="lab">Source</div>
        <div class="opt on">${L("jira.svg")}<span><b>Jira</b><small>Project PAY, connected</small></span></div>
        <div class="opt">${L("github.svg")}<span><b>GitHub</b><small>Connected</small></span></div>
        <div class="lab">Event</div>
        <div class="rad on"><i></i>Bug moves to In progress</div><div class="rad"><i></i>Issue is created</div><div class="rad"><i></i>Issue gets a label</div></div></div></div>`,
  };

  const SIZE = { canvas: [1440, 900] };
  const COMPACT = [400, 560];
  function fit(w) {
    const c = w.firstElementChild, s = w.clientWidth / +c.dataset.w;
    w.style.setProperty("--s", s);
    w.style.height = +c.dataset.h * s + "px";
  }
  /* mountConsole(el, screen): renders a screen at its design size and scales it to the slot.
     On narrow screens it renders a compact single-column version, so text stays readable. */
  export const mountConsole = (el, name) => {
    const compact = matchMedia("(max-width:760px)").matches;
    const [dw, dh] = compact ? COMPACT : SIZE[name] || [1280, 800];
    el.classList.add("rvfit");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="rvc${compact ? " compact" : ""}" data-w="${dw}" data-h="${dh}" style="width:${dw}px;height:${dh}px">${SCREENS[name]()}</div>`;
    fit(el);
    new ResizeObserver(() => fit(el)).observe(el);
    return el.firstElementChild;
  };
  export const consoleProgress = (root, t) => {
    const stage = Math.min(5, Math.floor(t * 6));
    const steps = root.querySelector("[data-steps]");
    if (steps && steps.dataset.stage != stage) { steps.innerHTML = progress(stage); steps.dataset.stage = stage; }
    root.querySelectorAll("[data-lanes] .lane").forEach((l, k) => {
      const p = Math.max(0, Math.min(1, (t * 6 - 2 - k * 0.45) / 1.6));
      l.querySelector("i").style.setProperty("--p", p.toFixed(2));
      l.lastElementChild.textContent = p >= 1 ? "done" : Math.round(p * 100) + "%";
    });
  };

/* Content for v3 "Telemetry". Every figure on the page reads from here. */

/* A deterministic random source, so charts draw the same every load. */
export function rng(seed = 7) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/* Hero chart: one team's quarter. Each run is a mark; releases trace the line. */
const SHIP = ['pay-482-fix', 'flaky-tests', 'cve-2026-1182', 'feature-flags', 'spring-boot-3.3', 'epic-to-stories',
  'base-image-q3', 'ledger-parity', 'auth-endpoint', 'checkout-figma', 'node-22-fleet', 'secrets-sweep'];
const NAMES = ['incident-4471', 'playwright-move', 'openapi-contracts', 'log-lib-swap', 'runbook-db', 'a11y-fixes',
  'perf-hunt', 'licence-check', 'ci-rollout', 'angular-react', 'db-migration', 'pr-review', 'risk-review', 'unit-legacy', 'health-scan', 'config-fleet'];
export function heroRuns() {
  const r = rng(11);
  const runs = [];
  const weeks = 12;
  let n = 0;
  for (let i = 0; i < weeks; i++) {
    const rel = 44 * Math.pow(6 / 44, i / (weeks - 1)) * (0.94 + r() * 0.1);
    runs.push({ x: (i + 0.5) / weeks, y: Math.max(5.5, rel), ship: true, name: SHIP[i], wk: i });
    const extra = 3 + Math.floor(r() * 3);
    for (let k = 0; k < extra; k++) {
      const y = Math.min(47, rel + 4 + r() * 20);
      runs.push({ x: (i + 0.08 + r() * 0.84) / weeks, y, ship: false, name: NAMES[(n++ * 5 + 3) % NAMES.length], wk: i });
    }
  }
  return runs;
}

export const ISLAND = [
  { t: 'Planning PAY-482', g: 'plan' },
  { t: '4 sandboxes running', g: 'lanes' },
  { t: '214 tests passed', g: 'check' },
  { t: 'Waiting for sign-off from Meera', g: 'gate' },
  { t: 'Deployed to staging', g: 'ship' },
];

export const CHAPTERS = [
  ['week', 'Where the week goes', 'Most of it is not code'],
  ['line', 'One line, eight stations', 'Ticket to evidence'],
  ['wall', '33 workflows, eight jobs', 'Ready to run today'],
  ['cadence', 'Release cadence', 'Up to 8x faster'],
];

/* An illustrative 40-hour engineering week. */
export const WEEK = [
  ['Writing code', 8, true],
  ['Handoffs and status updates', 8],
  ['Waiting for review', 9],
  ['Re-running tests', 6],
  ['Security back-and-forth', 5],
  ['Release paperwork', 4],
];

/* Workflow wall: names by job. Step strings: t trigger, a agent, p parallel agents, g sign-off gate, s ship, e evidence. */
export const WORKFLOWS = [
  [0, 'Epic to stories', 'taage'], [0, 'Estimate and risk review', 'tapge'],
  [1, 'Jira bug to fix', 'taapgse'], [1, 'Figma frame to front end', 'tapagse'], [1, 'Feature from a spec', 'taapagse'],
  [1, 'API endpoint from a contract', 'taapgse'], [1, 'Pull request review', 'tapae'], [1, 'Feature flag rollout', 'tagsse'],
  [2, 'Unit tests for legacy code', 'tapage'], [2, 'Flaky test triage', 'taaae'], [2, 'Selenium to Playwright', 'tappgse'],
  [2, 'Contract tests from OpenAPI', 'tapgse'], [2, 'Regression suite refresh', 'tapae'],
  [3, 'Critical CVE fix', 'tapagse'], [3, 'Secrets sweep', 'tpage'], [3, 'Dependency upgrade', 'taapgse'],
  [3, 'Performance regression hunt', 'taapae'], [3, 'Accessibility fixes', 'tapagse'], [3, 'Licence compliance check', 'tape'],
  [4, 'Spring Boot upgrade', 'tappagse'], [4, 'AngularJS to React', 'tapppagse'], [4, 'Database migration with parity', 'taappgse'],
  [5, 'Fleet-wide config change', 'tpppgse'], [5, 'Logging library swap', 'tappgse'], [5, 'Node runtime upgrade', 'tpppgse'],
  [5, 'CI pipeline rollout', 'tappgse'], [5, 'Base image refresh', 'tppgse'],
  [6, 'Incident triage', 'taae'], [6, 'Alert to root cause', 'tapae'], [6, 'Runbook from an incident', 'taage'], [6, 'Rollback with evidence', 'tagse'],
  [7, 'Codebase health assessment', 'tpppae'], [7, 'Security posture review', 'tppage'],
];

export const RUN_STEPS = [
  ['Understand the ticket', 'Reads PAY-482 and 2,184 files'],
  ['Answer a question', 'One answer changes the fix'],
  ['Reproduce the bug', 'A failing test, red on main'],
  ['Fix in a sandbox', 'payments-api, scoped to this run'],
  ['Verify', 'Tests, re-scan and parity check'],
  ['Sign-off', 'A named person approves the change'],
];

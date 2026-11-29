/* Workflow library, copied from v3. Step strings: t trigger, a agent, p parallel agents, g sign-off gate, s ship, e evidence. */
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

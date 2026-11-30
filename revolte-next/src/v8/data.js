/* Content for v8 "Evidence". Every figure reads from here. */

/* Fig. 1: the five stages of one run. */
export const STAGES = [
  ['Trigger', 'A Jira ticket, an alert or a line typed by an engineer.'],
  ['Context', 'The codebase, its owners and your standards, all read first.'],
  ['Agents run', 'Long-running agents reproduce, fix and test inside a sandbox.'],
  ['Approval gate', 'The run stops here. Agents ask before they act.'],
  ['Sign-off', 'A named person approves, and the evidence is filed with the change.'],
];

/* Fig. 2: what each leader line points at on the pull request. */
export const PROOF = [
  ['repro', 'Reproduction', 'Red before, green after. The test fails on main and passes on the fix.'],
  ['tests', 'Test suite', '248 tests passed. None failed, none skipped.'],
  ['scan', 'Security scan', 'Clean, and re-run after the fix went in.'],
  ['parity', 'Parity', 'Ledger entries checked against the old behaviour.'],
  ['approval', 'Approval', 'Approved by a named person, not a role account.'],
  ['ticket', 'Ticket', 'PAY-482 closed on evidence.'],
];

/* Fig. 3: five plates, top to bottom, then the case around them. */
export const PARTS = [
  ['Workflows and agents', 'Compose, fork and run workflows you can edit node by node.'],
  ['Harness', 'Every run gets its own sandbox with scoped permissions.'],
  ['Context Management', 'Your services, owners and dependencies as one graph.'],
  ['IDP and Platform', 'A portal to browse workflows, run them and read evidence.'],
  ['Delivery Intelligence', 'Outcome, cost and cycle time for every run.'],
  ['Governance', 'The case around the stack: named approvers, sign-off gates and an audit record.'],
];

/* Fig. 4: the shape of one release cycle, in eighths of today's length. */
export const CYCLE = [['Intake', 9], ['Build', 20], ['Review queue', 26], ['Rework', 18], ['Sign-off', 12, true], ['Release', 15]];

/* Fig. 5: eight jobs and their 33 workflows. */
export const JOBS = [
  ['Plan and specify', 'Epics become stories, with cost and risk written down.'],
  ['Forward engineering', 'Stories built, tested and raised as reviewed pull requests.'],
  ['Quality engineering', 'Test suites generated, migrated and kept current.'],
  ['Non-functional assurance', 'Security and performance findings fixed and verified.'],
  ['Modernisation and migration', 'Frameworks, legacy code and databases moved with proof.'],
  ['Fleet operations', 'One change rolled across every repository in waves.'],
  ['Run and operate', 'Incidents triaged against the live codebase.'],
  ['One-off assessments', 'A ranked, evidenced backlog from a fixed-scope review.'],
];
export const WORKFLOWS = [
  [0, 'Epic to stories'], [0, 'Estimate and risk review'],
  [1, 'Jira bug to fix'], [1, 'Figma frame to front end'], [1, 'Feature from a spec'],
  [1, 'API endpoint from a contract'], [1, 'Pull request review'], [1, 'Feature flag rollout'],
  [2, 'Unit tests for legacy code'], [2, 'Flaky test triage'], [2, 'Selenium to Playwright'],
  [2, 'Contract tests from OpenAPI'], [2, 'Regression suite refresh'],
  [3, 'Critical CVE fix'], [3, 'Secrets sweep'], [3, 'Dependency upgrade'],
  [3, 'Performance regression hunt'], [3, 'Accessibility fixes'], [3, 'Licence compliance check'],
  [4, 'Spring Boot upgrade'], [4, 'AngularJS to React'], [4, 'Database migration with parity'],
  [5, 'Fleet-wide config change'], [5, 'Logging library swap'], [5, 'Node runtime upgrade'],
  [5, 'CI pipeline rollout'], [5, 'Base image refresh'],
  [6, 'Incident triage'], [6, 'Alert to root cause'], [6, 'Runbook from an incident'], [6, 'Rollback with evidence'],
  [7, 'Codebase health assessment'], [7, 'Security posture review'],
];

export const ESSAYS = [
  ['Why every workflow gets its own sandbox', 'Shared environments are where one agent’s mistake becomes everyone’s incident. So each run gets a sandbox with its own permissions, no production access and no mounted secrets. When the run exits, by any path, the sandbox is torn down.'],
  ['Why the reproduction gate cannot be configured away', 'A fix for a bug nobody has reproduced is a guess. Triage has to produce a failing test before any fix is written, and no setting skips that step. If the bug cannot be reproduced, the run stops and says so.'],
  ['Why a test that passes before and after is discarded', 'A test that never failed proves nothing about the change. Revolte keeps only the tests that are red on main and green on the fix. The rest are dropped, however much coverage they appear to add.'],
];

export const COLS = [
  ['Platform', ['Overview', 'Workflows and agents', 'Harness', 'Context Management', 'IDP and Platform', 'Delivery Intelligence', 'Governance', 'Integrations']],
  ['Solutions', ['All use cases', 'Developers', 'Platform teams', 'Engineering leaders', 'Security and compliance']],
  ['Resources', ['Workflows', 'Manifesto', 'Guides', 'Blog', 'Customers', 'Changelog', 'Docs']],
  ['Company', ['About', 'Contact', 'Partners', 'Newsroom', 'Trust Center', 'Privacy', 'Terms']],
];

/* Heights set from each mark's ink area so every logo carries the same visual weight. */
export const LOGOS = [
  ['fiserv.svg', 'Fiserv', 23], ['kaseya.svg', 'Kaseya', 27], ['dcb-white.png', 'DCB Bank', 20],
  ['lucid.svg', 'Lucid', 21], ['PAMS-logo.svg', 'PAMS', 19.5],
  ['aws-runon.svg', 'AWS', 28], ['gcloud.svg', 'Google Cloud', 16],
];

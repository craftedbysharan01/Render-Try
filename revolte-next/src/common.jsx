import { useEffect, useState } from 'react';
import { PROMPTS, REDUCE, SIGNUP } from './shared.jsx';

/* Typed example prompts that stop as soon as the visitor types their own. */
export function useGhost(val) {
  const [ghost, setGhost] = useState(REDUCE ? PROMPTS[0] : '');
  useEffect(() => {
    if (REDUCE || val) return;
    let i = 0, n = 0, dir = 1, hold = 0, t;
    const tick = () => {
      const s = PROMPTS[i % PROMPTS.length];
      if (hold > 0) hold--;
      else { n += dir; if (n >= s.length) { dir = -1; hold = 40; } if (n <= 0 && dir === -1) { dir = 1; i++; hold = 6; } }
      setGhost(s.slice(0, Math.max(0, n)));
      t = setTimeout(tick, dir === 1 ? 34 : 12);
    };
    t = setTimeout(tick, 700);
    return () => clearTimeout(t);
  }, [val]);
  return ghost;
}

export const toSignup = q => { location.href = `${SIGNUP}?prompt=${encodeURIComponent(q)}`; };

/* Eight stations of one run: what the AI SDLC means in practice. */
export const LINE = [
  ['Intake', 'A ticket arrives from Jira, GitHub or Figma', 'PAY-482 picked up'],
  ['Plan', 'Reads the code, then asks the one question that matters', 'Read 2,184 files'],
  ['Build', 'Writes the fix on a branch, inside its own sandbox', 'payments-api patched'],
  ['Test', 'Proves the bug with a failing test, then turns it green', 'Red to green'],
  ['Secure', 'Re-scans the change for vulnerabilities and secrets', 'Clean re-scan'],
  ['Sign-off', 'Stops. A named person reviews and decides', 'Waiting for Meera'],
  ['Ship', 'Merges and deploys through your own pipeline', 'Deployed to staging'],
  ['Evidence', 'Files the record of what changed and why', 'Ticket closed on proof'],
];

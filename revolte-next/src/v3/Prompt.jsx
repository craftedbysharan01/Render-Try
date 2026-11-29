import { useState } from 'react';
import { useGhost, toSignup } from '../common.jsx';
import { PROMPTS } from '../shared.jsx';

/* The centred prompt box. Typed examples play until the visitor types; submitting goes to signup. */
export default function Prompt({ id, label = 'Describe the work for Revolte', compact = false }) {
  const [val, setVal] = useState('');
  const ghost = useGhost(val);
  const send = e => { e.preventDefault(); toSignup(val.trim() || ghost || PROMPTS[0]); };
  return (
    <form className={`pr${compact ? ' pr-c' : ''}`} onSubmit={send}>
      <label className="sr" htmlFor={id}>{label}</label>
      <div className="pr-field">
        <textarea id={id} rows={2} value={val} onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) send(e); }} />
        {!val && <div className="pr-ghost" aria-hidden="true">{ghost}<i /></div>}
      </div>
      <div className="pr-row">
        <span className="pr-src">
          <img src="./logos/jira.svg" alt="" /><img src="./logos/github.svg" alt="" /><img src="./logos/figma.svg" alt="" />
          <span>Start from a ticket, an issue or a frame</span>
        </span>
        <button type="submit" className="btn btn-p">Start free</button>
      </div>
    </form>
  );
}

/* White line drawings that sit on each part's colour field. viewBox 320 x 420. Labels are DM Mono. */
const S = { fill: 'none', stroke: '#fff', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' };
const T = ({ x, y, children, a = 'start', o = 1 }) => <text x={x} y={y} textAnchor={a} className="dg-t" opacity={o}>{children}</text>;

function Workflows() {
  return (
    <g {...S}>
      <rect x="110" y="40" width="100" height="40" rx="8" /><T x="160" y="64" a="middle">Jira trigger</T>
      <path d="M160 80v34" />
      <rect x="110" y="114" width="100" height="40" rx="8" /><T x="160" y="138" a="middle">Plan</T>
      <path d="M160 154v18M160 172H80v24M160 172h80v24M160 172v24" />
      <rect x="40" y="196" width="80" height="36" rx="8" /><T x="80" y="218" a="middle">Build</T>
      <rect x="125" y="196" width="70" height="36" rx="8" /><T x="160" y="218" a="middle">Test</T>
      <rect x="200" y="196" width="80" height="36" rx="8" /><T x="240" y="218" a="middle">Scan</T>
      <path d="M80 232v22h160v-22M160 232v40" />
      <path d="M160 272l26 26-26 26-26-26z" /><T x="200" y="302">Sign-off</T>
      <path d="M160 324v34" />
      <rect x="110" y="358" width="100" height="36" rx="18" /><T x="160" y="380" a="middle">Evidence</T>
      <path d="M134 298H72v60" strokeDasharray="3 4" opacity=".7" /><T x="30" y="380" o={0.8}>Exit path</T>
    </g>
  );
}

function Harness() {
  const rows = [0, 1, 2, 3];
  return (
    <g {...S}>
      {rows.map(i => (
        <g key={i} transform={`translate(40 ${56 + i * 84})`}>
          <rect width="240" height="64" rx="10" />
          <path d="M18 22h10M18 22v-5a5 5 0 0 1 10 0v5M16 22h14v12H16z" />
          <T x="44" y="32">{['r-3214 build', 'r-3215 test', 'r-3216 scan', 'r-3217 parity'][i]}</T>
          <path d="M16 48h208" opacity=".35" />
          <path d={`M16 48h${[208, 150, 96, 40][i]}`} strokeWidth="2.5" />
        </g>
      ))}
      <T x="40" y="404" o={0.85}>One sandbox per run, scoped access</T>
    </g>
  );
}

function Context() {
  const N = [[160, 110, 'payments-api'], [70, 200, 'ledger'], [250, 200, 'checkout'], [110, 300, 'Meera, owner'], [230, 310, 'card-gateway'], [160, 380, 'fraud-rules']];
  const E = [[0, 1], [0, 2], [1, 3], [2, 4], [0, 4], [1, 5], [4, 5], [3, 5]];
  return (
    <g {...S}>
      {E.map(([a, b], i) => <path key={i} d={`M${N[a][0]} ${N[a][1]}L${N[b][0]} ${N[b][1]}`} opacity=".6" />)}
      {N.map(([x, y, l], i) => (
        <g key={l}><circle cx={x} cy={y} r={i === 0 ? 9 : 5} fill={i === 0 ? '#fff' : 'none'} /><T x={x} y={y - 16} a="middle">{l}</T></g>
      ))}
      <circle cx="160" cy="110" r="22" opacity=".5" />
    </g>
  );
}

function Idp() {
  return (
    <g {...S}>
      {[0, 1, 2, 3, 4, 5].map(i => (
        <rect key={i} x={40 + (i % 2) * 124} y={44 + Math.floor(i / 2) * 76} width="116" height="64" rx="10" opacity={i === 2 ? 1 : 0.55} />
      ))}
      <T x="52" y="70">Fix a CVE</T><T x="176" y="70">Upgrade</T>
      <T x="52" y="146">Spring Boot 3.3</T><T x="176" y="146">New service</T>
      <T x="52" y="222">Test suite</T><T x="176" y="222">Incident</T>
    </g>
  );
}

function Delivery() {
  const pts = [[40, 150], [80, 170], [120, 200], [160, 232], [200, 262], [240, 300], [280, 318]];
  return (
    <g {...S}>
      <path d="M40 340h240M40 100v240" opacity=".5" />
      {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${40 + i * 40} 340v-${[150, 132, 120, 96, 84, 66, 52][i]}`} strokeWidth="10" opacity=".22" />)}
      <path d={'M' + pts.map(p => p.join(' ')).join('L')} strokeWidth="1.75" />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" />)}
      <T x="40" y="84">Cycle time per run</T>
      <T x="40" y="372" o={0.85}>Week 1</T><T x="280" y="372" a="end" o={0.85}>Week 12</T>
    </g>
  );
}

function Governance() {
  const parts = ['Workflows', 'Harness', 'Context', 'IDP', 'Delivery'];
  return (
    <g {...S}>
      <rect x="28" y="44" width="264" height="340" rx="22" strokeWidth="1" />
      <T x="44" y="70" o={0.85}>Governance</T>
      {parts.map((p, i) => (
        <g key={p}><rect x="58" y={92 + i * 46} width="204" height="34" rx="8" opacity=".7" /><T x="74" y={114 + i * 46}>{p}</T></g>
      ))}
    </g>
  );
}

export const DIAGRAMS = [Workflows, Harness, Context, Idp, Delivery, Governance];

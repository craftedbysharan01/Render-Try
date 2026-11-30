/* The head every figure shares: its number in the margin, a heading, at most two sentences. */
export function FigHead({ n, id, title, children, dark = false }) {
  return (
    <header className={`fh${dark ? ' fh-d' : ''}`}>
      <p className="fh-n">Fig. {n}</p>
      <h2 id={id}>{title}</h2>
      {children && <p className="fh-p">{children}</p>}
    </header>
  );
}

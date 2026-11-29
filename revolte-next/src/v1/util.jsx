/* Split a heading into word spans while keeping one accessible string. The page's one reveal targets [data-words]. */
export function Words({ as: Tag = 'h2', children, className = '', reveal = true, ...rest }) {
  const text = String(children);
  return (
    <Tag className={className} aria-label={text} data-words={reveal ? '' : undefined} {...rest}>
      {text.split(' ').map((w, i) => <span key={i} aria-hidden="true"><span className="w">{w}</span>{' '}</span>)}
    </Tag>
  );
}

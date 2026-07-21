function TagList({ tags = [], tone = 'default' }) {
  const toneClass =
    tone === 'inverse'
      ? 'bg-slate-800 text-text-inverse-muted'
      : 'bg-surface-muted text-text-secondary';

  return (
    <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
      {tags.map((tag) => (
        <li key={tag} className={`px-2.5 py-1 text-xs font-medium tracking-wide ${toneClass}`}>
          {tag}
        </li>
      ))}
    </ul>
  );
}

export default TagList;

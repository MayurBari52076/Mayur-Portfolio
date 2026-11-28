// Built-in ILLUSTRATIVE previews (not real screenshots or real user data).
// To use a real screenshot, set `preview.image` in data/projects.js.
function Tasks() {
  const col = (x, title, cards) => (
    <g key={title}>
      <text x={x} y="62" fontSize="13" fontWeight="700" fill="var(--ink)" fontFamily="var(--font-mono)">{title}</text>
      {cards.map((w, i) => (
        <g key={i}>
          <rect x={x} y={78 + i * 66} width="150" height="54" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
          <rect x={x + 10} y={90 + i * 66} width={w} height="7" fill="var(--ink)" opacity=".7" />
          <rect x={x + 10} y={108 + i * 66} width="130" height="6" fill="var(--line)" />
          <rect x={x + 10} y={108 + i * 66} width={w * 0.8} height="6" fill="var(--accent)" />
        </g>
      ))}
    </g>
  )
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="400" fill="var(--bg-raised)" />
      <rect x="0" y="0" width="640" height="34" fill="var(--bg)" stroke="var(--line)" />
      <rect x="14" y="12" width="60" height="10" fill="var(--accent)" />
      {col(24, 'TO DO', [90, 70, 100])}
      {col(200, 'IN PROGRESS', [80, 100])}
      {col(376, 'DONE', [70, 90, 60])}
      <rect x="548" y="70" width="80" height="260" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="558" y={100 + i * 50} width={40 + (i % 2) * 14} height="22" fill={i === 1 ? 'var(--accent)' : 'var(--line)'} />)}
    </svg>
  )
}
function Finance() {
  const bars = [90, 140, 70, 170, 120, 200, 150]
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="640" height="400" fill="var(--bg-raised)" />
      <rect x="0" y="0" width="640" height="34" fill="var(--bg)" stroke="var(--line)" />
      <rect x="14" y="12" width="60" height="10" fill="var(--accent)" />
      {bars.map((h, i) => <rect key={i} x={40 + i * 52} y={330 - h} width="34" height={h} fill={i === 5 ? 'var(--accent)' : 'var(--ink)'} opacity={i === 5 ? 1 : 0.8} />)}
      <line x1="30" y1="330" x2="410" y2="330" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="520" cy="130" r="64" fill="none" stroke="var(--line)" strokeWidth="26" />
      <circle cx="520" cy="130" r="64" fill="none" stroke="var(--accent)" strokeWidth="26" strokeDasharray="170 400" transform="rotate(-90 520 130)" />
      <circle cx="520" cy="130" r="64" fill="none" stroke="var(--ink)" strokeWidth="26" strokeDasharray="90 400" strokeDashoffset="-170" transform="rotate(-90 520 130)" />
      <rect x="452" y="240" width="140" height="10" fill="var(--ink)" opacity=".7" />
      <rect x="452" y="262" width="100" height="10" fill="var(--line)" />
      <rect x="452" y="284" width="120" height="10" fill="var(--line)" />
      <rect x="452" y="320" width="140" height="44" fill="var(--bg)" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  )
}

export default function ProjectPreview({ preview, title }) {
  if (preview.image) {
    return (
      <div className="preview">
        <img src={preview.image} alt={`${title} screenshot`} loading="lazy" />
      </div>
    )
  }
  return (
    <div className="preview" role="img" aria-label={`Illustrative preview of ${title}`}>
      {preview.type === 'finance' ? <Finance /> : <Tasks />}
      <span className="preview__tag">illustrative preview</span>
    </div>
  )
}

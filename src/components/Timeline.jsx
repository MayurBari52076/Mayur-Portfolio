// Generic vertical timeline. Each entry: { id, when, title, subtitle, points[] }
export default function Timeline({ items, label }) {
  return (
    <ol className="tl" aria-label={label} style={{ listStyle: 'none', padding: 0 }}>
      {items.map((it) => (
        <li key={it.id} className="tl__item">
          <span className="tl__when">{it.when}</span>
          <h4>{it.title}</h4>
          <p className="tl__org">{it.subtitle}</p>
          {it.points?.length > 0 && <ul>{it.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        </li>
      ))}
    </ol>
  )
}

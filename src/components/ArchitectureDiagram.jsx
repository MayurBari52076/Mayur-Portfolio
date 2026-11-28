import { useId } from 'react'

// Editable diagram: draws whatever is in `architecture` (see data/projects.js).
const tones = {
  lime: { fill: 'var(--accent)', text: 'var(--accent-ink)', stroke: 'var(--ink)' },
  light: { fill: 'var(--ink)', text: 'var(--bg)', stroke: 'var(--ink)' },
  dark: { fill: 'var(--bg)', text: 'var(--ink)', stroke: 'var(--ink)' },
}

// Where a line from the node's centre toward `to` leaves the node's rectangle.
function edgePoint(node, to) {
  const cx = node.x + node.w / 2
  const cy = node.y + node.h / 2
  const dx = to.x - cx
  const dy = to.y - cy
  const t = Math.min(dx ? node.w / 2 / Math.abs(dx) : Infinity, dy ? node.h / 2 / Math.abs(dy) : Infinity)
  return { x: cx + dx * t, y: cy + dy * t }
}

function wrap(text, max) {
  const lines = []
  let line = ''
  text.split(' ').forEach((word) => {
    if ((line + ' ' + word).trim().length > max) {
      lines.push(line)
      line = word
    } else line = (line + ' ' + word).trim()
  })
  if (line) lines.push(line)
  return lines
}

export default function ArchitectureDiagram({ architecture, title }) {
  const uid = useId().replace(/:/g, '')
  const { width, height, nodes, edges } = architecture
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const center = (n) => ({ x: n.x + n.w / 2, y: n.y + n.h / 2 })

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${title} system architecture diagram`}>
      <defs>
        <marker id={`${uid}a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="var(--ink)" />
        </marker>
      </defs>
      {edges.map((e, i) => {
        const a = byId[e.from]
        const b = byId[e.to]
        const p1 = edgePoint(a, center(b))
        const p2 = edgePoint(b, center(a))
        const mx = (p1.x + p2.x) / 2
        const my = (p1.y + p2.y) / 2
        const lw = e.label.length * 6.8 + 14
        return (
          <g key={i}>
            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="var(--ink)" strokeWidth="2.5" markerEnd={`url(#${uid}a)`} markerStart={e.both ? `url(#${uid}a)` : undefined} />
            <rect x={mx - lw / 2} y={my - 11} width={lw} height="22" fill="var(--bg-raised)" stroke="var(--ink)" strokeWidth="1.5" />
            <text x={mx} y={my + 4} textAnchor="middle" fontSize="11.5" fontFamily="var(--font-mono)" fill="var(--ink)">{e.label}</text>
          </g>
        )
      })}
      {nodes.map((n) => {
        const t = tones[n.tone] ?? tones.dark
        const lines = wrap(n.sub, Math.floor((n.w - 24) / 7))
        return (
          <g key={n.id}>
            <rect x={n.x + 5} y={n.y + 5} width={n.w} height={n.h} fill="var(--accent)" opacity={n.tone === 'lime' ? 0 : 0.9} />
            <rect x={n.x} y={n.y} width={n.w} height={n.h} fill={t.fill} stroke={t.stroke} strokeWidth="2.5" />
            <text x={n.x + 14} y={n.y + 30} fontSize="18" fontWeight="800" fontFamily="var(--font-display)" fill={t.text}>{n.label}</text>
            {lines.map((l, i) => (
              <text key={i} x={n.x + 14} y={n.y + 54 + i * 16} fontSize="11.5" fontFamily="var(--font-mono)" fill={t.text} opacity="0.85">{l}</text>
            ))}
          </g>
        )
      })}
    </svg>
  )
}

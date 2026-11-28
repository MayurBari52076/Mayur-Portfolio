// Wordless circular animation. The children (the terminal) sit in the centre.
// Animation keyframes are in styles/animations.css.
export default function Orbit({ children }) {
  return (
    <div className="orbit">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <circle cx="200" cy="200" r="195" fill="none" stroke="var(--line)" strokeWidth="2" />
        <circle className="pulse" cx="200" cy="200" r="110" fill="none" stroke="var(--accent)" strokeWidth="3" />
        <circle className="pulse pulse--b" cx="200" cy="200" r="110" fill="none" stroke="var(--accent)" strokeWidth="3" />
        <g className="spin spin--a">
          <circle cx="200" cy="200" r="160" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="3 10" />
          <rect x="190" y="30" width="20" height="20" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.5" />
          <circle cx="200" cy="370" r="8" fill="var(--ink)" />
        </g>
        <g className="spin spin--b">
          <circle cx="200" cy="200" r="130" fill="none" stroke="var(--line)" strokeWidth="2" />
          <circle cx="200" cy="70" r="9" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.5" />
          <rect x="193" y="323" width="14" height="14" fill="var(--bg)" stroke="var(--ink)" strokeWidth="2.5" transform="rotate(45 200 330)" />
        </g>
        <g className="spin spin--c">
          <circle cx="200" cy="5" r="6" fill="var(--ink)" />
          <circle cx="200" cy="395" r="6" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2" />
        </g>
      </svg>
      {children}
    </div>
  )
}

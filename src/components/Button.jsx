// Renders a link-styled button. With no `href` it becomes a disabled placeholder
// (used for project links you have not filled in yet).
export default function Button({ href, children, solid = false, small = false, download, external = false, disabledLabel, ...rest }) {
  const cls = `btn${solid ? ' btn--solid' : ''}${small ? ' btn--sm' : ''}`
  if (!href) {
    return (
      <span className={cls} role="link" aria-disabled="true" title="Add this URL in src/data/projects.js">
        {disabledLabel ?? children}
      </span>
    )
  }
  return (
    <a
      className={cls}
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}

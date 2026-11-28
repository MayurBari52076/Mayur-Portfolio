import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => { document.title = 'Page not found — Mayur Bari' }, [])
  return (
    <main id="main" className="nf">
      <h1>404</h1>
      <p>This page does not exist. The link may be old or mistyped.</p>
      <Link className="btn btn--solid" to="/">Back to home</Link>
    </main>
  )
}

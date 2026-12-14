export default function NotFound() {
  return (
    <section className="wrap" style={{ padding: 'clamp(80px, 14vw, 160px) var(--gutter)' }}>
      <h1 className="sec-title" style={{ marginTop: 12 }}>This page doesn’t exist</h1>
      <p className="sec-intro" style={{ marginTop: 16 }}>The link may be old or mistyped.</p>
      <p style={{ marginTop: 28 }}><a href="/" className="btn btn-primary">Back to the homepage</a></p>
    </section>
  )
}

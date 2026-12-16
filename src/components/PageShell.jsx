function PageShell({ children, className = '' }) {
  const classes = className ? `card ${className}` : 'card'

  return (
    <main className="page">
      <section className={classes}>{children}</section>
    </main>
  )
}

export default PageShell

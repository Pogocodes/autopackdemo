export function ClientDirectory({ title, items }: { title: string; items: string[] }) {
  const sorted = [...items].sort((a, b) => a.localeCompare(b))

  return (
    <section className="client-directory" aria-labelledby={`client-heading-${title.toLowerCase().replaceAll(' ', '-')}`}>
      <div className="client-directory__head">
        <div>
          <p className="font-mono text-xs uppercase tracking-[.18em] text-primary">Autopack published list</p>
          <h2 id={`client-heading-${title.toLowerCase().replaceAll(' ', '-')}`}>{title}</h2>
        </div>
        <span>{items.length}<small> companies listed</small></span>
      </div>
      <ul className="client-directory__list" aria-label={`${title}, full client list`}>
        {sorted.map((name) => <li key={name}>{name}</li>)}
      </ul>
    </section>
  )
}


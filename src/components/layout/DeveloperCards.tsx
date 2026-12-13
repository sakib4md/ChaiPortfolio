import { useState } from 'react'

const developers = ['Shahid Afridi', 'Tariqie Aziz']

function DeveloperCard({ name }: { name: string }) {
  const [isFlipped, setIsFlipped] = useState(false)
  const initials = name.split(' ').map((part) => part[0]).join('')

  return (
    <button
      className={`developer-card${isFlipped ? ' is-flipped' : ''}`}
      type="button"
      aria-label={isFlipped ? `Show ${name}'s name` : `Show details for ${name}`}
      aria-pressed={isFlipped}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <span className="developer-card-inner">
        <span className="developer-card-face developer-card-front" aria-hidden={isFlipped}>
          <span className="developer-card-mark" aria-hidden="true">{initials}</span>
          <span className="developer-card-copy">
            <small>WEBSITE DEVELOPER</small>
            <strong>{name}</strong>
            <span className="developer-card-hint">Hover or tap to see more <span aria-hidden="true">↻</span></span>
          </span>
        </span>
        <span className="developer-card-face developer-card-back" aria-hidden={!isFlipped}>
          <span className="developer-card-copy">
            <small>BUILT WITH CARE</small>
            <strong>Jafrani Chai website</strong>
            <span className="developer-card-hint">Website design &amp; development</span>
          </span>
        </span>
      </span>
    </button>
  )
}

function DeveloperCards() {
  return (
    <section className="developer-section" aria-labelledby="developer-heading">
      <div className="developer-section-heading">
        <span className="eyebrow"><span className="eyebrow-line" /> A little credit, with care</span>
        <h2 id="developer-heading">The people behind<br /><em>this little corner.</em></h2>
        <p>Meet the developers who brought the Jafrani Chai website to life.</p>
      </div>
      <div className="developer-cards" aria-label="Website developers">
        {developers.map((name) => <DeveloperCard key={name} name={name} />)}
      </div>
    </section>
  )
}

export default DeveloperCards

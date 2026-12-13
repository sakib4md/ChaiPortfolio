import { useState } from 'react'
import afridiPortrait from '../../assets/afridi-cofounder-portrait.jpeg'
import tariqiePortrait from '../../assets/tarique_CO-founder.jpeg'

const founders = [
  {
    name: 'Shahid Afridi',
    role: 'Co-founder & CTO',
    image: afridiPortrait,
    isPlaceholder: false,
    story: 'Shahid’s founder story is about pairing thoughtful ideas with the warmth of a good cup. As co-founder and CTO, he helps shape Jafrani’s digital experience and its next steps.',
  },
  {
    name: 'Tariqie Aziz',
    role: 'Co-founder',
    image: tariqiePortrait,
    isPlaceholder: false,
    story: 'Tariqie’s story at Jafrani is rooted in the joy of sharing chai. As co-founder, he helps shape a welcoming place for familiar flavours and unhurried conversations.',
  },
]

function DeveloperCard({ name, role, image, isPlaceholder, story }: { name: string; role: string; image: string; isPlaceholder: boolean; story: string }) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <button
      className={`developer-card${isFlipped ? ' is-flipped' : ''}`}
      type="button"
      aria-label={isFlipped ? `Show ${name}'s card front` : `Read ${name}'s founder story`}
      aria-pressed={isFlipped}
      onClick={() => setIsFlipped((flipped) => !flipped)}
    >
      <span className="developer-card-inner">
        <span className="developer-card-face developer-card-front" aria-hidden={isFlipped}>
          <img className="developer-card-portrait" src={image} alt="" />
          {isPlaceholder && <span className="developer-card-portrait-note">ILLUSTRATED PLACEHOLDER</span>}
          <span className="developer-card-copy">
            <small>{role}</small>
            <strong>{name}</strong>
            <span className="developer-card-hint">Hover or tap to read the story</span>
          </span>
        </span>
        <span className="developer-card-face developer-card-back" aria-hidden={!isFlipped}>
          <span className="developer-card-copy">
            <small>THE STORY BEHIND THE CUP</small>
            <strong>{name}</strong>
            <span className="developer-card-hint">{role}</span>
            <span className="developer-card-story">{story}</span>
            <span className="developer-card-hint">Tap to turn back</span>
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
        <span className="eyebrow"><span className="eyebrow-line" /> A little about our founders</span>
        <h2 id="developer-heading">The people behind<br /><em>every cup.</em></h2>
        <p>Meet the co-founders who bring Jafrani Chai to life.</p>
      </div>
      <div className="developer-cards" aria-label="Jafrani Chai co-founders">
        {founders.map((founder) => <DeveloperCard key={founder.name} {...founder} />)}
      </div>
    </section>
  )
}

export default DeveloperCards

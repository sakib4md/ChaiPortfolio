import { teas } from '../../data/teas'
import Icon from '../ui/Icon'

function TeaMenuSection() {
  return (
    <section className="menu-section section-pad" id="menu">
      <div className="section-heading">
        <div>
          <span className="eyebrow"><span className="eyebrow-line" /> Made slowly. Sipped happily.</span>
          <h2>Meet your <em>new</em><br />usual.</h2>
        </div>
        <p>Seven little reasons to take a breath. Every cup is brewed fresh, with good tea, real spices and absolutely no hurry.</p>
      </div>
      <div className="tea-grid">
        {teas.map((tea) => (
          <article className="tea-card" key={tea.number}>
            <div className="tea-image-wrap">
              <img
                src={`https://images.unsplash.com/${tea.image}?auto=format&fit=crop&w=900&q=80`}
                alt={tea.alt}
                loading="lazy"
              />
              <span className="tea-number">{tea.number}</span>
              <span className="tea-tag">{tea.note}</span>
            </div>
            <div className="tea-card-copy">
              <div className="tea-title-row"><h3>{tea.name}</h3><span className="tea-price">{tea.price}</span></div>
              <span className="tea-hindi">{tea.hindi}</span>
              <p>{tea.description}</p>
              <a className="tea-order" href="#visit">Come try this <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
      <div className="menu-note"><Icon name="leaf" /><span>Prices are per cup. Ask us about less sugar or your favourite spice.</span><span className="menu-note-end">A FRESH CUP, ALWAYS</span></div>
    </section>
  )
}

export default TeaMenuSection

import Icon from '../ui/Icon'

function VisitSection() {
  return (
    <section className="visit-section section-pad" id="visit">
      <div className="visit-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> The kettle's on</span>
        <h2>Your next cup.<br /><em>Made with care.</em></h2>
        <p>From a bright cup of lemon tea to a slow-brewed saffron chai, there’s a little something for every mood.</p>
        <div className="visit-details">
          <div className="visit-detail"><Icon name="leaf" /><span><strong>Brewed fresh to order</strong><small>Good tea, real spices and no hurry.</small></span></div>
          <div className="visit-detail"><Icon name="cup" /><span><strong>Your cup, your way</strong><small>Choose a favourite or discover something new.</small></span></div>
        </div>
        <a className="button button-dark" href="#menu">Explore our chai menu <Icon name="arrow" /></a>
      </div>
      <div className="visit-card">
        <div className="visit-card-top"><span className="visit-dot" /> A LITTLE NOTE FROM US</div>
        <div className="visit-card-quote">“थोड़ी-सी चाय,<br />ढेर सारी बातें।”</div>
        <p>A little chai.<br />A whole lot to talk about.</p>
        <div className="visit-card-bottom"><Icon name="cup" /><span>With love, Afridi &amp; Tariqie</span></div>
      </div>
    </section>
  )
}

export default VisitSection

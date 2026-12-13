import Icon from '../ui/Icon'

function VisitSection() {
  return (
    <section className="visit-section section-pad" id="visit">
      <div className="visit-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> The kettle's on</span>
        <h2>Find us. Find<br /><em>your moment.</em></h2>
        <p>Right here in Rourkela, with a warm cup and a seat waiting. Stop by for five minutes—or stay for the whole conversation.</p>
        <div className="visit-details">
          <div className="visit-detail"><Icon name="pin" /><span><strong>Rourkela 769003</strong><small>Sundargarh district, Odisha, India</small></span></div>
          <div className="visit-detail"><Icon name="clock" /><span><strong>Here when chai calls</strong><small>Drop by and say hello—we’d love to meet you.</small></span></div>
        </div>
        <a className="button button-dark" href="https://maps.google.com/?q=Rourkela%2C+Odisha%2C+India" target="_blank" rel="noreferrer">Explore Rourkela on the map <Icon name="arrow" /></a>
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

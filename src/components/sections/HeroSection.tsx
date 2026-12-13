import Icon from '../ui/Icon'

function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> A neighbourhood chai house · Rourkela</span>
        <h1>Some days<br />need <em>a little</em><br />more chai.</h1>
        <p>Slow-brewed, generously poured, and always made with heart. Your favourite little pause in the middle of a busy day.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#menu">Find your cup <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#story">A little about us <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-footnote"><span className="hero-stars" aria-label="five stars">★★★★★</span><span>Made fresh, just for you</span></div>
      </div>
      <div className="hero-visual">
        <img
          src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=1300&q=85"
          alt="A warm cup of chai ready to share"
        />
        <div className="hero-image-shade" />
        <div className="hero-image-caption"><span>A GOOD CUP<br />CHANGES EVERYTHING.</span><Icon name="leaf" /></div>
        <div className="hero-stamp"><span>POURED<br />WITH LOVE</span><Icon name="leaf" /></div>
      </div>
      <div className="hero-side-note">A LITTLE CUP OF COMFORT, SINCE DAY ONE</div>
    </section>
  )
}

export default HeroSection

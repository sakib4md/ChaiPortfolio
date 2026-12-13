function StorySection() {
  return (
    <section className="story-section" id="story">
      <div className="story-image">
        <img
          src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=1100&q=85"
          alt="A traditional tea service with freshly brewed tea"
          loading="lazy"
        />
        <div className="story-image-label"><span>GOOD TEA.<br />GOOD COMPANY.<br />THAT'S THE WHOLE IDEA.</span></div>
      </div>
      <div className="story-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> A small story, from the heart</span>
        <h2>Two friends.<br />One very big<br /><em>love for chai.</em></h2>
        <p className="story-lead">Jafrani started with a simple thought: what if your everyday cup felt a little more special?</p>
        <p>So Afridi and Tarique set out to make the kind of chai that brings people together. The slow kind, made with fresh ingredients, good conversations and the belief that a little warmth can change your whole day.</p>
        <p>From our first kettle to your familiar order, this is a neighbourhood place made for the in-between moments. Pull up a chair. You’re already one of us.</p>
        <div className="founders"><span className="founder-initials">A <span>&</span> T</span><span>With warmth,<strong>Afridi &amp; Tarique</strong></span></div>
      </div>
    </section>
  )
}

export default StorySection

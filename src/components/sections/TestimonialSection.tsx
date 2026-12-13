function TestimonialSection() {
  return (
    <section className="testimonial-section" id="kind-words">
      <div className="testimonial-photo">
        <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1000&q=85" alt="A comforting cup of tea shared over a conversation" loading="lazy" />
      </div>
      <div className="testimonial-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> The nicest thing is hearing it from you</span>
        <div className="review-stars" aria-label="five out of five stars">★★★★★</div>
        <blockquote>“ज़ाफ़रान वाली चाय का स्वाद ही कुछ अलग है—हर घूँट में घर जैसा सुकून।”</blockquote>
        <p className="review-translation">“There’s something special about the saffron chai—every sip feels like coming home.”</p>
        <div className="review-credit"><span className="review-avatar">R</span><span><strong>A chai-loving regular</strong><small>Rourkela, Odisha</small></span></div>
        <div className="review-pagination"><span className="pagination-active" /><span /><span /><span /><span className="review-pagination-label">KIND WORDS, FRESHLY SHARED</span></div>
      </div>
    </section>
  )
}

export default TestimonialSection

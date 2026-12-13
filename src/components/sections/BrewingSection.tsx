import Icon from '../ui/Icon'

const steps = [
  {
    number: '01',
    title: 'Good leaves',
    description: 'We start with carefully chosen tea leaves. Strong enough to sing, smooth enough to sip slowly.',
    icon: 'leaf',
  },
  {
    number: '02',
    title: 'Real spices',
    description: 'Ginger crushed fresh. Cardamom cracked by hand. Saffron saved for something special.',
    icon: 'spice',
  },
  {
    number: '03',
    title: 'Time & care',
    description: 'Let it come to a gentle boil. Give the flavours time to find each other. No rushing.',
    icon: 'clock',
  },
  {
    number: '04',
    title: 'Your kind of cup',
    description: 'A little less sweet? Extra ginger? Tell us how you like it—we’ll remember.',
    icon: 'cup',
  },
] as const

function BrewingSection() {
  return (
    <section className="ritual-section section-pad" id="ritual">
      <div className="ritual-heading">
        <span className="eyebrow"><span className="eyebrow-line" /> No shortcuts, just good chai</span>
        <h2>Good things take<br /><em>a little time.</em></h2>
        <p>There’s a reason our kettle never sits still. A lovely cup is a few thoughtful little steps, each one worth it.</p>
      </div>
      <div className="ritual-steps">
        {steps.map((step) => (
          <article className="ritual-step" key={step.number}>
            <span className="step-number">{step.number}</span>
            <span className={step.icon === 'spice' ? 'step-icon spice-icon' : 'step-icon'}>
              {step.icon === 'spice' ? '✳' : <Icon name={step.icon} />}
            </span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BrewingSection

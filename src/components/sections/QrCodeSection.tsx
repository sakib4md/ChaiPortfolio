const qrCodePath = `${import.meta.env.BASE_URL}jafrani-chai-qr.svg`

function QrCodeSection() {
  return (
    <section className="qr-section" aria-labelledby="qr-heading">
      <div className="qr-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> A little chai, wherever you go</span>
        <h2 id="qr-heading">One scan.<br /><em>Your next cup.</em></h2>
        <p>Scan to visit Jafrani Chai, or download the code to share it with a friend.</p>
        <a className="button button-dark" href={qrCodePath} download="jafrani-chai-qr.svg">
          Download the QR code <span aria-hidden="true">↗</span>
        </a>
      </div>
      <aside className="qr-card" aria-label="Scan to visit Jafrani Chai">
        <img src={qrCodePath} alt="QR code that opens the Jafrani Chai website" />
        <span>SCAN TO VISIT JAFRANI CHAI</span>
      </aside>
    </section>
  )
}

export default QrCodeSection

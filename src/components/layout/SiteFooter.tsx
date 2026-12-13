import Icon from '../ui/Icon'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="wordmark footer-brand" href="#home">
        <span className="brand-mark"><Icon name="cup" /></span>
        <span>jafrani<span className="wordmark-light"> chai</span><small>BREWED WITH A LITTLE MORE HEART</small></span>
      </a>
      <p>चाय अच्छी हो, तो दिन अच्छा हो जाता है।<br /><span>A good cup can make a good day.</span></p>
      <a className="footer-social" href="#visit" aria-label="Visit Jafrani Chai"><Icon name="instagram" /></a>
      <span className="footer-credit">A LITTLE LOVE FROM OUR KETTLE · © 2025 JAFRANI CHAI</span>
    </footer>
  )
}

export default SiteFooter

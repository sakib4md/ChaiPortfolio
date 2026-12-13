import { useState } from 'react'
import Icon from '../ui/Icon'
import { navItems } from '../../data/navigation'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Jafrani Chai home" onClick={closeMenu}>
        <span className="brand-mark"><Icon name="cup" /></span>
        <span>jafrani<span className="wordmark-light"> chai</span><small>BREWED WITH A LITTLE MORE HEART</small></span>
      </a>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <a className="nav-cta" href="#menu" onClick={closeMenu}>See the menu <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}

export default SiteHeader

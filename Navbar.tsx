import { useEffect, useState } from 'react'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#careers', label: 'Careers' },
  { href: '#contact', label: 'Contact' },
] as const

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={scrolled ? 'navbar navbar--scrolled' : 'navbar'}>
      <div className="container navbarInner">
        <a className="brand" href="#home" aria-label="nexora-digital">
          <span className="brandMark" aria-hidden="true">
            ◈
          </span>
          <span className="brandText">
            Nexora <span className="brandAccent">Digital</span>
          </span>
        </a>

        <nav className="navLinks" aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="navLink">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn--primary btn--small"
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          Get a quote
        </a>
      </div>
    </header>
  )
}


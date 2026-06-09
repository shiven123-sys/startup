export function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="container footerInner">
        <div className="footerCol">
          <div className="footerBrand">Nexora Digital</div>
          <div className="footerMuted">Design • Development • Growth</div>
        </div>

        <div className="footerCol">
          <div className="footerTitle">Quick links</div>
          <div className="footerLinks">
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#careers">Careers</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footerCol">
          <div className="footerTitle">Reach us</div>
          <div className="footerMuted">Email: hello@nexora.digital</div>
          <div className="footerMuted">Founder & CEO: Shivam Jha</div>
        </div>
      </div>

      <div className="container footerBottom">
        <span>© {new Date().getFullYear()} Nexora Digital. All rights reserved.</span>
        <span className="footerDot">•</span>
        <span>Built with React + Vite</span>
      </div>
    </footer>
  )
}


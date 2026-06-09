import { Section } from '../components/Section'
import heroImg from '../assets/hero.png'

export function Home() {
  return (
    <main>
      <section id="home" className="heroWrap" aria-label="Hero">
        <div className="container heroInner">
          <div className="heroLeft">
            <div className="pill">
              Premium digital for startups & brands
            </div>
            <h1 className="heroTitle">
              Nexora <span className="heroAccent">Digital</span>
              <br />
              Websites that look sharp and convert.
            </h1>
            <p className="heroSub">
              Design + development + growth—built for speed, clarity, and measurable results.
            </p>

            <div className="heroCtas">
              <a className="btn btn--primary" href="#contact">
                Talk to us
              </a>
              <a className="btn btn--ghost" href="#services">
                Explore services
              </a>
            </div>

            <div className="heroStats" role="list">
              <div className="stat" role="listitem">
                <div className="statNum">Fast</div>
                <div className="statLabel">Performance-first UI</div>
              </div>
              <div className="stat" role="listitem">
                <div className="statNum">Clean</div>
                <div className="statLabel">Modern component systems</div>
              </div>
              <div className="stat" role="listitem">
                <div className="statNum">Growth</div>
                <div className="statLabel">Conversion-ready layouts</div>
              </div>
            </div>
          </div>

          <div className="heroRight" aria-hidden="true">
            <div className="heroCard">
              <img className="heroImg" src={heroImg} alt="" />
              <div className="heroCardGlow" />
              <div className="heroCardMeta">
                <div className="metaRow">
                  <span className="metaDot" />
                  <span>Design System</span>
                </div>
                <div className="metaRow">
                  <span className="metaDot" />
                  <span>SEO Ready</span>
                </div>
                <div className="metaRow">
                  <span className="metaDot" />
                  <span>Analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section id="services" eyebrow="What we do" title="Services">
        <div className="grid grid--3">
          <div className="card card--service">
            <div className="cardTitle">Web Design</div>
            <div className="cardDesc">Conversion-focused landing pages with premium UI.</div>
          </div>
          <div className="card card--service">
            <div className="cardTitle">Development</div>
            <div className="cardDesc">React + TypeScript builds optimized for speed.</div>
          </div>
          <div className="card card--service">
            <div className="cardTitle">Growth</div>
            <div className="cardDesc">SEO foundations, content structure, and iteration.</div>
          </div>
        </div>
      </Section>

      <Section
        id="portfolio"
        eyebrow="Proof" 
        title="Trusted by teams"
      >
        <div className="grid grid--2">
          <div className="testimonial">
            <div className="quote">“Clean design. Fast delivery. Strong results.”</div>
            <div className="who">Founder, Startup Studio</div>
          </div>
          <div className="testimonial">
            <div className="quote">“Our conversion rate improved after launch.”</div>
            <div className="who">Growth Lead, E-commerce Brand</div>
          </div>
          <div className="testimonial">
            <div className="quote">“Performance-first pages that feel premium.”</div>
            <div className="who">Product Manager, SaaS</div>
          </div>
          <div className="testimonial">
            <div className="quote">“A modern component system we can scale.”</div>
            <div className="who">Design Ops, Agency Partner</div>
          </div>
        </div>
      </Section>

      <Section id="careers" eyebrow="Team" title="Careers">
        <div className="callout">
          <div>
            <div className="calloutTitle">Want to build premium websites?</div>
            <div className="calloutDesc">Join us. We value quality, clarity, and ownership.</div>
          </div>
          <a className="btn btn--primary" href="#contact">
            Contact for roles
          </a>
        </div>
      </Section>
    </main>
  )
}


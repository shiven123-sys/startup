import { Section } from '../components/Section'

const roles = [
  { title: 'Frontend Developer', level: 'Mid / Senior', desc: 'React, TypeScript, performance tuning.' },
  { title: 'UI/UX Designer', level: 'Mid', desc: 'Design systems, prototyping, pixel-perfect execution.' },
  { title: 'Content & SEO', level: 'Contract', desc: 'Copywriting, on-page SEO, landing page optimization.' },
]

export function Careers() {
  return (
    <Section id="careers" eyebrow="Join the team" title="Careers">
      <div className="grid grid--2">
        {roles.map((r) => (
          <div className="card card--soft" key={r.title}>
            <div className="cardTitle">{r.title}</div>
            <div className="cardMuted">{r.level}</div>
            <div className="cardDesc">{r.desc}</div>
            <div className="cardFooter">
              <a
                className="link"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                Apply via contact
              </a>
              <span className="cardArrow" aria-hidden="true">
                →
              </span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}


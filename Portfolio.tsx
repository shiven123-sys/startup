import { Section } from '../components/Section'

const cards = [
  {
    title: 'E-commerce Launch',
    desc: 'Conversion-focused storefront with fast checkout and analytics.',
    tag: 'Shopify / Web',
  },
  {
    title: 'Brand Website',
    desc: 'Premium landing experience with performance-first design.',
    tag: 'Web Design',
  },
  {
    title: 'SaaS Marketing',
    desc: 'Messaging + UI system to turn visitors into qualified leads.',
    tag: 'Growth',
  },
  {
    title: 'App Landing + SEO',
    desc: 'Search-ready pages, structured content, and clean UI components.',
    tag: 'SEO',
  },
]

export function Portfolio() {
  return (
    <Section id="portfolio" eyebrow="Work that ships" title="Portfolio">
      <div className="grid grid--3">
        {cards.map((c) => (
          <div key={c.title} className="card">
            <div className="cardTag">{c.tag}</div>
            <div className="cardTitle">{c.title}</div>
            <div className="cardDesc">{c.desc}</div>
            <div className="cardFooter">
              <a href="#contact" className="link">
                Request similar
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


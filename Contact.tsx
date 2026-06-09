import { useMemo, useState } from 'react'
import { Section } from '../components/Section'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const whatsappNumber = '7973010037'

  const waUrl = useMemo(() => {
    const text = `Hi Nexora Digital!%0A\nName: ${name || '-'}%0A\nEmail: ${email || '-'}%0A\nMessage: ${
      message || '-'
    }%0A`

    // text already contains %0A - still encodeURIComponent for safety
    const encoded = encodeURIComponent(text.replace(/%0A/g, '\n'))
    return `https://wa.me/${whatsappNumber}?text=${encoded}`
  }, [email, message, name])

  return (
    <Section id="contact" eyebrow="Let’s talk" title="Contact">
      <div className="contactGrid">
        <div className="contactLeft">
          <div className="contactLead">
            Tell us what you’re building. We’ll reply with next steps and a clear quote.
          </div>

          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault()
              window.open(waUrl, '_blank', 'noreferrer')
            }}
          >
            <label className="field">
              <span className="label">Your name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul"
                required
              />
            </label>

            <label className="field">
              <span className="label">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. rahul@email.com"
                type="email"
                required
              />
            </label>

            <label className="field">
              <span className="label">Message</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What do you need? Timeline? Budget range?"
                rows={5}
                required
              />
            </label>

            <div className="formActions">
              <button className="btn btn--primary" type="submit">
                Send via WhatsApp
              </button>
              <div className="formHint">
                Opens WhatsApp with your message prefilled.
              </div>
            </div>
          </form>
        </div>

        <div className="contactRight">
          <div className="miniCard">
            <div className="miniTitle">Fast response</div>
            <div className="miniDesc">Typical reply within 24 hours on weekdays.</div>
          </div>
          <div className="miniCard">
            <div className="miniTitle">What we need</div>
            <div className="miniDesc">Project goals, reference links, and desired launch date.</div>
          </div>

          <a className="btn btn--ghost" href={waUrl} target="_blank" rel="noreferrer">
            WhatsApp (prefilled)
          </a>
        </div>
      </div>
    </Section>
  )
}


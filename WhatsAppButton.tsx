function toWhatsAppUrl(numberDigits: string, text: string) {
  const encoded = encodeURIComponent(text)
  // wa.me expects countrycode+number without +
  return `https://wa.me/${numberDigits}?text=${encoded}`
}

export function WhatsAppButton() {
  // Default placeholders; replace these two values if you want a specific WhatsApp.
  const whatsappNumber = '7973010037'
  const message = 'Hi Nexora Digital! I want help with a website/business solution.'

  const url = toWhatsAppUrl(whatsappNumber, message)

  return (
    <a
      className="waFab"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="waFabIcon" aria-hidden="true">
        ☎
      </span>
      <span className="waFabText">WhatsApp</span>
    </a>
  )
}


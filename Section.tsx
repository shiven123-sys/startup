import type { ReactNode } from 'react'

export function Section(props: {
  id?: string
  title: string
  eyebrow?: string
  children: ReactNode
}) {
  return (
    <section className="section" id={props.id}>
      <div className="container">
        <div className="sectionHeader">
          {props.eyebrow ? <div className="eyebrow">{props.eyebrow}</div> : null}
          <h2>{props.title}</h2>
        </div>
        {props.children}
      </div>
    </section>
  )
}



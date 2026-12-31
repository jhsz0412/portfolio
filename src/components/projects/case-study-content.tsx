import type { CaseStudyItem } from "@/data/types"

export function BulletList({ items }: { items: string[] }) {
  return <ul className="case-bullets">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

export function DetailList({ items }: { items: CaseStudyItem[] }) {
  return (
    <dl className="case-detail-list">
      {items.map(({ title, description }) => (
        <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
      ))}
    </dl>
  )
}

export function Flow({ steps }: { steps: CaseStudyItem[] }) {
  return (
    <ol className="case-flow">
      {steps.map(({ title, description }) => (
        <li key={title}>
          <strong>{title}</strong>
          {description && <p>{description}</p>}
        </li>
      ))}
    </ol>
  )
}

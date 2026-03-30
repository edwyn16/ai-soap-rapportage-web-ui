type ReasoningCardProps = {
    items: string[]
}

const ReasoningCard = ({ items }: ReasoningCardProps) => {
  return (
    <article className="rounded-xl border border-border bg-surface p-4 shadow-sm">
        <h3 className="font-heading text-2xl font-semibold text-text"> Why this suggestion </h3>
        <div className="mt-4 space-y-4">
            {items.map((item) => (
                <p key={item} className="text-base leading-8 text-text-soft">
                    {item}
                </p>
            ))}
        </div>
    </article>
  )
}

export default ReasoningCard
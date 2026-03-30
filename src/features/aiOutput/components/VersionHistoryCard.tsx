import type { VersionHistoryItem } from "../data/aiOutputDetailData"

type VersionHistoryCardProps = {
    items: VersionHistoryItem[]
}

const dotClass = (muted?: boolean) => muted ? "bg-border-strong" : "bg-text"

const VersionHistoryCard = ({ items }: VersionHistoryCardProps) => {
  return (
    <article className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <h3 className="font-heading text-2xl font-semibold text-text"> Previous versions & changes </h3>

        <div className="mt-6 space-y-6">
            {items.map((item, index) => (
                <div key={item.id} className={index < items.length - 1 ? "border-b border-border pb-5" : ""}>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex gap-3">
                            <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${dotClass(item.muted)}`} />
                            <div>
                                <p className={`text-xl font-medium ${item.muted ? "text-text-muted" : "text-text"}`}> {item.title} </p>

                                {item.description ? (
                                    <p className="mt-2 text-base text-text-soft"> {item.description} </p>
                                ) : null}
                            </div>
                        </div>

                        {item.timestamp ? (
                            <p className="text-base text-text-muted"> {item.timestamp} </p>
                        ) : null}
                    </div>
                </div>
            ))}
        </div>
    </article>
  )
}

export default VersionHistoryCard
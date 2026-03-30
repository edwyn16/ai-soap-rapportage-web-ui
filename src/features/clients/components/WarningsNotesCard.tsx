import { AlertTriangle, MessageCircle, Plus } from "lucide-react"

type NoticeType = 'danger' | 'warning' | 'info'

type NoticeItem = {
    id: string
    type: NoticeType
    title: string
    description: string
    meta?: string
}

type WarningsNotesCardProps = {
    notices?: NoticeItem[]
    onAddNote?: () => void
}

const noticesStyles: Record<NoticeType, string> = {
    danger: 'border border-accent-red bg-accent-red-soft text-accent-red',
    warning: 'border border-accent-orange bg-accent-orange-soft text-accent-orange',
    info: 'border border-border bg-surface-muted text-text-soft',
}

const noticeIcons: Record<NoticeType, React.ElementType> = {
    danger: AlertTriangle,
    warning: AlertTriangle,
    info: MessageCircle,
}

const WarningsNotesCard = ({ notices = [], onAddNote, }: WarningsNotesCardProps) => {
    return (
        <section className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-text"> Warnings & Notes </h2>

            <div className="mt-4 space-y-3">
                {notices.length === 0 ? (
                    <div className="rounded-md border border-dashed border-border bg-surface-muted p-4 text-sm text-text-muted">
                        No warnings or notes available.
                    </div>
                    ) : (
                        notices.map((notice) => (
                        <article key={notice.id} className={`rounded-md border p-4 text-sm ${noticesStyles[notice.type]}`}>
                            <div className="flex items-start gap-3">
                                {/* Icon */}
                                <div className="mt-0.5">
                                    {(() => {
                                        const Icon = noticeIcons[notice.type]
                                        return <Icon className="h-5 w-5" strokeWidth={1.8} />
                                    })()}
                                </div>

                                {/* Content */}
                                <div>
                                    <p className="font-semibold"> {notice.title} </p>
                                    <p className="mt-1"> {notice.description} </p>
                                    {notice.meta ? (
                                        <p className="mt-2 text-xs opacity-80"> {notice.meta} </p>
                                    ) : null}
                                </div>
                            </div>
                        </article>
                    ))
                )}
            </div>

            <button type="button" onClick={onAddNote} className="mt-4 w-full flex items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-text transition hover:border-primary hover:text-primary cursor-pointer">
                <Plus className="h-4 w-4" />
                Add New Note
            </button>
        </section>
    )
}

export default WarningsNotesCard
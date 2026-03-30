import { Sparkles } from "lucide-react"

type ApprovalSummaryCardProps = {
    summary: string
    reliabilityLabel?: string
}

const ApprovalSummaryCard = ({ summary, reliabilityLabel="High", }: ApprovalSummaryCardProps) => {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-text-soft" />
            <h2 className="font-heading text-2xl font-semibold text-text"> AI Summary </h2>
        </div>

        <p className="mt-8 text-lg leading-8 text-text-soft"> {summary} </p>

        <div className="mt-10 flex items-center gap-3">
            <span className="text-base font-semibold text-text-soft"> AI Reliability: </span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700"> {reliabilityLabel} </span>
        </div>
    </section>
  )
}

export default ApprovalSummaryCard
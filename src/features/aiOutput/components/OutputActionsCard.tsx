import { Check, Pencil, X } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"

type OutputActionsCardProps = {
    feedback: string
    onFeedbackChange: (value: string) => void
}

const OutputActionsCard = ({ feedback, onFeedbackChange }: OutputActionsCardProps) => {
    const navigate = useNavigate()
    const { clientId, reportId } = useParams()

    const handleApprove = () => {
        if (!clientId) return
        navigate(`/clients/${clientId}/reports/${reportId}/approval`)
    }
    
  return (
    <article className="rounded-xl border border-border bg-surface p-4 shadow-sm">
        <h3 className="font-heading text-2xl font-semibold text-text"> Actions </h3>
        
        <div className="mt-5 space-y-4">
            <button type="button" onClick={handleApprove}
                className="flex min-h-14 w-full gap-2 items-center justify-center rounded-lg bg-text px-4 text-lg font-semibold text-text-inverse transition hover:opacity-90 cursor-pointer">
                    <Check className="h-5 w-5" />
                    Approve
            </button>
            <button type="button" className="flex min-h-14 w-full gap-2 items-center justify-center rounded-lg border border-text bg-surface px-4 text-lg font-semibold text-text transition hover:bg-surface-muted cursor-pointer">
                <Pencil className="h-5 w-5" />
                Edit
            </button>
            <button type="button" className="flex min-h-14 w-full gap-2 items-center justify-center rounded-lg border border-danger/30 text-danger bg-surface px-4 text-lg font-semibold transition hover:bg-danger/30 cursor-pointer">
                <X className="h-5 w-5" />
                Reject
            </button>
        </div>

        <div className="mt-6 space-y-2">
            <label htmlFor="ai-output-feedback" className="block text-base font-semibold text-text-soft">
                Notes / Feedback (Optional)
            </label>
            <textarea id="ai-output-feedback" value={feedback} onChange={(e) => onFeedbackChange(e.target.value)} placeholder="Add your notes..." rows={4}
                className="w-full rounded-lg border border-border bg-surface-muted px-4 py-3 text-base text-text placeholder:text-text-muted focus:border-primary focus:outline-none"/>
        </div>
    </article>
  )
}

export default OutputActionsCard
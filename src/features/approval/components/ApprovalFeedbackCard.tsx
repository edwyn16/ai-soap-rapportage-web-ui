import { CheckCircle2, RefreshCw, Sparkles, XCircle } from "lucide-react"


type ApprovalFeedbackCardProps = {
    feedback: string
    onFeedbackChange: (value: string) => void
    onRegenerate: () => void
    onAdjustWithAi: () => void
    onSaveDraft: () => void
    onReject: () => void
    onApprove: () => void
}

const ApprovalFeedbackCard = ({ feedback, onFeedbackChange, onRegenerate, onAdjustWithAi, onSaveDraft, onReject, onApprove }: ApprovalFeedbackCardProps) => {
  return (
    <section className="space-y-5">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <h2 className="font-heading text-2xl font-semibold text-text"> Changes or feedback </h2>

            <textarea value={feedback} onChange={(e) => onFeedbackChange(e.target.value)} placeholder="Add corrections or comments here..." rows={5}
                className="mt-6 w-full resize-none rounded-xl border border-border bg-surface-muted px-4 py-4 text-base text-text outline-none transition placeholder:text-text-muted focus:border-primary" />
            
            <div className="mt-5 flex flex-wrap gap-3">
                <button type="button" onClick={onRegenerate} className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-base font-medium text-text transition hover:bg-surface-muted cursor-pointer">
                    <RefreshCw className="h-4 w-4" />
                    Regenerate
                </button>
                <button type="button" onClick={onAdjustWithAi} className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-base font-medium text-text transition hover:bg-surface-muted cursor-pointer">
                    <Sparkles className="h-4 w-4" />
                    Customize with AI
                </button>
            </div>
        </div>

        <div className="sticky bottom-0 z-10 border-t border-border bg-bg/95 px-0 py-4 backdrop-blur">
            <div className="grid gap-3 md:grid-cols-3">
                <button type="button" onClick={onSaveDraft} className="rounded-xl border border-border bg-surface px-5 py-4 text-lg font-semibold text-text transition hover:bg-surface-muted cursor-pointer">
                    Save draft
                </button>
                <button type="button" onClick={onReject} className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-5 py-4 text-lg font-semibold text-red-600 transition hover:bg-red-100 cursor-pointer">
                    <XCircle />
                    Reject
                </button>
                <button type="button" onClick={onApprove} className="inline-flex items-center justify-center gap-2 rounded-xl border bg-green-600 px-5 py-4 text-lg font-semibold text-white transition hover:opacity-90 cursor-pointer">
                    <CheckCircle2 />
                    Approve
                </button>
            </div>
        </div>
    </section>
  )
}

export default ApprovalFeedbackCard
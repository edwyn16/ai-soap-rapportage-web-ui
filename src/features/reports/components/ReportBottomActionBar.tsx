import { Check, Save, X } from "lucide-react"

type ReportBottomActionBarProps = {
    onReject: () => void
    onSaveDraft: () => void
    onApprove: () => void
}

const ReportBottomActionBar = ({ onReject, onSaveDraft, onApprove }: ReportBottomActionBarProps) => {
  return (
    <div className="sticky bottom-0 z-20 border-t border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:justify-end lg:px-8">
            <button type="button" onClick={onReject}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-base font-medium text-text transition hover:bg-surface-muted md:min-w-45 cursor-pointer">
                    <X className="h-5 w-5" />
                    Reject
            </button>
            <button type="button" onClick={onSaveDraft}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-base font-medium text-text transition hover:bg-surface-muted md:min-w-55 cursor-pointer">
                    <Save className="h-5 w-5" />
                    Save Draft
            </button>
            <button type="button" onClick={onApprove}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-text px-5 py-3 text-base font-medium text-text-inverse transition hover:opacity-90 md:min-w-65 cursor-pointer">
                    <Check className="h-5 w-5" />
                    Approve & Save
            </button>
        </div>
    </div>
  )
}

export default ReportBottomActionBar
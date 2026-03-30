import { Save } from "lucide-react"

type ReportQuickActionsProps = {
    onRegenerate: () => void
    onAdjustWithAi: () => void
    onSaveDraft: () => void
}

const ReportQuickActions = ({ onRegenerate, onAdjustWithAi, onSaveDraft }: ReportQuickActionsProps) => {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h3 className="font-heading text-xl font-semibold"> Quick Actions </h3>

        <div className="mt-5 space-y-3">
            <button type="button" onClick={onRegenerate} className="w-full rounded-lg border border-border bg-surface px-4 py-3.5 text-base font-medium text-text transition hover:bg-surface-muted cursor-pointer">
                Regenerate
            </button>
            <button type="button" onClick={onAdjustWithAi} className="w-full rounded-lg border border-border bg-surface px-4 py-3.5 text-base font-medium text-text transition hover:bg-surface-muted cursor-pointer">
                Adjust with AI
            </button>
            <button type="button" onClick={onSaveDraft} className="inline-flex items-center justify-center gap-2 w-full rounded-lg border border-border bg-surface px-4 py-3.5 text-base font-medium text-text transition hover:bg-surface-muted cursor-pointer">
                <Save className="h-4 w-4" />
                Save Draft
            </button>
        </div>
    </div>
  )
}

export default ReportQuickActions
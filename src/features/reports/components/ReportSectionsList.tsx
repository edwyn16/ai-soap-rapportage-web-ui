import type { SoapSection, SoapSectionKey } from "../data/reportReviewData"
import SoapSectionCard from "./SoapSectionCard"

type ReportSectionsListProps = {
    sections: SoapSection[]
    openSections: Record<SoapSectionKey, boolean>
    onToggleSection: (key: SoapSectionKey) => void
    onUpdateSection: (key: SoapSectionKey, value: string) => void
}

const ReportSectionsList = ({ sections, openSections, onToggleSection, onUpdateSection, }: ReportSectionsListProps) => {
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="font-heading text-2xl font-semibold"> AI-Generated Report </h2>

            <div className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-muted px-3 py-2 text-sm font-medium text-text-soft">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                AI
            </div>
        </div>

        <div className="space-y-4">
            {sections.map((section) => (
                <SoapSectionCard key={section.key} section={section} isOpen={openSections[section.key]} onToggle={() => onToggleSection(section.key)} onChange={(value) => onUpdateSection(section.key, value)} />
            ))}
        </div>
    </div>
  )
}

export default ReportSectionsList
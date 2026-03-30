import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react"
import type { SoapSection } from '../data/reportReviewData'
import { useNavigate, useParams } from "react-router-dom"

type SoapSectionCardProps = {
    section: SoapSection
    isOpen: boolean
    onToggle: () => void
    onChange: (value: string) => void
}

const SoapSectionCard = ({ section, isOpen, onToggle, onChange, }: SoapSectionCardProps) => {
    const navigate = useNavigate()
    const { clientId, reportId } = useParams()

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-surface-muted">
        <button type="button" onClick={onToggle} className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left">
            <div className="flex items-center gap-4">
                <span className="font-heading text-3xl font-semibold leading-none">
                    {section.letter}
                </span>
                <span className="text-lg font-semibold text-text-soft"> {section.title} </span>
            </div>

            {isOpen ? (
                <ChevronDown className="h-5 w-5 text-text cursor-pointer" />
            ): (
                <ChevronRight className="h-5 w-5 text-text cursor-pointer" />
            )}
        </button>

        {isOpen && (
            <div className="border-t border-border bg-surface px-4 py-4">
                <textarea aria-label="textarea" value={section.content} onChange={(e) => onChange(e.target.value)} rows={6}
                    className="w-full resize-none rounded-lg border border-border bg-surface p-4 text-base text-text outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary-light" />
                
                {section.suggestion ? (
                    <p className="mt-3 text-sm text-text-muted"> {section.suggestion} </p>
                ) : null}

                <button type="button" onClick={() => navigate(`/clients/${clientId}/reports/${reportId}/ai-output/${section.key}`)}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline cursor-pointer">
                        View AI Output
                        <ArrowRight className="h-4 w-4" />
                </button>
            </div>
        )}
    </article>
  )
}

export default SoapSectionCard
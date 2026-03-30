import { Pencil } from "lucide-react"
import type { SoapOutputSection } from "../data/aiOutputDetailData"

type SoapOutputSectionCardProps = {
    section: SoapOutputSection
}

const SoapOutputSectionCard = ({ section }: SoapOutputSectionCardProps) => {
    const isList = Array.isArray(section.content)

    return (
        <article className="rounded-xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-5 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="font-heading text-2xl font-semibold text-text"> {section.letter} - </span>
                    <h2 className="font-heading text-2xl font-semibold text-text"> {section.title} </h2>
                </div>

                <div className="flex items-center gap-2 text-sm text-text-muted">
                    <span> AI Suggestion </span>
                    {typeof section.confidence === "number" && (
                        <span className="rounded-md bg-surface-muted px-2 py-1  text-xs font-medium text-text-soft"> Certainty: {section.confidence}% </span>
                    )}
                </div>
            </div>

            <div className="rounded-lg border border-border bg-surface-muted p-4">
                {isList ? (
                    <ul className="space-y-3 text-lg leading-8 text-text">
                        {(section.content as string[]).map((item) => (
                            <li key={item} className="flex gap-3">
                                <span className="mt-1 text-text-soft"> - </span>
                                <span> {item} </span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-lg leading-9 text-text">  {section.content as string} </p>
                )}
            </div>

            {section.editable && (
                <button type="button" className="mt-4 inline-flex items-center gap-2 text-base font-medium text-text-soft transition hover:text-text cursor-pointer">
                    <Pencil className="h-4 w-4" />
                    Edit
                </button>
            )}
        </article>
    )
}

export default SoapOutputSectionCard
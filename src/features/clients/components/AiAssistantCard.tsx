import { Mic, Sparkles, Clock3 } from 'lucide-react'

type AiAssistantCardProps = {
    aiCreatedAt?: string
    aiSuggestion?: {
        s: string
        o: string
        a: string
        p: string
    }
    onStartReport?: () => void
}

const AiAssistantCard =({ aiCreatedAt, aiSuggestion, onStartReport, }: AiAssistantCardProps) => {
    return (
        <section className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-text"> AI Assistant </h2>

            <div className="mt-4">
                <button type="button" onClick={onStartReport} className="flex w-full items-center justify-center gap-2 rounded-md bg-text px-4 py-3 text-sm font-semibold text-text-inverse transition hover:opacity-90 cursor-pointer">
                    <Mic className='h-4 w-4' strokeWidth={2} />
                    Start new AI report (voice input)
                </button>
            </div>

            <div className="mt-4 rounded-md border border-border bg-surface-muted p-4">
                <Sparkles className='h-4 w-4 text-text-soft' strokeWidth={1.8} />
                <p className="text-sm font-semibold text-text"> Latest AI Suggestion </p>
                <p className="mt-4 text-xs text-text-muted"> Created: {aiCreatedAt || 'Unknown'} </p>

                <div className="mt-4 space-y-3 rounded-sm border border-border bg-surface p-4 text-sm text-text">
                    <p>
                        <strong> S: </strong> {aiSuggestion?.s || 'No subjective output available'}
                    </p>
                    <p>
                        <strong> O: </strong> {aiSuggestion?.o || 'No objective output available'}
                    </p>
                    <p>
                        <strong> A: </strong> {aiSuggestion?.a || 'No analysis output available'}
                    </p>
                    <p>
                        <strong> P: </strong> {aiSuggestion?.p || 'No plan output available'}
                    </p>
                </div>

                <span className="mt-3 inline-flex items-center gap-1.5  rounded-full border border-accent-orange bg-accent-orange/15 px-2.5 py-1 text-xs font-semibold text-accent-orange">
                    <Clock3 className='h-3.5 w-3.5' strokeWidth={2} />
                    Awaiting Approval
                </span>
            </div>
        </section>
    )
}

export default AiAssistantCard
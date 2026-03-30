import { ChevronDown } from "lucide-react"

type InputSourceCardProps = {
    type: string
    duration: string
    text: string
}

const InputSourceCard = ({ type, duration, text }: InputSourceCardProps) => {
  return (
    <article className="rounded-xl border border-border bg-surface shadow-sm">
        <div className="flex items-center justify-between border-b border-border p-4">
            <h3 className="font-heading text-2xl font-semibold text-text"> Original Input </h3>
            <ChevronDown className="h-5 w-5 text-text-muted" />
        </div>

        <div className="space-y-4 p-4">
            <p className="text-base text-text-soft"> {type} - {duration} </p>

            <div className="rounded-lg border border-border bg-surface-muted p-4">
                <p className="text-base leading-8 text-text"> {text} </p>
            </div>
        </div>
    </article>
  )
}

export default InputSourceCard
type ConfidenceCardProps = {
    label?: string
}

const ConfidenceCard = ({ label = 'Hoog' }: ConfidenceCardProps) => {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h3 className="font-heading text-xl font-semibold"> Trust in AI </h3>

        <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-7 rounded-full bg-accent-green" />
                <span className="h-2.5 w-7 rounded-full bg-accent-green" />
                <span className="h-2.5 w-7 rounded-full bg-accent-green" />
                <span className="h-2.5 w-7 rounded-full bg-accent-strong border" />
            </div>

            <span className="text-base text-text-soft"> {label} </span>
        </div>
    </div>
  )
}

export default ConfidenceCard
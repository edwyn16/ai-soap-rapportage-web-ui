type CarePlanItem = {
    domain: string
    problem: string
    intervention: string
}

type CarePlanCardProps = {
    carePlan?: CarePlanItem[]
    onViewCarePlan?: () => void
}

const CarePlanCard = ({ carePlan = [], onViewCarePlan, }: CarePlanCardProps) => {
    return (
        <section className="rounded-lg border border-border bg-surface p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
                <h2 className="font-heading text-lg font-semibold text-text"> Zorgplan (Omaha) </h2>
                <button type="button" onClick={onViewCarePlan} className="rounded-md border border-border-strong bg-surface px-3 py-2 text-sm font-medium text-text transition hover:border-primary hover:text-primary cursor-pointer">
                    View Details
                </button>
            </div>

            <div className="mt-4 space-y-4">
                {carePlan.length === 0 ? (
                    <div className="rounded-md border border-dashed border-border bg-surface-muted p-4 text-sm text-text-muted">
                        No care plan available.
                    </div>
                ) : (
                    carePlan.map((item, index) => (
                        <div key={`${item.domain}-{${index}`} className="border-l-2 border-border-strong pl-4">
                            <p className="text-sm text-text">
                                <strong> Domain: </strong> {item.domain}
                            </p>
                            <p className="mt-1 text-sm text-text">
                                <strong> Problem: </strong> {item.problem}
                            </p>
                            <p className="mt-1 text-sm text-text">
                                <strong> Interventation: </strong> {item.intervention}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </section>
    )
}

export default CarePlanCard
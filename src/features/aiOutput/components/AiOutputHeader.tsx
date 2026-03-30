import { useNavigate, useParams } from "react-router-dom"
import type { OutputStatus } from "../data/aiOutputDetailData"
import { ArrowLeft } from "lucide-react"

type AiOutputHeaderProps = {
    clientName: string
    reportDate: string
    reportType: string
    status: OutputStatus
}

const statusLabelMap: Record<OutputStatus, string> = {
    pending: "AI Generated - not yet approved",
    approved: "Approved",
    rejected: "Rejected"
}

const statusClassMap: Record<OutputStatus, string> = {
    pending: "border border-[color:var(--color-warning)] bg-[rgba(var(--color-accent-orange-rgb),0.15)] text-[color:var(--color-warning)]",
    approved: "border border-[color:var(--color-success)] bg-[rgba(var(--color-accent-green-rgb),0.15)] text-[color:var(--color-success)]",
    rejected: "border border-[color:var(--color-danger)] bg-[rgba(220,38,38,0.1)] text-[color:var(--color-danger)]",
}

const AiOutputHeader = ({ clientName, reportDate, reportType, status, }: AiOutputHeaderProps) => {
    const navigate = useNavigate()
    const { clientId, reportId } = useParams()

  return (
    <header className="border-b border-border bg-surface px-5 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
                <button type="button" onClick={() => navigate(`/clients/˜${clientId}/reports/${reportId}/review`)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-text-soft transition hover:text-text cursor-pointer">
                        <ArrowLeft className="h-4 w-4" />
                        Back to report review
                </button>

                <div className="space-y-1">
                    <h1 className="font-heading text-3xl font-semibold text-text"> AI Output Detail </h1>
                    <p className="text-base text-text-soft"> {clientName} - {reportDate} - {reportType} </p>
                </div>
            </div>

            <div className={`inline-flex w-fit rounded-md px-4 py-3 text-sm font-medium ${statusClassMap[status]}`}>
                {statusLabelMap[status]}
            </div>
        </div>
    </header>
  )
}

export default AiOutputHeader
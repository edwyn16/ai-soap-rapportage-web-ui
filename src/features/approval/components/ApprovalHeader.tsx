import { ArrowLeft } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { approvalHeaderData } from "../data/approvalData"

const ApprovalHeader = () => {
  const navigate = useNavigate()
  const { clientId,reportId } = useParams()

  const handleBack = () => {
    if (!clientId || !reportId) return
    navigate(`/clients/${clientId}/reports/${reportId}/review`)
  }

  return (
    <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-5xl items-start justify-between gap-4 p-4 sm:px-6">
            <div className="flex items-start gap-3">
                <button type="button" onClick={handleBack} aria-label="Go Back" className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-text transition hover:bg-surface-muted cursor-pointer">
                    <ArrowLeft className="h-5 w-5" />
                </button>

                <div>
                    <h1 className="font-heading text-2xl font-semibold text-text"> Review Report </h1>
                    <p className="text-sm text-text-soft"> {approvalHeaderData.clientName} - {approvalHeaderData.reportDate} {approvalHeaderData.reportTime} </p>
                </div>
            </div>

            <span className="rounded-full border border-border bg-surface-muted px-3 py-1 text-sm font-medium text-text-soft"> {approvalHeaderData.status} </span>
        </div>
    </header>
  )
}

export default ApprovalHeader
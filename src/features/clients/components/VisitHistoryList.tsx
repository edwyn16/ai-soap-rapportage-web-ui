import { ArrowRight, FileText, Clock } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"

type ReportStatus = "Approved" | "Pending"

type VisitHistoryItem = {
  id: string
  date: string
  time: string
  title: string
  status: ReportStatus
}

type VisitHistoryListProps = {
  items?: VisitHistoryItem[]
}

const statusStyles: Record<ReportStatus, string> = {
  Approved: 'inline-flex items-center gap-1.5 bg-green-100 text-green-700 border border-green-200',
  Pending: 'inline-flex items-center gap-1.5 bg-orange-100 text-orange-700 border border-orange-200',
}

const VisitHistoryList = ({ items = []}: VisitHistoryListProps) => {
  console.log('VisitHistory items:', items)
  console.log('VisitHistory length:', items.length)

  const navigate = useNavigate()
  const { clientId } = useParams()

  return (
    <section className="rounded-lg border border-border p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="font-heading text-lg font-semibold text-text"> Recent Reports </h2>
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-md border border-dashed border-border p-4 text-sm bg-surface-muted text-text-muted">
            No report available
          </div>
        ) : (
          items.map((item) => (
            <article key={item.id} className="rounded-md border border-border bg-surface p-4">
              <div className="flex items-start justify-between gap-4">
                {/* Left Side */}
                <div className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-4 w-4 text-text-soft opacity-80" strokeWidth={1.8} />

                  <div>
                    <p className="text-sm font-medium text-text">
                      {item.date}
                      <span className="ml-1.5 font-normal text-text-muted">
                        {item.time}
                      </span>
                    </p>
                    <p className="mt-2 text-sm text-text"> {item.title} </p>
                    <button type="button"
                      onClick={() => {if (!clientId) return
                      navigate(`/clients/${clientId}/reports/${item.id}/review`)}} className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-primary-dark hover:underline cursor-pointer">
                        Open Details <ArrowRight className="h-4 w-4 opacity-70" />
                    </button>
                  </div>
                </div>

                {/* Status */}
                <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[item.status]}`}>
                  {item.status === 'Pending' && (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  {item.status}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}

export default VisitHistoryList
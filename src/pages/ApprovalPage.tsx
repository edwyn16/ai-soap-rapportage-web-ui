import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import ApprovalHeader from "../features/approval/components/ApprovalHeader"
import ApprovalSummaryCard from "../features/approval/components/ApprovalSummaryCard"
import SoapSectionCard from "../features/reports/components/SoapSectionCard"
import ApprovalFeedbackCard from "../features/approval/components/ApprovalFeedbackCard"
import { approvalHeaderData, approvalSoapSections, approvalSummaryData } from "../features/approval/data/approvalData"

const ApprovalPage = () => {
  const navigate = useNavigate()
  const { clientId } = useParams()

  const [feedback, setFeedback] = useState("")
  const [openSectionId, setOpenSectionId] = useState<string | null>(null)

  const handleToggle = (sectionId: string) => {
    setOpenSectionId((current) => (current === sectionId ? null : sectionId))
  }

  const handleRegenerate = () => {
    console.log("Regenerate with current feedback:", feedback)
  }

  const handleAdjustWithAi = () => {
    console.log("Adjust with AI:", feedback)
  }

  const handleSaveDraft = () => {
    console.log("Saved as draft")
  }

  const handleReject = () => {
    console.log("Rejected with feedback:", feedback)
  }

  const handleApprove = () => {
    if (!clientId) return
    console.log("Approved and saved")
    navigate(`/clients/${clientId}`)
  }

  return (
    <div className="min-h-screen bg-bg">
      <ApprovalHeader title={approvalHeaderData.title} clientName={approvalHeaderData.clientName} reportMeta={approvalHeaderData.reportDate + " " + approvalHeaderData.reportTime} status={approvalHeaderData.status} />

      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
        <ApprovalSummaryCard summary={approvalSummaryData.summary} reliabilityLabel={approvalSummaryData.reliabilityLabel} />

        <section>
          <h2 className="font-heading text-3xl font-semibold text-text"> SOAP Report </h2>

          <div className="mt-4 space-y-4">
            {approvalSoapSections.map((section) => (
              <SoapSectionCard key={section.id} section={{ letter: section.letter, title: section.title, content: section.content }}
                isOpen={openSectionId === section.id} onToggle={() => handleToggle(section.id)} onChange={() => {}} />
            ))}
          </div>
        </section>

        <ApprovalFeedbackCard feedback={feedback} onFeedbackChange={setFeedback} onRegenerate={handleRegenerate} onAdjustWithAi={handleAdjustWithAi} onSaveDraft={handleSaveDraft} onReject={handleReject} onApprove={handleApprove} />
      </main>
    </div>
  )
}

export default ApprovalPage
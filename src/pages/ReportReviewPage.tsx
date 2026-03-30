import { useParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import ReportHeader from "../features/reports/components/ReportHeader"
import ReportSectionsList from "../features/reports/components/ReportSectionsList"
import TranscriptCard from "../features/reports/components/TranscriptCard"
import ConfidenceCard from "../features/reports/components/ConfidenceCard"
import ReportQuickActions from "../features/reports/components/ReportQuickActions"
import ReportBottomActionBar from "../features/reports/components/ReportBottomActionBar"
import { initialSoapSections, reportClientInfo, transcriptText, type SoapSection, type SoapSectionKey, } from "../features/reports/data/reportReviewData"

const ReportReviewPage = () => {
  const { clientId } = useParams()
  const navigate = useNavigate()

  const [sections, setSections] = useState<SoapSection[]>(initialSoapSections)
  const [openSections, setOpenSections] = useState<Record<SoapSectionKey, boolean>>({
    subjective: true,
    objective: false,
    analysis: false,
    plan: false,
  })

  const handleBack = () => {
    navigate(`/clients/${clientId}`)
  }

  const handleToggleSection = (key: SoapSectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleUpdateSection = (key: SoapSectionKey, value: string) => {
    setSections((prev) =>
      prev.map((section) =>
        section.key === key ? { ...section, content: value } : section
      )
    )
  }

  const handleReject = () => {
    console.log('Afkeuren')
  }

  const handleSaveDraft = () => {
    console.log('Concept Opslaan')
  }

  const handleApprove = () => {
    console.log('Goedkeuren en opslaan')
  }

  const handleRegenerate = () => {
    console.log('Opnieuw genereren')
  }

  const handleAdjustWithAi = () => {
    console.log('Aanpassen met AI')
  }

  return (
    <main className="min-h-screen bg-bg text-text">
      <ReportHeader clientName={reportClientInfo.name} datetime={reportClientInfo.datetime} onBack={handleBack} />

      <section className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.85fr)_360px]">
          <ReportSectionsList sections={sections} openSections={openSections} onToggleSection={handleToggleSection} onUpdateSection={handleUpdateSection} />

          <aside className="space-y-6">
            <TranscriptCard transcript={transcriptText} duration="1:23 min" />
            <ConfidenceCard label="Hoog" />
            <ReportQuickActions onRegenerate={handleRegenerate} onAdjustWithAi={handleAdjustWithAi} onSaveDraft={handleSaveDraft} />
          </aside>
        </div>
      </section>

      <ReportBottomActionBar onReject={handleReject} onSaveDraft={handleSaveDraft} onApprove={handleApprove} />
    </main>
  )
}

export default ReportReviewPage
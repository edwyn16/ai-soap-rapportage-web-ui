import { useState } from "react"
import { aiOutputDetailData } from "../features/aiOutput/data/aiOutputDetailData"
import AiOutputHeader from "../features/aiOutput/components/AiOutputHeader"
import SoapOutputSectionCard from "../features/aiOutput/components/SoapOutputSectionCard"
import VersionHistoryCard from "../features/aiOutput/components/VersionHistoryCard"
import InputSourceCard from "../features/aiOutput/components/InputSourceCard"
import ReasoningCard from "../features/aiOutput/components/ReasoningCard"
import OutputActionsCard from "../features/aiOutput/components/OutputActionsCard"
import { useParams } from "react-router-dom"


const AiOutputDetailPage = () => {
    const [feedback, setFeedback] = useState("")
    const { sectionKey } = useParams()

    const selectedSection = aiOutputDetailData.sections.find(
      (section) => section.id === sectionKey
    )

  return (
    <div>
      <AiOutputHeader  clientName={aiOutputDetailData.clientName} reportDate={aiOutputDetailData.reportDate} reportType={aiOutputDetailData.reportType} status={aiOutputDetailData.status} />

      <main className="mx-auto max-w-7xl px-5 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_396px]">
          <section className="space-y-6">
            {selectedSection ? (
              <SoapOutputSectionCard section={selectedSection} />
            ) : null}

            <VersionHistoryCard items={aiOutputDetailData.history} />
          </section>

          <aside className="space-y-6">
            <InputSourceCard type={aiOutputDetailData.originalInput.type} duration={aiOutputDetailData.originalInput.duration} text={aiOutputDetailData.originalInput.text} />

            <ReasoningCard items={aiOutputDetailData.reasoning} />
            <OutputActionsCard feedback={feedback} onFeedbackChange={setFeedback} />
          </aside>
        </div>
      </main>
    </div>
  )
}

export default AiOutputDetailPage
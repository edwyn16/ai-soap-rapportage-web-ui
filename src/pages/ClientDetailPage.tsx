import { useParams } from "react-router-dom"
import { getMockClientDetailById } from "../features/clients/data/mockClientDetail"
import ClientHeader from "../features/clients/components/ClientHeader"
import ClientInfoCard from "../features/clients/components/ClientInfoCard"
import VisitHistoryList from "../features/clients/components/VisitHistoryList"
import AiAssistantCard from "../features/clients/components/AiAssistantCard"
import CarePlanCard from "../features/clients/components/CarePlanCard"
import WarningsNotesCard from "../features/clients/components/WarningsNotesCard"

const ClientDetailPage = () => {
  const { clientId } = useParams()
  const client = getMockClientDetailById(clientId ?? '')

  return (
    <main className="min-h-screen bg-bg px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <ClientHeader name={client.name} age={client.age} status={client.status} clientId={client.id} />
        <ClientInfoCard address={client.address} phone={client.phone} diagnosis={client.diagnosis} careLevel={client.careLevel} careGivers={client.careGivers} />

        <div className="grid gap-6 lg:grid-cols-2">
          <VisitHistoryList items={client.visitHistory} />

          {/* <QuickActions aiCreatedAt={client.aiCreatedAt} aiSuggestion={client.aiSuggestion} carePlan={client.carePlan} notices={client.notices} /> */}
          <AiAssistantCard aiCreatedAt={client.aiCreatedAt} aiSuggestion={client.aiSuggestion} />
          <CarePlanCard carePlan={client.carePlan} />
          <WarningsNotesCard notices={client.notices} />
        </div>
      </div>
    </main>
  )
}

export default ClientDetailPage
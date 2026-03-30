import { useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'
import type { Client } from '../data/mockClients'
import ClientStatusBadge from './ClientStatusBadge'

type ClientCardProps = {
    client: Client
}

const ClientCard = ({ client }: ClientCardProps) => {
    const navigate = useNavigate()

    const handleCardClick = () => {
        navigate(`/clients/${client.id}`)
    }

    const handleActionClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()

        if (client.status === 'completed') {
            navigate(`/clients/${client.id}/reports/${client.reportId}/review`)
            return
        }

        navigate(`/clients/${client.id}`)
    }

    return (
        <article className='border border-border-strong bg-surface px-4 py-4 shadow-sm sm:px-5 sm:py-5'
            role="button"
            tabIndex={0}
            onClick={handleCardClick}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    handleCardClick()
                }
            }}>
            <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
                <div className="space-y-2">
                    <h3 className="font-heading text-xl font-semibold text-text'"> {client.name} </h3>
                    <p className="font-body text-base text-text-soft"> {client.lastVisitLabel} </p>

                    <ClientStatusBadge status={client.status}/>
                </div>
                <div className="w-full md:w-auto">
                    <Button type="button" onClick={handleActionClick} className="w-full md:min-w-35.5 cursor-pointer">
                        {client.actionLabel}
                    </Button>
                </div>
            </div>
        </article>
    )
}

export default ClientCard
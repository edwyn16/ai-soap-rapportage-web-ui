import { UserRound, Activity, FilePlus, History, MessageCircle, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

type ClientHeaderProps = {
    name: string
    age: number
    status: 'Stabiel' | 'Aandacht' | 'Kritiek'
    clientId: string
    onNewReport?: () => void
    onHistory?: () => void
    onContact?: () => void
}

const statusClasses: Record<ClientHeaderProps['status'], string> = {
    Stabiel: 'bg-[rgba(var(--color-accent-green-rgb),0.15)] text-[var(--color-accent-green)] border border-[rgba(var(--color-accent-green-rgb),0.3)]',
    Aandacht: 'bg-[rgba(var(--color-accent-orange-rgb),0.15)] text-[var(--color-accent-orange)] border border-[rgba(var(--color-accent-orange-rgb),0.3)]',
    Kritiek: 'bg-red-50 text-red-600 border border-red-200',
}

const ClientHeader = ({ name, age, status, clientId, onNewReport, onHistory, onContact, }: ClientHeaderProps) => {
    const navigate = useNavigate()

  return (
    <header className="rounded-md border border-border bg-surface p-4 shadow-sm">
        <div className='mb-4'>
            <button type="button" onClick={() => navigate('/')} className="inline-flex items-center gap-2 text-sm text-text-soft hover:text-text transition cursor-pointer">
                <ArrowLeft />
                Back to dashboard
            </button>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between ">
            <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-surface-muted text-text-soft">
                    <UserRound className='h-6 w-6 text-text-soft' strokeWidth={1.8} />
                </div>

                <div>
                    <div className="flex flex-wrap items-center gap-2">
                        <h1 className="font-heading text-xl font-semibold text-text"> {name} </h1>
                        <span className="rounded-full border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-text-soft"> {age} </span>
                        <span className={`inline-flex gap-1.5 items-center rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}>
                            <Activity className="h-3.5 w-3.5" />
                            {status}
                        </span>
                    </div>

                    <p className='mt-1 text-sm text-text-muted'> Client ID: {clientId} </p>
                </div>
            </div>

            <div className='grid grid-cols-1 gap-2 sm:grid-cols-3 lg:w-auto'>
                <button type="button" onClick={onNewReport} className=' flex items-center justify-center gap-2 rounded-md border-2 border-border-strong bg-surface px-4 py-2 text-sm font-medium text-text transition hover:border-primary hover:text-primary cursor-pointer'>
                    <FilePlus className="h-4 w-4" />
                    New Report
                </button>
                <button type="button" onClick={onHistory} className=' flex items-center justify-center gap-2 rounded-md border-2 border-border-strong bg-surface px-4 py-2 text-sm font-medium text-text transition hover:border-primary hover:text-primary cursor-pointer'>
                    <History className='h-4 w-4' />
                    History
                </button>
                <button type="button" onClick={onContact} className=' flex items-center justify-center gap-2 rounded-md border-2 border-border-strong bg-surface px-4 py-2 text-sm font-medium text-text transition hover:border-primary hover:text-primary cursor-pointer'>
                    <MessageCircle className='h-4 w-4' />
                    Contact
                </button>
            </div>
        </div>
    </header>
  )
}

export default ClientHeader
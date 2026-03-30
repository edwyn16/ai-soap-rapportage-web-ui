import { ArrowLeft } from 'lucide-react'

type ReportHeaderProps = {
    clientName: string
    datetime: string
    onBack: () => void
}

const ReportHeader = ({ clientName, datetime, onBack }: ReportHeaderProps) => {
  return (
    <section className='border-b border-border bg-surface'>
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
            <button type="button" onClick={onBack} className="inline-flex w-fit items-center gap-2 text-sm font-medium text-text-soft transition hover:text-text cursor-pointer">
                <ArrowLeft className='h-4 w-4' />
                Back to client file
            </button>
            
            <div className='flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between'>
                <div>
                    <h1 className='font-heading text-3xl font-semibold tracking-light sm:text-4xl'> Report Review </h1>
                    <p className='mt-2 text-base text-text-soft'> Review and customize the AI-generated report </p>
                </div>

                <div className='w-full rounded-md border border-border bg-surface-muted px-4 py-3 text-sm text-text-soft lg:w-auto'>
                    <p className='font-semibold text-text'> Client: {clientName} </p>
                    <p> {datetime} </p>
                </div>
            </div>
        </div>
    </section>
  )
}

export default ReportHeader
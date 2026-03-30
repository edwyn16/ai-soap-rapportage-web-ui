import { Volume2 } from 'lucide-react'

type TranscriptCardProps = {
    transcript: string
    duration: string
}

const TranscriptCard = ({ transcript, duration }: TranscriptCardProps) => {
  return (
    <div className='rounded-2xl border border-border bg-surface p-6 shadow-sm'>
        <h3 className='font-heading text-xl font-semibold'> Input </h3>

        <div className='mt-5 rounded-xl border border-border bg-surface-muted p-4'>
            <div className='mb-4 flex items-start justify-between gap-4'>
                <p className="text-sm font-medium text-text-soft"> Audio Transcript </p>
                <Volume2 className="mt-0.5 h-4 w-4 text-text-soft" />
            </div>

            <p className='text-base leading-7 text-text-soft'> {transcript} </p>
            <p className="mt-4 text-sm text-text-muted"> Duration: {duration} </p>
        </div>
    </div>
  )
}

export default TranscriptCard
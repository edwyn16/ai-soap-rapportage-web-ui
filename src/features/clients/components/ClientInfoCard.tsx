import { MapPin, Phone, Activity, Users } from 'lucide-react'

type ClientInfoCardProps = {
  address: string
  phone: string
  diagnosis: string
  careLevel: string
  careGivers?: string[]
}

const InfoRow = ({ label, value, icon: Icon }: { label: string, value: string, icon: React.ElementType }) => {
  return (
    <div className='flex items-start gap-3'>
      <div className='mt-0.5 text-text-soft'>
        <Icon className="h-4 w-4" strokeWidth={1.8} />
      </div>

      <div className='flex flex-col gap-1'>
        <span className="text-xs font-medium uppercase tracking-wide text-text-muted">
          {label}
        </span>
        <span className="text-sm text-text"> {value} </span>
      </div>
    </div>
  )
}

const ClientInfoCard = ({ address, phone, diagnosis, careLevel, careGivers, }: ClientInfoCardProps) => {
  return (
    <section className='rounded-lg border border-border bg-surface p-5 shadow-(--shadow-sm)'>
      <div className='mb-4 flex items-center justify-between'>
        <h2 className="font-heading text-lg font-semibold text-text"> Client Overview </h2>
      </div>

      <div className="h-px w-full bg-border"/>

      <div className='mt-4 grid gap-5 md:grid-cols-2'>
        <InfoRow label="Address" value={address} icon={MapPin} />
        <InfoRow label="Care Level" value={careLevel} icon={Activity} />
        <InfoRow label="Phone" value={phone} icon={Phone} />
        <InfoRow label="Assigned Caregiver" value={careGivers?.join(', ') || 'Not assigned'} icon={Users} />
        <InfoRow label="Diagnosis" value={diagnosis} icon={Activity} /> 
      </div>
    </section>
  )
}

export default ClientInfoCard
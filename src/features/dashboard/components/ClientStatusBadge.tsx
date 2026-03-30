import type { ClientStatus } from "../data/mockClients";
import { AlertCircle, CheckCircle, Clock } from "lucide-react";

type ClientStatusBadgeProps = {
    status: ClientStatus
}

const statusMap: Record<ClientStatus, string> = {
    completed: 'Completed',
    in_progress: 'In Progress',
    pending: 'Pending',
}

const ClientStatusBadge = ({ status }: ClientStatusBadgeProps) => {
    const statusStyles: Record<ClientStatus, string> = {
        completed: 'bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/30',
        in_progress: 'bg-[var(--color-info)]/10 text-[var(--color-info)] border-[var(--color-info)]/30',
        pending: 'bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/30',
    }

    const statusIcons: Record<ClientStatus, JSX.Element> = {
        completed: <CheckCircle size={14} />,
        in_progress: <Clock size={14} />,
        pending: <AlertCircle size={14} />,
    }

    return (
        <span className={["inline-flex w-fit items-center px-3 py-1 text-sm font-medium rounded-full border gap-1.5", statusStyles[status]].join(' ')}>
            {statusIcons[status]}
            {statusMap[status]}
        </span>
    )
}

export default ClientStatusBadge
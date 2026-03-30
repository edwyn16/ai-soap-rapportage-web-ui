export type ClientStatus = 'completed' | 'in_progress' | 'pending'

export type Client = {
    id: string
    name: string
    lastVisitLabel: string
    status: ClientStatus
    actionLabel: 'View Report' | 'Open File'
    reportId: string
}

export const mockClients: Client[] = [
    {
        id: '1',
        name: 'Margaret Thompson',
        lastVisitLabel: 'Last visit: Today, 09:30 AM',
        status: 'completed',
        actionLabel: 'View Report',
        reportId: 'report-1',
    },
    {
        id: '2',
        name: 'Robert Anderson',
        lastVisitLabel: 'Last visit: Today, 11:00 AM',
        status: 'in_progress',
        actionLabel: 'Open File',
        reportId: 'report-2',
    },
    {
        id: '3',
        name: 'Sarah Mitchell',
        lastVisitLabel: 'Last visit: Today, 14:00 PM',
        status: 'pending',
        actionLabel: 'Open File',
        reportId: 'report-3',
    },
    {
        id: '4',
        name: 'James Wilson',
        lastVisitLabel: 'Last visit: Yesterday, 15:45 PM',
        status: 'completed',
        actionLabel: 'View Report',
        reportId: 'report-4',
    },
    {
        id: '5',
        name: 'Patricia T. Charley',
        lastVisitLabel: 'Last visit: Yesterday, 10:30 AM',
        status: 'completed',
        actionLabel: 'View Report',
        reportId: 'report-5',
    },
]
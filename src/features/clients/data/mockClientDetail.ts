export type ClientStatus = 'Stabiel' | 'Aandacht' | 'Kritiek'
export type ReportStatus = 'Approved' | 'Pending'
export type NoticeType = 'danger' | 'warning' | 'info'

export type ClientVisitHistoryItem = {
    id: string
    date: string
    time: string
    title: string
    status: ReportStatus
}

export type ClientCarePlanItem = {
    domain: string
    problem: string
    intervention: string
}

export type ClientNoticeItem = {
    id: string
    type: NoticeType
    title: string
    description: string
    meta?: string
}

export type ClientAiSuggestion = {
    s: string
    o: string
    a: string
    p: string
}

export type ClientDetail = {
    id: string
    name: string
    age: number
    status: ClientStatus
    address: string
    phone: string
    diagnosis: string
    careLevel: string
    careGivers: string[]
    aiCreatedAt: string
    aiSuggestion: ClientAiSuggestion
    visitHistory: ClientVisitHistoryItem[]
    carePlan: ClientCarePlanItem[]
    notices: ClientNoticeItem[]
}

export const mockClientDetails: ClientDetail[] = [
    {
        id: 'CLT-2024-0847',
        name: 'Maria van den Berg',
        age: 78,
        status: 'Stabiel',
        address: 'Hoofdstraat 45, 1234 AB Amsterdam',
        phone: '06-12345678',
        diagnosis: 'Diabetes Type 2, mobiliteitsbeperking',
        careLevel: 'Niveau 3 - Intensief',
        careGivers: ['Petra Jansen (Hoofdzorg)', 'Jan de Vries (Backup)'],
        aiCreatedAt: '20 mrt 2026, 14:45',
        aiSuggestion: {
            s: 'Cliënt rapporteert lichte pijn bij linkervoet.',
            o: 'Wond ter grootte van 2 cm geobserveerd, lichte roodheid en gevoeligheid aanwezig.',
            a: 'Mogelijk begin van infectie, extra monitoring en evaluatie vereist.',
            p: 'Wond blijven observeren, arts contacteren bij toename roodheid of pijn, rapport ter beoordeling aanbieden',
        },
        visitHistory: [
            {
                id: 'vh-1',
                date: '20 mrt 2026',
                time: '14:30',
                title: 'Wondverzorging uitgevoerd, bloedsuiker gemeten',
                status: 'Approved',
            },
            {
                id: 'vh-2',
                date: '18 mrt 2026',
                time: '09:15',
                title: 'Medicatie toegediend, controle vitale functies',
                status: 'Approved',
            },
            {
                id: 'vh-3',
                date: '15 mrt 2026',
                time: '16:00',
                title: 'Mobiliteitsoefeningen gedaan, valpreventie check',
                status: 'Pending',
            },
        ],
        carePlan: [
            {
                domain: 'Fysiologisch',
                problem: 'Huid (wondverzorging)',
                intervention: 'Surveillance, behandeling en procedures',
            },
            {
                domain: 'Gedragsmatig',
                problem: 'Voeding (diabetes management)',
                intervention: 'Begeleiding en educatie',
            },
            {
                domain: 'Fysiologisch',
                problem: 'Mobiliteit (valpreventie)',
                intervention: 'Surveillance, oefeningen en aanpassing omgeving',
            },
        ],
        notices: [
            {
                id: 'n-1',
                type: 'danger',
                title: 'Medicatie Waarschuwing',
                description: 'Insuline moet elke ochtend om 08:00 toegediend worden. Niet op lege maag.',
            },
            {
                id: 'n-2',
                type: 'warning',
                title: 'Valrisico',
                description: 'Cliënt heeft verhoogd valrisico. Let op losse tapijten en gebruik loophulpmiddel.',
            },
            {
                id: 'n-3',
                type: 'info',
                title: 'Interne Notitie',
                description: 'Dochter komt elke vrijdag langs voor ondersteuning. Familie is goed bereikbaar.',
                meta: 'Petra, 15 mrt 2026',
            },
            {
                id: 'n-4',
                type: 'info',
                title: 'Interne Notitie',
                description: 'Voorkeur voor bezoek in ochtenduren. Cliënt is alert en coöperatief.',
                meta: 'Jan, 10 mrt 2026',
            },
        ],
    },
    {
        id: 'CLT-2024-0851',
        name: 'Johannes Smit',
        age: 83,
        status: 'Aandacht',
        address: 'Lindelaan 12, 3011 AB Rotterdam',
        phone: '06-87654321',
        diagnosis: 'COPD, verminderde mobiliteit',
        careLevel: 'Niveau 2 - Dagelijkse ondersteuning',
        careGivers: ['Samira El Idrissi', 'Noah Peters'],
        aiCreatedAt: '22 mrt 2026, 10:20',
        aiSuggestion: {
            s: 'Cliënt meldt kortademigheid bij inspanning.',
            o: 'Ademhaling versneld, saturatie licht gedaald tijdens inspanning.',
            a: 'Extra observatie nodig, mogelijk overleg met huisarts bij verslechtering.',
            p: 'Belasting beperken, saturatie opvolgen en huisarts contacteren indien klachten toenemen.',
        },
        visitHistory: [
            {
                id: 'vh-4',
                date: '22 mrt 2026',
                time: '10:00',
                title: 'Ademhaling gecontroleerd, medicatie herinnerd',
                status: 'Pending',
            },
            {
                id: 'vh-5',
                date: '21 mrt 2026',
                time: '08:30',
                title: 'Ochtendzorg en mobiliteitscontrole',
                status: 'Approved',
            },
        ],
        carePlan: [
            {
                domain: 'Fysiologisch',
                problem: 'Ademhaling',
                intervention: 'Monitoring en voorlichting',
            },
            {
                domain: 'Fysiologisch',
                problem: 'Mobiliteit',
                intervention: 'Begeleiding en valpreventie',
            },
        ],
        notices: [
            {
                id: 'n-5',
                type: 'warning',
                title: 'Benauwdheidsrisico',
                description: 'Observeer bij traplopen of langere wandelmomenten.',
            },
            {
                id: 'n-6',
                type: 'info',
                title: 'Interne Notitie',
                description: 'Cliënt reageert goed op rustige uitleg en vaste routine.',
                meta: 'Samira, 21 mrt 2026',
            },
        ],
    },
]

export const getMockClientDetailById = (id: string) => {
    return mockClientDetails.find((client) => client.id === id) ?? mockClientDetails[0]
}
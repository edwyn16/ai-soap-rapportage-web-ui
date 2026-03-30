export type SoapSectionKey = 'subjective' | 'objective' | 'analysis' | 'plan'

export type SoapSection = {
    key: SoapSectionKey
    letter: 'S' | 'O' | 'A' | 'P'
    title: string
    content: string
    suggestion?: string
}

export type ReportClientInfo = {
    name: string
    datetime: string
}

export const reportClientInfo: ReportClientInfo = {
    name: 'Jansen, M',
    datetime: '24-03-2026 | 14:35',
}

export const initialSoapSections: SoapSection[] = [
    {
        key: 'subjective',
        letter: 'S',
        title: 'Subjectief',
        content: 'Cliënt geeft aan last te hebben van pijn in de rechterknie. Slaapt slecht de laatste nachten. Voelt zich verder redelijk goed.',
        suggestion: 'AI-suggestie: mogelijk aanvullen met specifieke tijdstippen.',
    },
    {
        key: 'objective',
        letter: 'O',
        title: 'Objectief',
        content: 'Bloeddruk gemeten: 135/85 mmHg. Mobiliteit licht beperkt bij lopen. Geen zichtbare zwelling waargenomen.',
    },
    {
        key: 'analysis',
        letter: 'A',
        title: 'Analyse',
        content: 'Klachten passen bij aanhoudende kniebelasting. Slaapverstoring lijkt samen te hangen met pijnbeleving in de nacht.',
    },
    {
        key: 'plan',
        letter: 'P',
        title: 'Plan',
        content: 'Pijnklachten blijven monitoren. Advies om knie te ontzien waar mogelijk. Bij aanhoudende of toenemende klachten huisarts consulteren.',
    },
]

export const transcriptText = '"Mevrouw Jansen heeft last van haar knie. Ze slaapt slecht. Bloeddruk gemeten, was 135 over 85..."'
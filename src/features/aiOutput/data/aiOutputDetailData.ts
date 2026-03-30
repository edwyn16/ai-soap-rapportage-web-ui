export type OutputStatus = "pending" | "approved" | "rejected"

export type SoapOutputSection = {
    id: string
    letter: "S" | "O" | "A" | "P"
    title: string
    content: string | string[]
    editable?: boolean
    confidence?: number
}

export type VersionHistoryItem = {
    id: string
    title: string
    description: string
    timestamp: string
    muted?: boolean
}

export type AiOutputDetail = {
    clientId: string
    reportId: string
    clientName: string
    reportDate: string
    reportType: string
    status: OutputStatus
    sections: SoapOutputSection[]
    originalInput: {
        type: string
        duration: string
        text: string
    }
    reasoning: string[]
    history: VersionHistoryItem[]
}

export const aiOutputDetailData: AiOutputDetail = {
    clientId: "client-1",
    reportId: "report-1",
    clientName: "Mevr. de Jong",
    reportDate: "24 maart 2026",
    reportType: "SOAP rapportage",
    status: "pending",
    sections: [
        {
            id: "subjective",
            letter: "S",
            title: "Subjectief",
            editable: true,
            content: "Cliënt geeft aan zich vandaag vermoeider te voelen dan gebruikelijk. Ze meldt hoofdpijn aan de rechterkant en lichte duizeligheid bij opstaan. Slaap was onrustig afgelopen nacht. Eetlust is verminderd.",
        },
        {
            id: "objective",
            letter: "O",
            title: "Objectief",
            editable: true,
            content: [
                "Bloeddruk: 145/90 mmHg (licht verhoogd t.o.v. vorige meting)",
                "Hartslag: 78 bpm (regulair)",
                "Temperatuur: 36.8°C",
                "Cliënt oogt bleek, vermoeide gelaatsuitdrukking",
                "Medicatie: volgens schema ingenomen",
            ],
        },
        {
            id: "analysis",
            letter: "A",
            title: "Analyse",
            confidence: 78,
            content: "Mogelijk verband tussen verhoogde bloeddruk en gerapporteerde hoofdpijn. Verminderde eetlust en slaapproblemen kunnen bijdragen aan algemene vermoeidheid. Gezien de anamnese van cliënt (hypertensie, 73 jaar) is monitoring aangewezen. Geen acute zorgsituatie, maar wel aandachtspunt voor follow-up.",
        },
        {
            id: "plan",
            letter: "P",
            title: "Plan",
            content: [
                "Bloeddruk extra monitoren: 2x daags meten komende 3 dagen",
                "Huisarts informeren indien bloeddruk boven 150/95 blijft",
                "Voldoende vochtinname stimuleren (minimaal 1,5L per dag)",
                "Kleine, regelmatige maaltijden aanbieden i.v.m. verminderde eetlust",
                "Controle-afspraak plannen over 2 dagen",
            ],
        },
    ],
    originalInput: {
        type: "Audio transcriptie",
        duration: "2:34 min",
        text: `"Mevrouw de Jong zegt dat ze zich moe voelt vandaag, ze heeft hoofdpijn rechts en voelt zich een beetje duizelig als ze opstaat. Ze heeft slecht geslapen vannacht..."`,
    },
    reasoning: [
        "De AI heeft verbanden gelegd tussen de subjectieve klachten en objectieve metingen.",
        "Op basis van het cliëntprofiel (hypertensie, leeftijd) zijn preventieve maatregelen voorgesteld.",
    ],
    history: [
        {
            id: "current",
            title: "Huidige versie (AI gegenereerd)",
            description: "Automatisch gegenereerd op basis van audio-opname",
            timestamp: "24 maart 2026, 14:23",
        },
        {
            id: "audio",
            title: "Audio-opname opgeslagen",
            description: "Duur: 2:34 min",
            timestamp: "24 maart 2026, 14:20",
            muted: true,
        },
        {
            id: "older",
            title: "[Eerdere wijzigingen worden hier getoond]",
            description: "",
            timestamp: "",
            muted: true,
        },
    ],
}
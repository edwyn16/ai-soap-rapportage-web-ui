export type ApprovalHeaderData = {
    title: string
    clientName: string
    reportDate: string
    reportTime: string
    status: string
}

export type ApprovalSoapItem = {
    id: string
    letter: "S" | "O" | "A" | "P"
    title: string
    content: string
}

export type ApprovalSummaryData = {
    summary: string,
    reliabilityLabel: string,
}

export const approvalHeaderData: ApprovalHeaderData = {
    title: "Review Report",
    clientName: "Mevrouw Jansen",
    reportDate: "24 mrt",
    reportTime: "14:32",
    status: "Concept",
}

export const approvalSummaryData: ApprovalSummaryData = {
    summary: "Patiënt rapporteert verhoogde vermoeidheid, duizeligheid en toegenomen kniepijn. Bloeddruk is licht verhoogd en de linkerknie toont zwelling. Advies is om de bloeddruk op te volgen, pijnstilling te evalueren en een vervolgbezoek te plannen.",
    reliabilityLabel: "High",
}

export const approvalSoapSections: ApprovalSoapItem[] = [
    {
        id: "subjective",
        letter: "S",
        title: "Subjectief",
        content: "Patiënt rapporteert verhoogde vermoeidheid, duizeligheid en toegenomen kniepijn sinds gisteren.",
    },
    {
        id: "objective",
        letter: "O",
        title: "Objectief",
        content: "Bloeddruk gemeten op 145/90. Linkerknie is licht gezwollen. Mobiliteit verminderd bij opstaan.",
    },
    {
        id: "analysis",
        letter: "A",
        title: "Analyse",
        content: "Klinisch beeld past bij tijdelijke verergering van bestaande klachten met verhoogde belasting van de knie.",
    },
    {
        id: "plan",
        letter: "P",
        title: "Plan",
        content: "Bloeddruk monitoren, pijnstilling evalueren en follow-up bezoek over 3 dagen inplannen.",
    },
]
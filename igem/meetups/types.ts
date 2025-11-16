export interface Meetup {
    year: number,
    month: number,
    startDay: number,
    durationDays: number,
    name: string,
    type: MeetUpType,
    region: Region,
    targetAudiences: TargetAudience[] | TargetAudience,
    website : string,
    organizer: Organizer,
    location: MeetUpLocation | string,
    isOniGemWebsite: boolean,
    description: string,
    eventDetails: EventDetails,
    planningGuide?: string,
    furtherLinks: FurtherLink[],
    attendanceDetails: Attendance,
    isYearly: boolean
}

interface Attendance {
    registryType: registryType,
    places?: string | number
    hasEntryFee: boolean | "unknown",
    entryFee?: Entryfee,
    teams?: string[],
    virtualPossible: boolean
}

interface Entryfee {
    cost: number,
    currency: Currency,
    isOptional?: boolean
}

interface MeetUpLocation {
    venue: string,
    city: string,
    country: string,
    address?: string
}

interface FurtherLink {
    link: string,
    name: string,
    type: LinkType
}

interface Organizer {
    name: string,
    type: OrganizerType,
    email: string
    website?: string,
    instagram?: string,
    linkedIn?: string
}

interface EventDetails {
    starttime?: string,
    partners: Partner[] | "none",
    workshops: Workshop[] | "none",
    talks: Talk[] | "none",
    hasPosterSession: boolean,
    hasTeamPresentation: boolean,
    networkingEvent: boolean,
    food: string,
    judging: string
}

interface Talk {
    name: string,
    speaker: string,
    type: TalkType,
    speakerAffiliation?: string,
    time?: string,
    day?: number
}

interface Partner {
    name: string,
    type: PartnerType
}

interface Workshop {
    name: string,
    field: string
}

type Currency = "Pound" | "Euro";
type registryType = "Google Form" | "MikeCRM Form" | "Event Website";
type PartnerType = "";
type LinkType = "social media" | "wiki" | "community article" | "other";
type TargetAudience = "specific iGEM teams" | "university members" | "all iGEM teams" | "country iGEM teams" | "researchers" |"high school";
type Region = "europe" | "asia" | "africa" | "latin america" | "north america";
type OrganizerType = "iGEM team";
type MeetUpType = "conference" | "symposium" | "virtual";
type TalkType = "ductions" | "team presentation" | "guest talk" | "panel"
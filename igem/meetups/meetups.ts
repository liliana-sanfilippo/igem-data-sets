import {Meetup} from "./types";
//
const meetups: Meetup[] = [
    {
        isOniGemWebsite: false,
        year: 2025,
        month: 8,
        startDay: 9,
        name: "Belgian MeetUp",
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/kuleuven/public-engagement",
                name: "iGEM KULeuven wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/uclouvain/collaborations",
                type: "wiki",
                name: "iGEM UCLouvin wiki entry"
            }
        ]
    },
    {
        isOniGemWebsite: false,
        name: "Prague Iternational meet-up",
        month: 9,
        startDay: null,
        year: 2025,
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/uclouvain/collaborations",
                type: "wiki",
                name: "iGEM UCLouvin wiki entry"
            }
        ]
    },
    {
        isOniGemWebsite: false,
        year: 2025,
        month: 10,
        startDay: 7,
        region: "europe",
        durationDays: 1,
        name: "Mini Jamboree",
        website: "https://igemtueindhoven.nl/events/mini-jamboree/"
    },
    {
        isOniGemWebsite: false,
        year: 2025,
        month: 8,
        startDay: 7,
        name: "iGEM Japan Meetup 2025 3rd",
        website: "https://igemjapanmeetup2025-3rd.peatix.com/"
    },
    {
        isOniGemWebsite: false,
        year: 2025,
        month: null,
        startDay: null,
        name: "Düsseldorf Meetup",
        furtherLinks: [
            {
                name: "iGEM Düsseldorf wiki entry", type: "wiki",
                link: "https://2025.igem.wiki/duesseldorf/meetups/"
            },
            {
                link: "https://2025.igem.wiki/aachen/public-engagement#dsseldorf-meetup0",
                name: "iGEM Aachen wiki entry",
                type: "wiki"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        region: "asia",
        startDay: 23,
        name: "NYUAD iGEM 2025 Physician Conference on CDGs and Rare Genetic Disease"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        region: "europe",
        startDay: 23,
        name: "Mini Jamboree UK",
        durationDays: 1,
        website: "https://luma.com/f5wetcx6",
        attendanceDetails: {
            registryType: "Event Website",
            hasEntryFee: false,
            virtualPossible: null
        },
        location: {
            venue: "South Kensington Campus Imperial College London",
            address: "Exhibition Road, SW7 2AZ",
            city: "London",
            country: "UK"
        },
        organizer: {
            name: "Imperial London",
            type: "iGEM team",
            email: "jac124@imperial.ac.uk",
            instagram: "https://instagram.com/Imperial.iGEM"
        },
        eventDetails: {
            food: "Lunch provided?",
            hasTeamPresentation: true,
            workshops: "none",
            starttime: "08:45",
            hasPosterSession: false,
            talks: [
                {
                    name: "Opening Remarks",
                    type: "ductions",
                    speaker: null,
                    time: "09:15"
                },
                {
                    name: "Photosynthetic Biomanufacturing - Guest Lecture 1",
                    type: "guest talk",
                    speaker: "Dr. David Kim",
                    time: "09:30",
                    speakerAffiliation: "CyanoCapture"
                },
                {
                    name: "From iGEM to StartUps - Guest Lecture 2",
                    type: "guest talk",
                    speaker: "Shan Jiang",
                    time: "10:15",
                    speakerAffiliation: "Ailurus"
                },
                {
                    name: "Fireside Chat - Guest Lecture 3",
                    type: "guest talk",
                    speaker: "Dr. Kärt Tomberg",
                    time: "11:15",
                    speakerAffiliation: "ExpressionEdits"
                },
                {
                    name: "Cultivating Animal Fat for future Food - Guest Lecture 4",
                    type: "guest talk",
                    speaker: "Dr. Martin Carballo Pacheco",
                    speakerAffiliation: "Hoxton Farms",
                    time: "13:00"
                },
                {
                    name: "Future of Biotech Panel",
                    type: "panel",
                    speaker: null,
                    time: "14:00"
                }
            ]
        },
        description: "This End-of-August, Imperial is hosting a UK iGEM Meetup! Calling all iGEM teams, if you're around and would like to present your iGEM project please join in! If you want to just socialise, sign up! But, we will also be doing a one-day showcase of cutting-edge synthetic biology innovation going on across the UK, we're bringing academics, industry guests and founders together, for a day of pitches, panels, and networking."
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        startDay: 16,
        name: "iGEM Nexus: Build the Change - Entrepreneurship for sustainable solutions",
        type: "virtual",
        description: "The iGEM Unicamp team, based in Brazil, invites you to participate in an academic dialogue dedicated to exploring the role of entrepreneurship in driving sustainable solutions for current global challenges. This event aims to foster interdisciplinary exchange, critical thinking, and collaborative discussions on how innovation and entrepreneurial thinking can contribute to a more sustainable, inclusive, and resilient future."
        attendanceDetails: {
            registryType: "Google Form",
            virtualPossible: true
        },
        eventDetails: {
            starttime: "14:00"
        },
        location: "Google Meet",
        organizer: {
            name: "Unicamp Brazil",
            type: "iGEM team",
            email: "rdsb2006@gmail.com"
        }
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        startDay: 30,
        durationDays: 1,
        region: "north america",
        type: "virtual",
        name: "North America Mini Jamboree",
        furtherLinks: [
            {
                name: "iGEM at the 2025 North America Mini Jamboree",
                link: "https://community.igem.org/events/igem-at-north-america-mini-jamboree-2025",
                type: "community article"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 9,
        startDay: 13,
        type: "virtual",
        targetAudiences: ["high school"],
        name: "International BioXChange Conference",
        description: "The Oxford iGEM Team is organising the 1st International BioXchange Conference — a virtual, MUN-style event for high school students around the world! 🧬 CALLING ALL HIGH SCHOOL STUDENTS! 🌍 Do you want to simulate a real-world international conference and tackle one of the biggest challenges facing global health today? Theme: Antimicrobial Resistance as a Global Health Threat 💻 Open to high school students worldwide. You’ll join other students to represent sectors like the WHO, UNEP, UNESCO, biotech industry, and more — working together to solve the AMR crisis through debate, collaboration, and innovation. 🧠🌱💉 No experience needed! We’ll give you all the prep you need to participate. Perfect for anyone interested in science, global affairs, or leadership 💬🌐"
        ,
        organizer: {
            name: "Oxford",
            type: "iGEM team",
            email: "oxfordigem25@gmail.com"
        },
        attendanceDetails: {
            virtualPossible: true,
            registryType: "Google Form"
        }
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 7,
        startDay: 26,
        name: "iGEM Hangzhou Meetup",
        furtherLinks: [
            {
                link: "https://community.igem.org/events/igem-at-hangzhou-meetup-2025",
                name: "iGEM at the 2025 iGEM Hangzhou Meetup",
                type: "community article"
            }
        ],
        location: {
            city: "Hangzhou",
            country: "china"
        }
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        startDay: 16,
        name: "Meet up México 2025"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        startDay: 9,
        name: "iGEM Global 'Pub' Quiz Game"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 7,
        startDay: 15,
        name: "Synthetic Future West iGEM Conference"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 7,
        startDay: 20,
        durationDays: 1,
        region: "north america",
        name: "JulyGEM",
        furtherLinks: [
            {
                link: "https://community.igem.org/events/igem-at-julygem-2025",
                type: "community article",
                name: "iGEM at JulyGEM 2025"
            }
        ]
    },
    {
        isOniGemWebsite: false,
        year: 2025,
        month: 7,
        startDay: 11,
        name: "Dutch iGEM Meet 2025",
        website: "https://livingtechnologies.ewuu.nl/agenda/dutch-igem-meet-2025/",
        location: {
            venue: " Atlas, Victor J. Koningsberger Building",
            address: "Budapestlaan 4a-b, 3584", city: "Utrecht",
            country: "netherlands"
        },
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/kuleuven/public-engagement",
                name: "iGEM KULeuven wiki entry",
                type: "wiki"
            },
            {
                link: "https://livingtechnologies.ewuu.nl/2025/06/dutch-igem-meet-2025/",
                name: "Centre for Living Technologies News",
                type: "other"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        startDay: 30,
        name: "OnTheVerge 2025"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 7,
        startDay: 13,
        durationDays: 3,
        region: "asia",
        name: "The 3rd iGEM Greater Bay Area Industry-Academia-Research Forum",
        furtherLinks: [
            {
                name: "iGEM at the 3rd Greater Bay Area Industry-Academia-Research Forum",
                link: "https://community.igem.org/events/igem-at-the-third-greater-bay-area-industry-academia-research-forum",
                type: "community article"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 7,
        durationDays: 3,
        region: "asia",
        isYearly: true,
        startDay: 25,
        name: "All India iGEM Meet (AIIM) 2025",
        furtherLinks: [
            {
                name: "iGEM mitwpu-bharat wiki entry",
                link: "https://community.igem.org/events/igem-at-all-india-igem-meet-2025",
                type: "community article"
            },
            {
                name: "iGEM at All India iGEM Meet 2025",
                link: "https://2025.igem.wiki/mitwpu-bharat/education",
                type: "wiki"
            },
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        region: "europe",
        startDay: 15,
        name: "Nordic iGEM Conference"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 6,
        startDay: 22,
        name: "Genes & Beliefs"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        region: "asia",
        startDay: 24,
        name: "2025 Taiwan iGEM Seminar"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        region: "north america",
        startDay: 9,
        name: "2025 Great Canadian Meetup",
        furtherLinks: [
            {
                link: "https://allevents.in/ottawa/the-2025-great-canadian-igem-meet-up/100001297424173629",
                name: "Event page",
                type: "other"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        region: "asia",
        startDay: 6,
        durationDays: 3,
        name: "12th Conference of China iGEMer Community",
        isYearly: true,
        location: {
            venue: "Zhongguancun Innovation Center",
            city: "Beijing",
            country: "china"
        },
        furtherLinks: [
            {
                link: "https://community.igem.org/events/igem-at-the-2025-conference-of-china-igemer-community",
                type: "community article",
                name: "iGEM at the 2025 Conference of China iGEMer Community"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 9,
        region: "asia",
        startDay: 8,
        type: "virtual",
        name: "NYUAD iGEM 2025 Conference on CDGs & Rare Diseases",
        organizer: {
            name: "NYUAD",
            email: "ns6240@nyu.edu",
            type: "iGEM team"
        },
        description: "This s an online event bringing together leading physicians and experts to discuss the latest" +
            " research, clinical insights, and collaborative advancements in CDGs. Attendees will hear spotlight talks from international specialists, participate in a panel on the future of CDG research, and engage in a dedicated Q&A session. The conference is scheduled for September 8, 2025 at 3:00PM GMT, hosted by NYU Abu Dhabi iGEM Team.",
        attendanceDetails: {
            virtualPossible: true,

        },
        targetAudiences: ["researchers"]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        startDay: 28,
        name: "Tel Aviv University iGEM Meetup",
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/hamburg/outreach#igemTau",
                name: "iGEM Hamburg wiki entry",
                type: "wiki"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 7,
        startDay: 6,
        name: "Virtual Scientific Poster Gallery",
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/jlu-cp/collaboration",
                name: "iGEM JLU CP wiki entry",
                type: "wiki"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 5,
        startDay: 31,
        name: "Modeling, Manipulating, Machine-learning"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 5,
        startDay: 10,
        name: "Inheritance, Innovation, Infinity"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 5,
        startDay: 31,
        name: "iGEM Nexus"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        region: "asia",
        month: 5,
        startDay: 17,
        name: "Six-School Exchange Meeting"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 5,
        region: "asia",
        startDay: 31,
        name: "Exchange Meeting of the Four Provinces in the Mountains and Rivers Region"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 5,
        region: "asia",
        startDay: 17,
        durationDays: 1,
        isYearly: true,
        name: "9th Southern China Regional Meeting",
        furtherLinks: [
            {
                name: "iGEM at the Southern China Regional Meeting",
                link: "https://community.igem.org/events/igem-at-the-southern-china-regional-meeting-2025",
                type: "community article"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 8,
        region: "asia",
        startDay: 23,
        name: "Northeast China iGEM Mini-Jamboree",
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/jlu-cp/collaboration",
                name: "iGEM JLU CP wiki entry",
                type: "wiki"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 9,
        region: "asia",
        startDay: 6,
        name: "Asia HS iGEM Team Meetup"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        region: "asia",
        month: 6,
        startDay: 28,
        name: "iGEM Exchange Meeting in Jiangsu, Zhejiang and Shanghai Regions"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 5,
        region: "europe",
        startDay: 23,
        name: "BFH European Meet-Up 2025",
        website: "https://bfh-euromeet.de/",
        furtherLinks: [
            {
                name: "iGEM Düsseldorf wiki entry", type: "wiki",
                link: "https://2025.igem.wiki/duesseldorf/meetups/"
            },
            {
                link: "https://community.igem.org/events/igem-at-2025-bfh-euorpean-meetup",
                type: "community article",
                name: "iGEM at the 2025 BFH European Meetup"
            },
            {
                link: "https://2025.igem.wiki/unimuenster/human-practices#full-text-bfh",
                name: "iGEM Münster wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/kuleuven/public-engagement",
                name: "iGEM KULeuven wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/hamburg/outreach#bfh",
                name: "iGEM Hamburg wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/aachen/public-engagement#bfh-meetup-frankfurt0",
                name: "iGEM Aachen wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/uclouvain/collaborations",
                type: "wiki",
                name: "iGEM UCLouvin wiki entry"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 4,
        startDay: 26,
        name: "(Bio) hackers, hustlers and hipsters party"
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 7,
        region: "europe",
        startDay: 25,
        name: "JuniorJam",
        durationDays: 3,
        organizer: {
            name: "iGEM Münster",
            instagram: "https://www.instagram.com/igem_muenster"
        },
        furtherLinks: [
            {
                name: "iGEM Düsseldorf wiki entry", type: "wiki",
                link: "https://2025.igem.wiki/duesseldorf/meetups/"
            },
            {
                link: "https://community.igem.org/events/igem-at-juniorjam-2025",
                type: "community article",
                name: "iGEM at the JuniorJam 2025"
            },
            {
                link: "https://2025.igem.wiki/unimuenster/education#Meetup%20M%C3%BCnster",
                name: "iGEM Münster wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/kuleuven/public-engagement",
                name: "iGEM KULeuven wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/aachen/public-engagement#juniorjam-mnster0",
                name: "iGEM Aachen wiki entry",
                type: "wiki"
            }
        ],
        location: {
            venue: "Schloss Münster",
            city: "Münster",
            country: "Germany"
        }
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 4,
        startDay: 9,
        durationDays: 1,
        region: "asia",
        name: "2025 iGBA Synbio Alliance Meetup",
        organizer: {
            name: "iGBA Synbio Alliance"
        },
        furtherLinks: [
            {
                name: "iGEM at the iGBA Synbio Alliance Guangzhou Meetup",
                link: "https://community.igem.org/events/igem-at-the-igba-synbio-alliance-guangzhou-meetup",
                type: "community article"
            }
        ]
    },
    {
        isOniGemWebsite: true,
        year: 2025,
        month: 3,
        startDay: 30,
        name: "iGBA Human Practices Salon"
    },
    {
        name: "iGEM Shanghai Meetup",
        year: 2025,
        month: 8,
        startDay: 24,
        region: "asia",
        organizer: {
            name: "NACIS SHANGHAI",
            type: "iGEM team",
            email: "1404997961@qq.com"
        },
        location: {
            venue: "Building 3, Honghuimeng Zhiyuan",
            city: "Shanghai",
            country: "china",
            address: "207 Mengzi Road, Huangpu District"
        },
        description: "This is a gathering aimed at discussing several tracks. Track 1: Patent Transformation and" +
            " Business Model Design for iGEM Results. Track 2: How to Apply Commercial Thinking in iGEM Projects. Track 3: Interdisciplinary Team Management and Investor Communication Skills",
        isOniGemWebsite: true,
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/nacis-shanghai/human-practices/#4-4-shanghai-igemers-meetup",
                name: "iGEM Shanghai wiki entry",
                type: "wiki"
            }
        ],
        attendanceDetails: {
            registryType: "MikeCRM Form",
            teams: ["NACIS Shanghai", "Jilin University", "South China University of Technology", "South China" +
            " Agricultural University", "Tongji University", "Xi’an Jiaotong-Liverpool University"],
            hasEntryFee: null,
            virtualPossible: null
        }
    },
    {
        name: "French iGEM Mini Jamboree",
        region: "europe",
        type: "conference",
        isOniGemWebsite: true,
        year: 2025,
        month: 9,
        startDay: 13,
        durationDays: 1,
        targetAudiences: ["country iGEM teams"],
        location: {
            country: "France",
            venue: null,
            city: "Lyon"
        },
        organizer: {
            name: "iGEM Lyon (FluoroBreakers)",
            type: "iGEM team",
            email: "igemlyon@gmail.com",
            linkedIn: "https://www.linkedin.com/company/igem-lyon-2025/"
        },
        description: "This event is bringing together all of the french iGEM teams for a Mini Jamboree! It features" +
            " inspiring conferences, exchanges with biotech founders and meeting with ex iGEM judges. Don’t miss the chance to learn, share ideas, and compete for exciting prizes!",
        website: "https://www.ens-lyon.fr/evenement/formation/mini-jamboree-igem-2025-lyon",
        eventDetails: {
            hasTeamPresentation: true,
            food: "café et Déjeuner",
            hasPosterSession: null,
            partners: null,
            workshops: null,
            talks: null,
            networkingEvent: null,
            judging: "ja"
        },
        attendanceDetails: {
            registryType: null,
            hasEntryFee: null,
            teams: ["Aix-Marseille", "Ionis", "Évry", "Grenoble", "Sorbonne"],
            virtualPossible: null
        },
        isYearly: null,
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/lyon/education#toc-the-mini-jamboree-france-when-lyon-unites-french-excellence-25",
                name: "iGEM lyon wiki entry",
                type: "wiki"
            },
            {
                link: "https://www.linkedin.com/posts/igem-lyon-2025_igemlyon-igemfrance-igem2025-activity-7371503344101519361-Y2Zz/?rcm=ACoAADFzHTUB-KI1leFoa4aSahTxMTpqnSAmatY",
                name: "iGEM Lyon LinkedIn Post",
                type: "social media"
            },
            {
                link: "https://2025.igem.wiki/aix-marseille/communication",
                name: "iGEM Marseille wiki entry", type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/evry-paris-saclay/human-practices",
                name: "iGEM Evry wiki entry",
                type: "wiki"
            },
            {
                link: "https://community.igem.org/events/igem-at-mini-jamboree-lyon-2025",
                name: "iGEM at the Mini Jamboree Lyon 2025",
                type: "community article"
            },
            {
                link: "https://2025.igem.wiki/sorbonne-university/human-practices",
                name: "iGEM Sorbonne wiki entry",
                type: "wiki"
            }
        ]
    },
    {
        name: "10 years of iGEM IONIS",
        isOniGemWebsite: true,
        year: 2025,
        month: 9,
        startDay: 24,
        durationDays: 1,
        region: "europe",
        type: "conference",
        targetAudiences: null,
        website: null,
        isYearly: false,
        location: {
            city: "Paris",
            country: "France",
            venue: "Supbiotech Paris campus",
            address: "66 street Guy Moquet, 94800 Villejuif"
        },
        description: "iGEM IONIS is celebrating its 10th anniversary with a special event on September 24th, 2025," +
            " on Supbiotech Paris campus. The program will include talks from researchers and alumni, project presentations, discussions on climate issues, and a poster session. Speakers include a Ph.D. from Abolis, a research director in synthetic biology and genomics, an expert from Médecins sans frontières, and several iGEM alumni. If you would like to take part in the poster session, please send us your scientific poster before September 20th at igem.ionis2025@gmail.com to promote your project and engage with the iGEM community. We will be delighted to have you with us.",
        organizer: {
            name: "iGEM IONIS",
            email: "emma.buzenac@supbiotech.fr",
            type: "iGEM team",
            linkedIn: "https://www.linkedin.com/company/igem-ionis"
        },
        attendanceDetails: {
            registryType: "Google Form",
            hasEntryFee: null,
            virtualPossible: null
        },
        furtherLinks: [
            {
                link: "https://2025.igem.wiki/ionis-paris/communication-and-events",
                name: "iGEM Ionis wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/aix-marseille/communication",
                name: "iGEM Marseille wiki entry", type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/evry-paris-saclay/human-practices",
                name: "iGEM Evry wiki entry",
                type: "wiki"
            }
        ],
        eventDetails: {
            partners: null,
            workshops: null,
            hasTeamPresentation: false,
            hasPosterSession: true,
            talks: null,
            networkingEvent: null,
            food: null,
            judging: "nein"
        }
    },
    {
        name: "TriGEM conference",
        isYearly: true,
        year: 2025,
        month: 10,
        startDay: 4,
        durationDays: 1,
        type: "symposium",
        region: "north america",
        targetAudiences: [
            "all iGEM teams",
            "university members"
        ],
        website: null,
        organizer: {
            name: "iGEM Duke",
            type: "iGEM team",
            email: "katherine.lyon@duke.edu"
        },
        isOniGemWebsite: true,
        description: "TriGEM is the annual conference co-hosted by Duke University, University of North Carolina, Chapel Hill, and North Carolina State University's undergraduate iGEM teams. The day features presentations from each iGEM team as well as from local guest speakers. Students of all ages, faculty, and community members are all welcome to attend!",
        eventDetails: {
            partners: "none",
            workshops: "none",
            food: "lunch provided",
            hasPosterSession: false,
            hasTeamPresentation: false,
            judging: "nein",
            talks: [
                {
                    name: "Welcoming remarks",
                    speaker: "Dr. Cameron Kim",
                    type: "ductions",
                    speakerAffiliation: "Duke BME"
                },
                {
                    name: "Guest Speaker",
                    speaker: "Dr. Emma Chory",
                    type: "guest talk",
                    speakerAffiliation: "Duke BME"
                },
                {
                    name: "iGEM Team Presentation",
                    speaker: "Duke iGEM",
                    type: "team presentation"
                },
                {
                    name: "iGEM Team Presentation",
                    speaker: "UNC iGEM",
                    type: "team presentation"
                },
                {
                    name: "iGEM Team Presentation",
                    speaker: "NCSU BioTech Syndicate Club",
                    type: "team presentation"
                },
                {
                    name: "Guest Speaker",
                    speaker: "Dr. Justin Jenson",
                    type: "guest talk",
                    speakerAffiliation: "UNC School of Medicine"
                }
            ],
            networkingEvent: null
        },
        attendanceDetails: {
            registryType: null,
            places: "30-60",
            hasEntryFee: null,
            virtualPossible: null
        },
        planningGuide: "https://static.igem.wiki/teams/5719/eduoutreach/trigem-planning.pdf",
        location: {
            venue: "Wilkinson Auditorium, Duke University",
            city: "Durham, NC",
            country: "USA"
        },
        furtherLinks: [
            {
                link: "https://www.linkedin.com/posts/igem-community_igem-will-be-in-north-carolina-usa-on-activity-7379523019695710208-N0Ci/",
                name: "iGEM Community LinkedIn post",
                type: "social media"
            },
            {
                link: "https://2025.igem.wiki/duke/education",
                name: "iGEM Duke wiki entry",
                type: "wiki"
            },
            {
                link: "https://2025.igem.wiki/ncstate/education#trigem",
                name: "iGEM ncstate wiki entry",
                type: "wiki"
            }
        ]
    }
]
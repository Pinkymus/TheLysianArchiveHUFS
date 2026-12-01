const empire_months = [
    { id: 1,  name: "Mána",   days: 29, season: "Spring" },
    { id: 2,  name: "Dagryn", days: 29, season: "Spring" },
    { id: 3,  name: "Solae",  days: 29, season: "Spring" },

    { id: 4,  name: "Ungra",  days: 30, season: "Summer" },
    { id: 5,  name: "Fruth",  days: 30, season: "Summer" },
    { id: 6,  name: "Havar",  days: 30, season: "Summer" },

    { id: 7,  name: "Himrae", days: 29, season: "Autumn" },
    { id: 8,  name: "Hostra", days: 29, season: "Autumn" },
    { id: 9,  name: "Famiel", days: 29, season: "Autumn" },

    { id: 10, name: "Sindra", days: 29, season: "Winter" },
    { id: 11, name: "Hjerna", days: 29, season: "Winter" },
    { id: 12, name: "Aurae",  days: 29, season: "Winter" }
];

const empire_year_days = 351;

const earth_ref_date = new Date("2022-06-11T00:00:00Z");
const empire_ref_day = 103;
const empire_ref_year = 1203;

const hour_ms = 60 * 60 * 1000;
const earth_day_ms = 24 * hour_ms;
const empire_day_ms = 26 * hour_ms;

const empire_calendar_events = [

    // ==========================================
    // CHARACTER BIRTHDAYS
    // ==========================================

    {
        id: "leopold-birthday",
        name: "Crown Prince Leopold's birthday",
        character_id: "leopold",
        type: "birthday",
        day: 21,
        month: 1,
        year: 1181,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "katharina-birthday",
        name: "Katharina's birthday",
        character_id: "katharina",
        type: "birthday",
        day: 12,
        month: 3,
        year: 1183,
        recurring: true,
        spoiler_level: 0,
        description: "The Auropian equivalent of Katharina's Earth birthdate."
    },
    {
        id: "asbjorn-birthday",
        name: "Asbjørn Ravnsund's birthday",
        character_id: "asbjørn",
        type: "birthday",
        day: 12,
        month: 6,
        year: 1181,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "evalia-birthday",
        name: "Princess Evalia's birthday",
        character_id: "evalia",
        type: "birthday",
        day: 15,
        month: 3,
        year: 1182,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "alfred-birthday",
        name: "Prince Alfred's birthday",
        character_id: "alfred",
        type: "birthday",
        day: 15,
        month: 8,
        year: 1184,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "rosalina-birthday",
        name: "Princess Rosalina's birthday",
        character_id: "rosalina",
        type: "birthday",
        day: 15,
        month: 5,
        year: 1194,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "lilyana-birthday",
        name: "Princess Lilyana's birthday",
        character_id: "lilyana",
        type: "birthday",
        day: 15,
        month: 5,
        year: 1194,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "aryshia-birthday",
        name: "Empress Aryshia's birthday",
        character_id: "aryshia",
        type: "birthday",
        day: 17,
        month: 11,
        year: 1159,
        recurring: true,
        spoiler_level: 0,
        description: `
            Empress Aryshia was born two days after Lysies' Night.
            The proximity of her birth to the sacred celebration
            is regarded by some as a sign of her legitimacy
            as Empress.
        `
    },
    {
        id: "eragon-birthday",
        name: "Emperor Consort Eragon's birthday",
        character_id: "eragon",
        type: "birthday",
        day: 8,
        month: 2,
        year: 1150,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "deliah-birthday",
        name: "Deliah's birthday",
        character_id: "deliah",
        type: "birthday",
        day: 29,
        month: 9,
        year: 1185,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "jyrdania-birthday",
        name: "Lady Jyrdania's birthday",
        character_id: "jyrdania",
        type: "birthday",
        day: 21,
        month: 10,
        year: 1157,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "samir-birthday",
        name: "Lord Samir Mazari's birthday",
        character_id: "samir",
        type: "birthday",
        day: 4,
        month: 8,
        year: 1180,
        recurring: true,
        spoiler_level: 0
    },
    {
        id: "oscar-birthday",
        name: "Oscar Nielsen's birthday",
        character_id: "oscar",
        type: "birthday",
        day: 22,
        month: 7,
        year: 1182,
        earth_date: "2000-11-12",
        recurring: true,
        spoiler_level: 0,
        description: `
            The Auropian equivalent of Oscar's Earth birthdate,
            November 12th, 2000.
        `
    },


    // ==========================================
    // FESTIVALS AND ANNUAL CELEBRATIONS
    // ==========================================

    {
        id: "lysies-night",
        name: "Lysies' Night",
        type: "festival",
        day: 15,
        month: 11,
        year: null,
        recurring: true,
        spoiler_level: 0,
        description: `
            One of the Empire's most important celebrations.
            The night is marked by candlelit processions,
            traditional hymns and feasting.
        `
    },
    {
        id: "founding-commemoration",
        name: "Legendary founding of the Lysian Empire",
        type: "festival",
        day: 15,
        month: 11,
        year: null,
        recurring: true,
        spoiler_level: 0,
        description: `
            According to imperial legend, the foundation of
            the Lysian Empire took place on the night now
            celebrated as Lysies' Night.

            The precise historical circumstances surrounding
            the founding of the Empire are less certain.
        `
    },
    {
        id: "spring-festival-market",
        name: "Spring Festival",
        type: "festival",
        day: 6,
        month: 1,
        year: null,
        recurring: true,
        spoiler_level: 0,
        description: `
            One of the four seasonal festivals of the Empire.
            For three days, merchants from across the Empire
            are exempt from the city tax.

            In Solskeld, the spring market traditionally takes
            place in Saint Måna's Square, although it has since
            expanded into the surrounding streets.
        `
    },
    {
        id: "auction-annual",
        name: "Auction of Himare",
        type: "festival",
        day: 4,
        month: 7,
        year: null,
        recurring: true,
        spoiler_level: 0,
        description: `
            An annual auction held during the first month
            of autumn.
        `
    },
    {
        id: "coronation-anniversary",
        name: "Aryshia's coronation anniversary",
        type: "festival",
        day: 1,
        month: 4,
        year: 1185,
        recurring: true,
        spoiler_level: 0,
        description: `
            The anniversary of Empress Aryshia's ascension
            to the imperial throne, celebrated on the
            first day of summer.
        `
    },


    // ==========================================
    // PERIODIC CELEBRATIONS
    // ==========================================

    {
        id: "arena-games",
        name: "Opening of the Arena Games",
        type: "festival",
        day: 16,
        month: 11,
        year: 1205,
        recurring: true,
        repeat_interval: 6,
        spoiler_level: 0,
        description: `
            Held every six years, the Arena Games begin
            on the day following Lysies' Night.

            To commoners, they are a spectacle.
            To nobles, they are a declaration of imperial order.
            To aura users, they are proof that power still
            flows through the bloodline of Lysies.
        `
    },


    // ==========================================
    // HISTORICAL EVENTS
    // ==========================================

    {
        id: "aryshia-coronation",
        name: "Coronation of Empress Aryshia",
        type: "historical",
        day: 1,
        month: 4,
        year: 1185,
        recurring: false,
        spoiler_level: 0,
        description: `
            Aryshia ascended to the imperial throne on the
            first day of summer, in the year of her
            twenty-sixth birthday.
        `
    },
    {
        id: "leopold-first-coming-of-age",
        name: "Leopold reaches his first coming of age",
        type: "historical",
        day: 21,
        month: 1,
        year: 1193,
        recurring: false,
        spoiler_level: 0
    },
    {
        id: "evalia-first-coming-of-age",
        name: "Evalia reaches her first coming of age",
        type: "historical",
        day: 15,
        month: 3,
        year: 1194,
        recurring: false,
        spoiler_level: 0
    },
    {
        id: "alfred-first-coming-of-age",
        name: "Alfred reaches his first coming of age",
        type: "historical",
        day: 15,
        month: 8,
        year: 1196,
        recurring: false,
        spoiler_level: 0
    },


    // ==========================================
    // BOOK 1 — SERVITUDE IS A PRIVILEGE
    // FIRST QUARTER
    // ==========================================

    {
        id: "arrival",
        name: "Katharina arrives in Solskeld",
        type: "story",
        day: 16,
        month: 4,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "branding",
        name: "What Burns, Remains / A Will of Her Own",
        type: "story",
        day: 17,
        month: 4,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "home",
        name: "Home is Where the Heart Is",
        type: "story",
        day: 18,
        month: 4,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "second-hand",
        name: "The Second Hand",
        type: "story",
        day: 19,
        month: 4,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "manor-training",
        name: "Raise Your Chin, Girl",
        type: "story",
        day: 1,
        month: 5,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "shape-smile",
        name: "The Shape of a Smile",
        type: "story",
        day: 2,
        month: 5,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "rhythm",
        name: "The Rhythm of Obedience",
        type: "story",
        day: 3,
        month: 5,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "opportune",
        name: "Opportune Moment",
        type: "story",
        day: 10,
        month: 5,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "kat-21",
        name: "Katharina turns 21 in Earth years",
        type: "story",
        day: 14,
        month: 5,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "diamond",
        name: "Diamond in the Rough",
        type: "story",
        day: 20,
        month: 5,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "gentle-teacher",
        name: "A Gentle Teacher",
        type: "story",
        day: 1,
        month: 6,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },
    {
        id: "machine",
        name: "Well Oiled Machine",
        type: "story",
        day: 14,
        month: 6,
        year: 1203,
        recurring: false,
        spoiler_level: 1,
        book: 1
    },


    // ==========================================
    // BOOK 1 — SECOND QUARTER
    // ==========================================

    {
        id: "lingering",
        name: "Lingering in the Air",
        type: "story",
        day: 23,
        month: 6,
        year: 1203,
        recurring: false,
        spoiler_level: 2,
        book: 1
    },
    {
        id: "heart-reaper",
        name: "Heart Reaper",
        type: "story",
        day: 10,
        month: 7,
        year: 1203,
        recurring: false,
        spoiler_level: 2,
        book: 1
    },
    {
        id: "danger",
        name: "Danger Within",
        type: "story",
        day: 11,
        month: 7,
        year: 1203,
        recurring: false,
        spoiler_level: 2,
        book: 1
    },
    {
        id: "mentor",
        name: "Unexpected Mentor",
        type: "story",
        day: 15,
        month: 7,
        year: 1203,
        recurring: false,
        spoiler_level: 2,
        book: 1
    },
    {
        id: "suppression",
        name: "The Art of Suppression",
        type: "story",
        day: 23,
        month: 7,
        year: 1203,
        recurring: false,
        spoiler_level: 2,
        book: 1
    },
    {
        id: "jewelry",
        name: "Jewelry of the Prince",
        type: "story",
        day: 1,
        month: 8,
        year: 1203,
        recurring: false,
        spoiler_level: 2,
        book: 1
    },


    // ==========================================
    // BOOK 1 — THIRD QUARTER
    // ==========================================

    {
        id: "best-news",
        name: "The Best of News",
        type: "story",
        day: 16,
        month: 8,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "runa",
        name: "Farewell to Runa / 15 Kruna and 4 Mark",
        type: "story",
        day: 17,
        month: 8,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "letessa",
        name: "Letessa enters the manor",
        type: "story",
        day: 1,
        month: 9,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "broken",
        name: "Broken Things Are Quiet",
        type: "story",
        day: 4,
        month: 9,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "hands",
        name: "Hands That Don't Pay",
        type: "story",
        day: 1,
        month: 10,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "calling-liar",
        name: "Calling Him a Liar",
        type: "story",
        day: 10,
        month: 10,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "merchant",
        name: "Merchant's Game",
        type: "story",
        day: 10,
        month: 10,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "sabuh",
        name: "Sabuh enters the manor",
        type: "story",
        day: 1,
        month: 11,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "storm",
        name: "Caught in a Storm",
        type: "story",
        day: 2,
        month: 11,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "first-lysies",
        name: "Katharina's first Lysies' Night",
        type: "story",
        day: 15,
        month: 11,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "visitor",
        name: "A Frequent Visitor",
        type: "story",
        day: 1,
        month: 12,
        year: 1203,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "market",
        name: "Market Day",
        type: "story",
        day: 6,
        month: 1,
        year: 1204,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "expert",
        name: "Expert Opinion",
        type: "story",
        day: 14,
        month: 1,
        year: 1204,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },
    {
        id: "cannot-own",
        name: "What Cannot Be Owned",
        type: "story",
        day: 1,
        month: 2,
        year: 1204,
        recurring: false,
        spoiler_level: 3,
        book: 1
    },


    // ==========================================
    // BOOK 1 — FINAL QUARTER
    // ==========================================

    {
        id: "wits",
        name: "Battle of Wits",
        type: "story",
        day: 14,
        month: 2,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "decorative",
        name: "The Most Decorative Thing",
        type: "story",
        day: 15,
        month: 3,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "year-wasnt",
        name: "The Year That Wasn't",
        type: "story",
        day: 17,
        month: 4,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "kat-22",
        name: "Katharina turns 22 in Earth years",
        type: "story",
        day: 30,
        month: 4,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "books-freedom",
        name: "Books Read of Freedom",
        type: "story",
        day: 1,
        month: 6,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "auction",
        name: "Not for Sale / The Auction of Himare",
        type: "story",
        day: 4,
        month: 7,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "buy-me",
        name: "Buy Me! Please...",
        type: "story",
        day: 1,
        month: 8,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "stables",
        name: "Katharina returns to the stables",
        type: "story",
        day: 7,
        month: 10,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "second-lysies",
        name: "Katharina's second Lysies' Night",
        type: "story",
        day: 15,
        month: 11,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "welcome-hell",
        name: "Welcome Back to Hell",
        type: "story",
        day: 1,
        month: 12,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "freedom-escape",
        name: "Freedom's Escape",
        type: "story",
        day: 3,
        month: 12,
        year: 1204,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "capital",
        name: "Departure for the capital",
        type: "story",
        day: 1,
        month: 1,
        year: 1205,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "palace",
        name: "The Palace Awaits",
        type: "story",
        day: 18,
        month: 1,
        year: 1205,
        recurring: false,
        spoiler_level: 4,
        book: 1
    },
    {
        id: "leopold-second-coming-of-age",
        name: "Leopold reaches his second coming of age",
        type: "historical",
        day: 21,
        month: 1,
        year: 1205,
        recurring: false,
        spoiler_level: 0
    },
    {
        id: "master",
        name: "Katharina becomes Leopold's possession",
        type: "story",
        day: 21,
        month: 1,
        year: 1205,
        recurring: false,
        spoiler_level: 4,
        book: 1,
        description: `
            On Leopold's twenty-fourth birthday,
            Katharina and four other slaves from the
            Ravnsund estate are presented to him
            as a gift.
        `
    },


    // ==========================================
    // BOOK 2 — OBEDIENCE IS FREEDOM
    // FIRST QUARTER
    // ==========================================

    {
        id: "new-battlefield",
        name: "A New Battlefield",
        type: "story",
        day: 21,
        month: 1,
        year: 1205,
        recurring: false,
        spoiler_level: 5,
        book: 2
    },


    // ==========================================
    // FUTURE IMPERIAL AGE MILESTONES
    // ==========================================

    {
        id: "evalia-second-coming-of-age",
        name: "Evalia reaches her second coming of age",
        type: "historical",
        day: 15,
        month: 3,
        year: 1206,
        recurring: false,
        spoiler_level: 0
    },
    {
        id: "twins-first-coming-of-age",
        name: "Rosalina and Lilyana reach their first coming of age",
        type: "historical",
        day: 15,
        month: 5,
        year: 1206,
        recurring: false,
        spoiler_level: 0
    },
    {
        id: "alfred-second-coming-of-age",
        name: "Alfred reaches his second coming of age",
        type: "historical",
        day: 15,
        month: 8,
        year: 1208,
        recurring: false,
        spoiler_level: 0
    }
];
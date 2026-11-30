const quiz_round_1 = [
    {
        // Question 1 - Core values
        question: "Which of the following do you value most in life?",
        answers: [
            {
                text: "Independence and the ability to make my own choices."
            },
            {
                text: "Stability, security and a sense of belonging."
            },
            {
                text: "Knowledge and a deeper understanding of the world."
            },
            {
                text: "Success, recognition and personal achievement."
            },
            {
                text: "Meaningful relationships and the well-being of those close to me."
            },
            {
                text: "Order, responsibility and fulfilling one's duties."
            }
        ]
    },
    {
        // Question 2 - Problem-solving
        question: "When faced with a difficult problem, what is your natural approach?",
        answers: [
            {
                text: "Experiment with different solutions until something works."
            },
            {
                text: "Observe the situation carefully before making a decision."
            },
            {
                text: "Rely on established methods and previous experience."
            },
            {
                text: "Take decisive action and deal with the consequences afterwards."
            },
            {
                text: "Seek advice or assistance from others."
            },
            {
                text: "Find a solution that turns the problem into an opportunity."
            }
        ]
    },
    {
        // Question 3 - Social behaviour
        question: "You arrive at a large gathering where you barely know anyone. What do you do?",
        answers: [
            {
                text: "Introduce myself and make new acquaintances."
            },
            {
                text: "Observe the people around me and get a feeling for the room."
            },
            {
                text: "Find a small group of people I feel comfortable with."
            },
            {
                text: "Seek out the most interesting person in the room."
            },
            {
                text: "Make an effort to leave a good impression."
            },
            {
                text: "Keep to myself unless someone approaches me."
            }
        ]
    },
    {
        // Question 4 - Ambition
        question: "Which achievement would bring you the greatest personal satisfaction?",
        answers: [
            {
                text: "Becoming exceptionally skilled at something."
            },
            {
                text: "Building something prosperous and successful."
            },
            {
                text: "Discovering something that nobody else has understood."
            },
            {
                text: "Becoming a respected and influential person."
            },
            {
                text: "Creating a comfortable and fulfilling life."
            },
            {
                text: "Making a meaningful difference in someone else's life."
            }
        ]
    },
    {
        // Question 5 - Morality and worldview
        question: "Which statement comes closest to your understanding of a good society?",
        answers: [
            {
                text: "Everyone should have the right to determine their own future."
            },
            {
                text: "Those with power have a responsibility to protect and provide for others."
            },
            {
                text: "Society functions best when everyone understands and fulfils their responsibilities."
            },
            {
                text: "Progress requires ambition, innovation and a willingness to take risks."
            },
            {
                text: "People should be rewarded according to their abilities and contributions."
            },
            {
                text: "A society should be judged by how it treats its most vulnerable members."
            }
        ]
    },
    {
        // Question 6 - Conflict
        question: "Someone treats you unfairly. How are you most likely to respond?",
        answers: [
            {
                text: "Confront them and make my feelings known."
            },
            {
                text: "Remain composed, but remember what they did."
            },
            {
                text: "Try to understand their reasoning and resolve the disagreement."
            },
            {
                text: "Prove them wrong through my actions and achievements."
            },
            {
                text: "Avoid escalating the situation if possible."
            },
            {
                text: "Find a way to turn the situation to my advantage."
            }
        ]
    },
    {
        // Question 7 - Interests
        question: "Given an entire day with no obligations, what would you most enjoy doing?",
        answers: [
            {
                text: "Reading, learning or exploring an unfamiliar subject."
            },
            {
                text: "Practising a skill, exercising or working on a personal project."
            },
            {
                text: "Enjoying music, art, fashion or other beautiful things."
            },
            {
                text: "Spending time with friends, socialising or attending an event."
            },
            {
                text: "Relaxing somewhere peaceful and comfortable."
            },
            {
                text: "Exploring somewhere new or seeking an exciting experience."
            }
        ]
    },
    {
        // Question 8 - Insecurities
        question: "Which of the following would bother you the most?",
        answers: [
            {
                text: "Losing control over my own life."
            },
            {
                text: "Disappointing someone whose opinion matters to me."
            },
            {
                text: "Being perceived as incompetent or insignificant."
            },
            {
                text: "Being unable to understand something important."
            },
            {
                text: "Losing the people or stability I depend on."
            },
            {
                text: "Being powerless to prevent something I know is wrong."
            }
        ]
    }
];


const round_2_question_bank = [

    // ==========================================
    // Protection and responsibility
    // ==========================================

    {
        id: "protection-vs-independence",
        question: "Someone you care about repeatedly makes decisions that put them in danger. What would you do?",
        answers: [
            { text: "Intervene and make sure they are safe." },
            { text: "Explain the risks, but respect their decision." },
            { text: "Teach them how to make better decisions." },
            { text: "Help them whenever their decisions go wrong." },
            { text: "Try to understand why they take those risks." },
            { text: "Accept that they must learn from their own mistakes." }
        ],
        relevant_characters: {
            "rahkan": profile(5, "ACDEBF"),
            "ræfna": profile(5, "CAEFDB"),
            "katharina": profile(4, "BEFDCA"),
            "marek": profile(5, "DBEACF"),
            "leopold": profile(3, "EACBFD"),
            "letessa": profile(5, "ADBECF"),
            "oscar": profile(4, "BAEDCF"),
            "runa": profile(3, "DABEFC"),
            "lilyana": profile(3, "DAEBFC"),
            "lian": profile(4, "EBDCAF")
        }
    },

    {
        id: "unwanted-kindness",
        question: "You have done something for someone else's benefit, but they are unhappy with your decision. How do you feel?",
        answers: [
            { text: "They may appreciate it once they understand what I have done for them." },
            { text: "Perhaps I misunderstood what they actually needed." },
            { text: "I am disappointed that my efforts went unappreciated." },
            { text: "Their reaction matters less than whether the outcome was beneficial." },
            { text: "I would apologize for interfering." },
            { text: "I would try to explain my reasoning more clearly." }
        ],
        relevant_characters: {
            "rahkan": profile(5, "ADFCBE"),
            "ræfna": profile(5, "DAFCBE"),
            "leopold": profile(4, "DBFACE"),
            "katharina": profile(4, "BFEDCA"),
            "samir": profile(4, "CAFDBE"),
            "marek": profile(4, "BFEADC"),
            "letessa": profile(4, "EBFCAD"),
            "sabuh": profile(3, "CFADEB"),
            "lilyana": profile(3, "BEFCAD"),
            "oscar": profile(3, "BFEDAC")
        }
    },

    // ==========================================
    // Knowledge and discovery
    // ==========================================

    {
        id: "unanswered-mystery",
        question: "You discover something extraordinary that nobody can explain. What interests you the most?",
        answers: [
            { text: "Understanding the principles behind it." },
            { text: "Finding out how it could benefit me." },
            { text: "Discovering whether anyone else knows about it." },
            { text: "Understanding what dangers it might present." },
            { text: "Experiencing it firsthand." },
            { text: "Finding a practical application for it." }
        ],
        relevant_characters: {
            "leopold": profile(5, "AECBFD"),
            "ørvad": profile(5, "AFECDB"),
            "caroline": profile(5, "ADFECB"),
            "katharina": profile(5, "BAEFCD"),
            "benjamin": profile(5, "FBDACE"),
            "oscar": profile(5, "DACFEB"),
            "asbjørn": profile(4, "BFCADE"),
            "gustaf": profile(4, "BCEFDA"),
            "rosalina": profile(3, "EACBFD"),
            "lilyana": profile(2, "ECADFB")
        }
    },

    {
        id: "valuable-secret",
        question: "You discover a secret that could give you a considerable advantage over others. What would you do?",
        answers: [
            { text: "Keep it to myself for as long as possible." },
            { text: "Use it to negotiate something I want." },
            { text: "Share it with someone I trust." },
            { text: "Investigate it further before acting." },
            { text: "Reveal it if keeping it secret could harm others." },
            { text: "Use it only if the right opportunity arises." }
        ],
        relevant_characters: {
            "leopold": profile(5, "ADFBCE"),
            "katharina": profile(5, "FABDCE"),
            "lian": profile(5, "FADCBE"),
            "jyrdania": profile(5, "BFACDE"),
            "asbjørn": profile(5, "BFDACE"),
            "sabuh": profile(4, "FCBADE"),
            "madam-purple": profile(4, "FABDCE"),
            "gustaf": profile(4, "BFADEC"),
            "ørvad": profile(3, "DCAFBE"),
            "oscar": profile(4, "ECDFAB"),
            "caroline": profile(3, "DCEFBA"),
            "greveson": profile(3, "CBAFDE")
        }
    },

    // ==========================================
    // Progress and risk
    // ==========================================

    {
        id: "dangerous-progress",
        question: "A promising new invention could transform society, but its long-term consequences are unknown. What should happen?",
        answers: [
            { text: "Continue developing it under carefully controlled conditions." },
            { text: "Suspend its use until the dangers are properly understood." },
            { text: "Introduce it gradually and learn from practical experience." },
            { text: "Allow individuals to decide whether they accept the risks." },
            { text: "Develop it before someone less responsible does." },
            { text: "Consider whether society actually needs it." }
        ],
        relevant_characters: {
            "oscar": profile(5, "BFDAEC"),
            "caroline": profile(5, "ABCFDE"),
            "benjamin": profile(5, "CEADFB"),
            "ørvad": profile(5, "ACBEDF"),
            "leopold": profile(4, "EACBDF"),
            "asbjørn": profile(4, "CEAFDB"),
            "katharina": profile(4, "DABFCE"),
            "ræfna": profile(3, "BAFCED"),
            "rahkan": profile(3, "EABCFD"),
            "letessa": profile(3, "BFADCE")
        }
    },

    // ==========================================
    // Business and agreements
    // ==========================================

    {
        id: "broken-agreement",
        question: "Someone technically honours an agreement with you, but deliberately exploits a loophole you overlooked. How do you react?",
        answers: [
            { text: "I respect their cleverness, even if I am annoyed." },
            { text: "I confront them for violating the spirit of the agreement." },
            { text: "I make sure they never get the same opportunity again." },
            { text: "I look for a loophole of my own." },
            { text: "I renegotiate the arrangement to restore mutual benefit." },
            { text: "I accept that I should have been more careful." }
        ],
        relevant_characters: {
            "asbjørn": profile(5, "BCEFDA"),
            "jyrdania": profile(5, "ADEFCB"),
            "leopold": profile(4, "ADCFBE"),
            "gustaf": profile(5, "DAECFB"),
            "bartosh": profile(5, "ECFDAB"),
            "madam-purple": profile(4, "ECABFD"),
            "greveson": profile(4, "DFACEB"),
            "samir": profile(4, "BCDEAF"),
            "katharina": profile(4, "DACFBE"),
            "benjamin": profile(3, "ECFBAD")
        }
    },

    {
        id: "valuable-opportunity",
        question: "You are offered a highly profitable opportunity, but accepting it could damage an important relationship. What matters most?",
        answers: [
            { text: "Whether the relationship will remain valuable in the future." },
            { text: "Whether I have made any promises to that person." },
            { text: "Whether I can find a way to preserve both opportunities." },
            { text: "Whether the opportunity is too exceptional to refuse." },
            { text: "Whether the person would genuinely be hurt by my decision." },
            { text: "Whether accepting it would damage my reputation." }
        ],
        relevant_characters: {
            "asbjørn": profile(5, "BCAFED"),
            "jyrdania": profile(5, "CAFBDE"),
            "gustaf": profile(5, "DCAFBE"),
            "bartosh": profile(5, "DACFBE"),
            "madam-purple": profile(5, "FACBED"),
            "rahkan": profile(4, "DCAFEB"),
            "samir": profile(4, "AFDBCE"),
            "greveson": profile(4, "DAFCBE"),
            "benjamin": profile(4, "CDABFE"),
            "lian": profile(3, "ECBAFD"),
            "marek": profile(3, "EBCFAD")
        }
    },

    // ==========================================
    // Social standing and reputation
    // ==========================================

    {
        id: "social-recognition",
        question: "You receive a great deal of attention at an important social event. What would make you enjoy it the most?",
        answers: [
            { text: "Knowing that I have earned everyone's respect." },
            { text: "Making someone I admire notice me." },
            { text: "Building relationships that could become useful later." },
            { text: "Knowing that I am the most interesting person in the room." },
            { text: "Seeing everyone enjoying themselves." },
            { text: "Being able to direct the conversation wherever I want." }
        ],
        relevant_characters: {
            "evalia": profile(5, "FCABED"),
            "lady-constantine": profile(5, "BDAFCE"),
            "jyrdania": profile(5, "CFABED"),
            "greveson": profile(4, "DAFCBE"),
            "asbjørn": profile(4, "CBFADE"),
            "leopold": profile(3, "FCDEAB"),
            "samir": profile(4, "ADCFBE"),
            "madam-purple": profile(4, "ECFABD"),
            "sabuh": profile(5, "ABDCFE"),
            "signe": profile(3, "AEFBCD"),
            "rosalina": profile(3, "DEABFC"),
            "lilyana": profile(3, "EBACDF")
        }
    },

    {
        id: "public-embarrassment",
        question: "Someone makes a remark that embarrasses you in front of people whose opinions matter to you. What do you do?",
        answers: [
            { text: "Respond with an even wittier remark." },
            { text: "Maintain my composure and pretend it did not bother me." },
            { text: "Correct them immediately." },
            { text: "Laugh along to prevent the situation from becoming awkward." },
            { text: "Try to prove them wrong later." },
            { text: "Distance myself from them." }
        ],
        relevant_characters: {
            "evalia": profile(5, "ABDCFE"),
            "lady-constantine": profile(5, "BEADFC"),
            "jyrdania": profile(5, "ABDFCE"),
            "samir": profile(5, "CAFEBD"),
            "greveson": profile(4, "ADCFBE"),
            "asbjørn": profile(4, "ADBCEF"),
            "leopold": profile(4, "BACFED"),
            "lian": profile(5, "BDFAEC"),
            "sabuh": profile(5, "ECBAFD"),
            "katharina": profile(4, "CEABDF"),
            "tom": profile(3, "FDBEAC"),
            "rosalina": profile(3, "ACDEBF")
        }
    },

    // ==========================================
    // Hierarchy and leadership
    // ==========================================

    {
        id: "leadership",
        question: "What makes someone worthy of being a leader?",
        answers: [
            { text: "Their ability to make difficult decisions." },
            { text: "Their willingness to take responsibility for others." },
            { text: "Their knowledge and understanding." },
            { text: "Their ability to inspire loyalty." },
            { text: "Their competence and personal achievements." },
            { text: "The trust freely placed in them by others." }
        ],
        relevant_characters: {
            "leopold": profile(5, "CADBEF"),
            "rahkan": profile(5, "BDACEF"),
            "ræfna": profile(5, "EABDCF"),
            "samir": profile(5, "ADEBCF"),
            "asbjørn": profile(4, "EADCBF"),
            "sabuh": profile(4, "DEBACF"),
            "torfinn": profile(5, "EBADCF"),
            "evalia": profile(4, "DACEBF"),
            "jyrdania": profile(4, "DBACEF"),
            "oscar": profile(4, "FBCEAD"),
            "marek": profile(4, "BFDEAC"),
            "katharina": profile(3, "FECABD")
        }
    },

    // ==========================================
    // Discipline and personal excellence
    // ==========================================

    {
        id: "talent-vs-effort",
        question: "Someone with considerably less experience than you turns out to be naturally better at something you have worked hard to master. How do you feel?",
        answers: [
            { text: "I want to work even harder to surpass them." },
            { text: "I want to understand how they accomplish it." },
            { text: "I admire their talent, even if I feel a little jealous." },
            { text: "Talent without proper discipline will only take them so far." },
            { text: "I would rather focus on what makes me personally valuable." },
            { text: "I would enjoy helping them develop their potential." }
        ],
        relevant_characters: {
            "deliah": profile(5, "ACBEDF"),
            "sabuh": profile(5, "ADECBF"),
            "ræfna": profile(5, "DFBAEC"),
            "torfinn": profile(5, "DFEABC"),
            "signe": profile(5, "FDCBAE"),
            "letessa": profile(4, "CFEBAD"),
            "leopold": profile(5, "BFCEDA"),
            "katharina": profile(4, "BEACFD"),
            "lian": profile(4, "EBCFAD"),
            "ørvad": profile(4, "BFCDEA"),
            "caroline": profile(4, "BFCEAD"),
            "evalia": profile(3, "ECABDF")
        }
    },

    {
        id: "personal-limits",
        question: "You are close to achieving an important goal, but continuing would push you beyond your usual limits. What do you do?",
        answers: [
            { text: "Push through. I have come too far to stop now." },
            { text: "Find a more efficient way to achieve the goal." },
            { text: "Remind myself why the goal matters and reconsider the risks." },
            { text: "Ask someone for help." },
            { text: "Accept that some things are not worth sacrificing my well-being for." },
            { text: "Continue if someone is depending on me." }
        ],
        relevant_characters: {
            "deliah": profile(5, "AFBCDE"),
            "sabuh": profile(5, "FABCDE"),
            "katharina": profile(5, "BACFDE"),
            "ræfna": profile(4, "FABCDE"),
            "torfinn": profile(4, "AFBCDE"),
            "signe": profile(4, "BCAFDE"),
            "letessa": profile(5, "EFDCBA"),
            "lian": profile(4, "CBEFDA"),
            "runa": profile(4, "FDCEAB"),
            "tom": profile(4, "DEFCBA"),
            "marek": profile(3, "FCDAEB"),
            "oscar": profile(4, "FCADEB")
        }
    },

    // ==========================================
    // Friendship and trust
    // ==========================================

    {
        id: "trusted-friend",
        question: "Which quality makes you trust someone the most?",
        answers: [
            { text: "They keep their promises, even when it inconveniences them." },
            { text: "They understand me without requiring lengthy explanations." },
            { text: "They are honest with me, even when the truth is unpleasant." },
            { text: "They make me feel safe and cared for." },
            { text: "They respect my independence and personal boundaries." },
            { text: "They have proven that they are capable and dependable." }
        ],
        relevant_characters: {
            "lian": profile(5, "BFAEDC"),
            "letessa": profile(5, "DABFCE"),
            "runa": profile(5, "DBAFCE"),
            "tom": profile(5, "DFABCE"),
            "marek": profile(5, "ACDFBE"),
            "katharina": profile(5, "ECABFD"),
            "leopold": profile(4, "CAEFBD"),
            "asbjørn": profile(5, "ACFBDE"),
            "sabuh": profile(4, "FADBCE"),
            "deliah": profile(4, "FACEBD"),
            "lilyana": profile(4, "DBACEF"),
            "rosalina": profile(3, "BEADCF")
        }
    },

    // ==========================================
    // Security and belonging
    // ==========================================

    {
        id: "uncertain-future",
        question: "You are offered the chance to leave your familiar surroundings for an uncertain but potentially much better life. What would influence your decision most?",
        answers: [
            { text: "How much greater my independence would become." },
            { text: "Whether the people I care about could come with me." },
            { text: "Whether I would be safe and have somewhere to belong." },
            { text: "Whether I could achieve something remarkable there." },
            { text: "Whether the experience would be interesting and exciting." },
            { text: "Whether leaving would mean abandoning my responsibilities." }
        ],
        relevant_characters: {
            "katharina": profile(5, "ADEBCF"),
            "runa": profile(5, "CBFDEA"),
            "tom": profile(5, "CBFADE"),
            "letessa": profile(5, "BCFDEA"),
            "lian": profile(5, "CAFBDE"),
            "marek": profile(4, "BFCADE"),
            "sabuh": profile(4, "FDCBEA"),
            "deliah": profile(5, "DAEFBC"),
            "rosalina": profile(5, "EADBCF"),
            "lilyana": profile(5, "BECAFD"),
            "asbjørn": profile(3, "DAEFCB"),
            "gustaf": profile(3, "DEACBF"),
            "bartosh": profile(3, "DCAEFB")
        }
    },

    // ==========================================
    // Playfulness and everyday personality
    // ==========================================

    {
        id: "forbidden-room",
        question: "While visiting a beautiful unfamiliar building, you discover a room that visitors are not supposed to enter. What do you do?",
        answers: [
            { text: "Sneak inside. I want to know what is there." },
            { text: "Try to persuade someone to give me permission." },
            { text: "Look for clues about why the room is restricted." },
            { text: "Respect the restriction and continue my visit." },
            { text: "Find a friend to investigate it with me." },
            { text: "Remember its location in case it becomes useful later." }
        ],
        relevant_characters: {
            "rosalina": profile(5, "AECBFD"),
            "lilyana": profile(5, "EBDACF"),
            "katharina": profile(5, "CAFBED"),
            "leopold": profile(4, "CFABED"),
            "lian": profile(4, "FCDBEA"),
            "letessa": profile(4, "DBECFA"),
            "sabuh": profile(4, "DBFCEA"),
            "runa": profile(4, "DEBCFA"),
            "tom": profile(4, "DBECFA"),
            "torfinn": profile(4, "DBCFEA"),
            "signe": profile(3, "DBECFA"),
            "ørvad": profile(4, "CBAFED"),
            "evalia": profile(3, "BFCDEA")
        }
    },
    {
        id: "unfulfilled-potential",
        question: "Someone you are responsible for is working hard but consistently failing to meet expectations. What would you do?",
        answers: [
            { text: "Give them additional opportunities if I believe they have potential." },
            { text: "Maintain my standards. Effort does not excuse poor results." },
            { text: "Offer some advice, but ultimately their progress is their responsibility." },
            { text: "Change my approach until I find something that works for them." },
            { text: "Accept that they might be better suited to something else." },
            { text: "Encourage them and reassure them that their efforts matter." }
        ],
        relevant_characters: {
            "ræfna": profile(5, "AEBDCF"),
            "torfinn": profile(5, "BCEADF"),
            "signe": profile(5, "CEAFDB"),
            "rahkan": profile(4, "ADEBCF"),
            "marek": profile(4, "FDAECB"),
            "asbjørn": profile(4, "EABDCF"),
            "leopold": profile(3, "DAECBF"),
            "deliah": profile(3, "BADECF"),
            "sabuh": profile(3, "BADEFC"),
            "caroline": profile(3, "DAFECB")
        }
    },
    {
        id: "personal-identification",
        question: "What would make you particularly invested in helping someone succeed?",
        answers: [
            { text: "I see something of my younger self in them." },
            { text: "Their success would reflect positively on me." },
            { text: "I have developed a genuine personal attachment to them." },
            { text: "They possess unusual potential that I want to see developed." },
            { text: "They are my responsibility, regardless of my feelings." },
            { text: "They are struggling and deserve someone in their corner." }
        ],
        relevant_characters: {
            "ræfna": profile(5, "AEDBCF"),
            "torfinn": profile(5, "BEDAFC"),
            "signe": profile(5, "CDAFBE"),
            "leopold": profile(5, "DCAEFB"),
            "rahkan": profile(4, "EADBCF"),
            "marek": profile(4, "FCEADB"),
            "asbjørn": profile(4, "DBEACF"),
            "letessa": profile(3, "CFEADB"),
            "lian": profile(3, "CFDAEB"),
            "ørvad": profile(3, "DACFEB")
        }
    },
    {
        id: "unfulfilling-responsibility",
        question: "You have a respectable position that provides stability, but the work itself means very little to you. How would you approach it?",
        answers: [
            { text: "Do what is required and enjoy the freedom it gives me outside work." },
            { text: "Maintain exceptional standards regardless of my personal feelings." },
            { text: "Find something within the work that gives me a sense of purpose." },
            { text: "Use the position as a stepping stone toward something better." },
            { text: "Be grateful for the security it provides." },
            { text: "Leave as soon as I find something I genuinely care about." }
        ],
        relevant_characters: {
            "signe": profile(5, "AFEDCB"),
            "ræfna": profile(5, "BCEDAF"),
            "torfinn": profile(5, "BCEADF"),
            "letessa": profile(5, "EBCADF"),
            "katharina": profile(4, "DFACEB"),
            "lian":     profile(4, "EADCBF"),
            "tom":      profile(4, "DAEFCB"),
            "deliah":   profile(3, "CBFDAE"),
            "benjamin": profile(3, "DABCEF"),
            "asbjørn":  profile(3, "DBCAEF")
        }
    },
    {
    id: "unexpected-freedom",
    question: "You are offered the opportunity to start an entirely new life, with enough money to support yourself for several months. What is your first thought?",
    answers: [
        { text: "Finally, an opportunity to live entirely on my own terms!" },
        { text: "How exciting! I can figure out the details along the way." },
        { text: "I should save as much as possible and find a source of income." },
        { text: "I would not know what to do without my familiar surroundings." },
        { text: "I need to investigate the opportunity before committing to anything." },
        { text: "I would only consider it if someone close to me came along." }
    ],
    relevant_characters: {
        "runa":      profile(5, "BFADEC"),
        "tom":       profile(5, "CEABFD"),
        "letessa":   profile(5, "DFECBA"),
        "katharina": profile(5, "AECBFD"),
        "lian":      profile(4, "ECFDAB"),
        "marek":     profile(4, "CFEADB"),
        "signe":     profile(3, "AECDFB"),
        "rosalina":  profile(3, "BAFECD"),
        "lilyana":   profile(3, "FBEADC"),
        "deliah":    profile(3, "AEBCFD")
    }
},
{
    id: "unexpected-wealth",
    question: "You unexpectedly receive a considerable sum of money. What would you most likely do with it?",
    answers: [
        { text: "Save most of it and continue living modestly." },
        { text: "Spend some of it on things I have always wanted." },
        { text: "Invest it in something that could generate more income." },
        { text: "Make sure nobody knows I have it until I decide what to do." },
        { text: "Give some of it to people who need it more than I do." },
        { text: "Feel uncomfortable possessing so much and prefer someone else to manage it." }
    ],
    relevant_characters: {
        "tom":          profile(5, "ACDEBF"),
        "letessa":      profile(5, "FDAEBC"),
        "runa":         profile(5, "BEFADC"),
        "katharina":    profile(4, "DACEBF"),
        "lian":         profile(4, "DAECFB"),
        "marek":        profile(4, "EACDBF"),
        "asbjørn":      profile(4, "CADBEF"),
        "bartosh":      profile(4, "CDABFE"),
        "madam-purple": profile(4, "CDAEBF"),
        "greveson":     profile(4, "BCEADF"),
        "gustaf":       profile(4, "CADBEF"),
        "rosalina":     profile(3, "BEACDF"),
        "lilyana":      profile(3, "BEAFDC")
    }
},
{
    id: "rejected-generosity",
    question: "Someone you have treated generously tells you they would rather no longer depend on you. What is your immediate reaction?",
    answers: [
        { text: "I worry they do not understand how much worse things could be without my help." },
        { text: "I feel hurt and would like to understand why they feel that way." },
        { text: "They are entitled to their decision, even if I disagree with it." },
        { text: "I feel offended that they would question an arrangement that benefits them." },
        { text: "I consider whether there is something about the arrangement we could change." },
        { text: "I accept it. I have no interest in an unnecessary conflict." }
    ],
    relevant_characters: {
        "rahkan":    profile(5, "ADEBFC"),
        "greveson":  profile(5, "BFCEAD"),
        "samir":     profile(5, "DAFEBC"),
        "ræfna":     profile(4, "AEFDBC"),
        "marek":     profile(4, "BCEAFD"),
        "katharina": profile(4, "CBEFAD"),
        "asbjørn":   profile(4, "EBCFAD"),
        "leopold":   profile(4, "EABDCF"),
        "jyrdania":  profile(3, "EFBADC"),
        "letessa":   profile(3, "BACEFD")
    }
},
{
    id: "whose-opinion-matters",
    question: "When someone criticizes one of your decisions, what determines how seriously you take their criticism?",
    answers: [
        { text: "Whether they possess the knowledge and experience to judge my decision." },
        { text: "Whether they understand the culture and values behind my decision." },
        { text: "Whether I personally respect them." },
        { text: "Whether their criticism is supported by convincing evidence." },
        { text: "Whether they are directly affected by my decision." },
        { text: "Whether their opinion could influence my reputation or future opportunities." }
    ],
    relevant_characters: {
        "rahkan":          profile(5, "AFCDBE"),
        "samir":           profile(5, "BCAFDE"),
        "greveson":        profile(5, "CFAEBD"),
        "torfinn":         profile(5, "ACFDBE"),
        "ræfna":           profile(4, "ACDFEB"),
        "leopold":         profile(4, "DACFBE"),
        "caroline":        profile(5, "DAECBF"),
        "oscar":           profile(4, "EDACBF"),
        "jyrdania":        profile(4, "FCBADE"),
        "benjamin":        profile(4, "FDACBE"),
        "lady-constantine":profile(4, "CFBAED"),
        "katharina":       profile(3, "DEACBF")
    }
},
{
    id: "unexpected-adventure",
    question: "You discover a clever way to do something you are not supposed to do. What happens next?",
    answers: [
        { text: "I immediately want to try it!" },
        { text: "I enjoy knowing it is possible, but probably would not actually do it." },
        { text: "I would do it if a close friend encouraged me." },
        { text: "I investigate whether it could be useful in the future." },
        { text: "I carefully plan how to do it without getting caught." },
        { text: "I leave it alone. There is probably a good reason it is forbidden." }
    ],
    relevant_characters: {
        "rosalina":  profile(5, "ACEBDF"),
        "lilyana":   profile(5, "CBEADF"),
        "katharina": profile(5, "DEACBF"),
        "leopold":   profile(4, "DEBACF"),
        "lian":      profile(4, "EDBCFA"),
        "runa":      profile(4, "ACBEFD"),
        "tom":       profile(4, "DECAFB"),
        "letessa":   profile(4, "FBCDEA"),
        "sabuh":     profile(4, "FBDECA"),
        "gustaf":    profile(3, "FDEBAC"),
        "madam-purple": profile(3, "DEBACF")
    }
},
{
    id: "shared-trouble",
    question: "You and a close friend get caught doing something you were not supposed to. How would you handle the situation?",
    answers: [
        { text: "Take the blame myself so my friend does not get into trouble." },
        { text: "Explain honestly how we both ended up involved." },
        { text: "Try to charm our way out of the consequences." },
        { text: "Stay quiet and let my friend take the lead." },
        { text: "Find a convincing explanation that protects us both." },
        { text: "Apologize immediately and promise not to do it again." }
    ],
    relevant_characters: {
        "rosalina":  profile(5, "ACBEFD"),
        "lilyana":   profile(5, "DAFECB"),
        "katharina": profile(4, "EACBDF"),
        "lian":      profile(4, "ECADFB"),
        "marek":     profile(4, "ABECFD"),
        "letessa":   profile(4, "FDABEC"),
        "runa":      profile(4, "FDCAEB"),
        "tom":       profile(4, "ECABFD"),
        "sabuh":     profile(4, "FBAEDC"),
        "asbjørn":   profile(3, "CEABDF"),
        "deliah":    profile(3, "ABEFDC")
    }
},
{
    id: "profitable-injustice",
    question: "You are offered a profitable business opportunity, but someone else will receive a considerably worse deal. Everything is legal. What do you think?",
    answers: [
        { text: "Everyone is responsible for looking after their own interests." },
        { text: "I would accept it if the profit justified the potential complications." },
        { text: "I would try to improve the terms without sacrificing too much profit." },
        { text: "If everyone agreed to the terms, I see no reason to interfere." },
        { text: "I would rather find an opportunity that benefits everyone involved." },
        { text: "I need to understand why the other person is accepting such poor terms." }
    ],
    relevant_characters: {
        "bartosh":      profile(5, "ADBCFE"),
        "madam-purple": profile(5, "BFACDE"),
        "gustaf":       profile(5, "CDFBEA"),
        "asbjørn":      profile(5, "DCBFAE"),
        "rahkan":       profile(4, "CDBFAE"),
        "jyrdania":     profile(4, "BFDCAE"),
        "samir":        profile(4, "ADBFCE"),
        "greveson":     profile(3, "DBCAFE"),
        "benjamin":     profile(4, "BCDAFE"),
        "oscar":        profile(4, "EFCDBA"),
        "marek":        profile(3, "ECFBDA")
    }
},
{
    id: "lawful-opportunity",
    question: "You discover an opportunity that is technically against the rules but could bring you considerable success. What matters most?",
    answers: [
        { text: "Whether the rewards outweigh the risks." },
        { text: "Whether I can find a legitimate way to achieve the same result." },
        { text: "Whether anyone would actually be harmed." },
        { text: "Whether I can ensure the opportunity remains confidential." },
        { text: "Whether the rules themselves are reasonable." },
        { text: "Whether it would compromise the reputation I have built." }
    ],
    relevant_characters: {
        "madam-purple": profile(5, "ADFCEB"),
        "gustaf":       profile(5, "FBCEAD"),
        "bartosh":      profile(5, "ADFBCE"),
        "asbjørn":      profile(5, "FBADEC"),
        "jyrdania":     profile(5, "FADBEC"),
        "katharina":    profile(4, "ECADBF"),
        "leopold":      profile(4, "DAEFBC"),
        "tom":          profile(4, "ACDEBF"),
        "rahkan":       profile(4, "FBADEC"),
        "benjamin":     profile(4, "FABCDE"),
        "oscar":        profile(3, "CEBFAD"),
        "signe":        profile(3, "BFAEDC")
    }
},
{
    id: "social-rival",
    question: "Someone new joins your social circle and effortlessly attracts the admiration you usually receive. How do you feel?",
    answers: [
        { text: "Delighted! It would be lovely to have someone interesting to talk to." },
        { text: "Relieved that I no longer have to be the centre of attention." },
        { text: "Curious about their connections and whether we could benefit each other." },
        { text: "Threatened, although I would never let them see it." },
        { text: "Motivated to remind everyone why they admired me in the first place." },
        { text: "Indifferent, unless their presence interferes with something important to me." }
    ],
    relevant_characters: {
        "evalia":          profile(5, "ABCFED"),
        "jyrdania":        profile(5, "CEAFDB"),
        "lady-constantine":profile(5, "DECAFB"),
        "sabuh":           profile(5, "EDFCAB"),
        "leopold":         profile(4, "FABCED"),
        "asbjørn":         profile(4, "CAFBED"),
        "greveson":        profile(4, "AFBECD"),
        "samir":           profile(4, "ECAFDB"),
        "signe":           profile(4, "FBACDE"),
        "lian":            profile(3, "BFCADE"),
        "lilyana":         profile(3, "ABDFCE")
    }
},
{
    id: "social-loyalty",
    question: "You meet someone whose company you genuinely enjoy, but they are closely associated with people you dislike. How would you approach the relationship?",
    answers: [
        { text: "Judge them as an individual rather than by their associations." },
        { text: "Remain friendly while carefully assessing where their loyalties lie." },
        { text: "Keep the relationship superficial to avoid complications." },
        { text: "Enjoy their company privately without advertising the friendship." },
        { text: "Try to understand the people they associate with and why." },
        { text: "Distance myself. Loyalty is more important than an enjoyable acquaintance." }
    ],
    relevant_characters: {
        "evalia":          profile(5, "AEBDCF"),
        "jyrdania":        profile(5, "BCFDEA"),
        "lady-constantine":profile(5, "CBDFEA"),
        "samir":           profile(5, "FBCDEA"),
        "signe":           profile(5, "DABECF"),
        "asbjørn":         profile(4, "BAECDF"),
        "leopold":         profile(4, "EABDCF"),
        "lian":            profile(4, "BDCEAF"),
        "katharina":       profile(4, "AEBDCF"),
        "sabuh":           profile(4, "FCBDEA"),
        "madam-purple":   profile(4, "BDACEF"),
        "marek":           profile(3, "AEDBCF")
    }
},
{
    id: "unseen-achievement",
    question: "You accomplish something extraordinary, but nobody witnesses it and you cannot prove that it happened. How do you feel?",
    answers: [
        { text: "Proud. I know what I achieved, and that is enough." },
        { text: "Frustrated. An accomplishment means little if nobody recognizes it." },
        { text: "Confident that I could demonstrate my abilities again if necessary." },
        { text: "Excited about what this achievement allows me to accomplish next." },
        { text: "Disappointed that I cannot share the experience with someone important to me." },
        { text: "Quite pleased. Some accomplishments are more meaningful when kept private." }
    ],
    relevant_characters: {
        "sabuh":           profile(5, "BECDAF"),
        "deliah":          profile(5, "CAFDEB"),
        "ørvad":           profile(5, "DAFCEB"),
        "katharina":       profile(4, "DACFEB"),
        "leopold":         profile(4, "FDACBE"),
        "lian":            profile(4, "FADECB"),
        "torfinn":         profile(4, "CBDAEF"),
        "signe":           profile(4, "FAEDCB"),
        "lady-constantine":profile(4, "EBCAFD"),
        "runa":            profile(3, "EABFCD"),
        "tom":             profile(3, "ADCEFB"),
        "lilyana":         profile(3, "EFADCB")
    }
},
{
    id: "contradictory-discovery",
    question: "You discover convincing evidence that something you have believed for years is fundamentally wrong. What is your first reaction?",
    answers: [
        { text: "Excitement! There is suddenly so much more to discover." },
        { text: "I want to verify the evidence thoroughly before changing my position." },
        { text: "I immediately consider what practical opportunities this creates." },
        { text: "I worry about what this means for the decisions I have already made." },
        { text: "I want to investigate the discovery privately before involving others." },
        { text: "I wonder how this changes my understanding of the world as a whole." }
    ],
    relevant_characters: {
        "ørvad":     profile(5, "AEFBCD"),
        "caroline":  profile(5, "BFAEDC"),
        "benjamin":  profile(5, "CDBEFA"),
        "leopold":   profile(5, "EAFBCD"),
        "katharina": profile(4, "FCAEBD"),
        "oscar":     profile(4, "DBFEAC"),
        "asbjørn":   profile(4, "CDEBFA"),
        "gustaf":    profile(3, "CBDEFA"),
        "ræfna":     profile(3, "BDFECA"),
        "lian":      profile(3, "EDBFCA"),
        "tom":       profile(3, "CDBFAE")
    }
},{
    id: "unrecognized-mask",
    question: "Someone close to you suggests that you behave differently depending on what others expect of you. How would you react?",
    answers: [
        { text: "I would be surprised. I have never really thought about it." },
        { text: "Of course I do. Different situations require different behaviour." },
        { text: "I would wonder why they have been observing me so closely." },
        { text: "I would appreciate that someone noticed." },
        { text: "I would disagree. I generally behave according to my own principles." },
        { text: "I would worry that I have been giving people the wrong impression." }
    ],
    relevant_characters: {
        "lian":             profile(5, "ACDFBE"),
        "leopold":          profile(5, "BCADFE"),
        "katharina":        profile(4, "BCEADF"),
        "jyrdania":         profile(5, "BCAFDE"),
        "lady-constantine": profile(5, "FBCADE"),
        "sabuh":            profile(4, "BEFACD"),
        "evalia":           profile(4, "BADECF"),
        "signe":            profile(4, "BCEAFD"),
        "letessa":          profile(4, "FABDCE"),
        "madam-purple":     profile(4, "BCAEDF")
    }
},
{
    id: "being-understood",
    question: "Someone genuinely wants to understand you beyond the impression you give other people. How do you feel?",
    answers: [
        { text: "Initially uncomfortable, but I might gradually open up to them." },
        { text: "Relieved. It is nice not having to explain or justify myself." },
        { text: "Curious about what prompted their interest in me." },
        { text: "Suspicious of what they might do with that knowledge." },
        { text: "Happy to share more about myself if they are interested." },
        { text: "I would prefer to keep certain parts of myself private." }
    ],
    relevant_characters: {
        "lian":             profile(5, "AFDCBE"),
        "leopold":          profile(5, "CDFABE"),
        "katharina":        profile(5, "DCFABE"),
        "signe":            profile(5, "FABDCE"),
        "lady-constantine": profile(4, "ABEFCD"),
        "lilyana":          profile(4, "BAEFCD"),
        "rosalina":         profile(3, "EBCADF"),
        "deliah":           profile(4, "FAEBCD"),
        "evalia":           profile(4, "ECABFD"),
        "runa":             profile(4, "EBACFD"),
        "letessa":          profile(4, "ABEFCD")
    }
},
{
    id: "social-adaptation",
    question: "You enter an environment with unfamiliar social expectations. How do you find your place?",
    answers: [
        { text: "Gradually absorb the behaviour of those around me until it feels natural." },
        { text: "Consciously study the expectations and adapt when it benefits me." },
        { text: "Find someone who can explain what is expected of me." },
        { text: "Continue behaving as I normally would." },
        { text: "Try to understand who holds influence and build relationships accordingly." },
        { text: "Keep a low profile until I feel comfortable." }
    ],
    relevant_characters: {
        "lian":             profile(5, "AFBCED"),
        "katharina":        profile(5, "BAECFD"),
        "leopold":          profile(4, "EBADFC"),
        "letessa":          profile(5, "CFABED"),
        "runa":             profile(4, "CAFBDE"),
        "tom":              profile(4, "ABFCED"),
        "sabuh":            profile(4, "AEBCFD"),
        "samir":            profile(5, "DEBACF"),
        "jyrdania":         profile(5, "EBACFD"),
        "evalia":           profile(4, "ABEDCF"),
        "lady-constantine": profile(4, "ABECFD"),
        "signe":            profile(4, "BAFDEC"),
        "marek":            profile(3, "ACBFED")
    }
},
{
    id: "costly-friendship",
    question: "A close friend asks for a favour that would cost you a considerable amount of money. You can afford it, but you would gain nothing from agreeing. What would you do?",
    answers: [
        { text: "Help them. I trust that they would do the same for me." },
        { text: "Help them if they genuinely need it, regardless of whether they could repay me." },
        { text: "Discuss the financial consequences and find a reasonable arrangement." },
        { text: "Offer a less expensive way of helping them." },
        { text: "Consider whether helping them would interfere with my long-term goals." },
        { text: "Decline. Friendship should not require significant financial sacrifices." }
    ],
    relevant_characters: {
        "asbjørn":      profile(5, "AEBCDF"),
        "leopold":      profile(5, "ABECDF"),
        "marek":        profile(5, "BADCEF"),
        "jyrdania":     profile(4, "EACDBF"),
        "gustaf":       profile(4, "CAEDBF"),
        "bartosh":      profile(5, "FECDAB"),
        "madam-purple": profile(4, "CEADBF"),
        "rahkan":       profile(4, "CAEBDF"),
        "tom":          profile(4, "DCEABF"),
        "greveson":     profile(3, "ABDFCE"),
        "letessa":      profile(3, "BADECF")
    }
},
{
    id: "irreplaceable-loss",
    question: "Which of the following would you find most difficult to sacrifice for someone you care about?",
    answers: [
        { text: "A considerable portion of my wealth." },
        { text: "The reputation and social standing I have spent years building." },
        { text: "My independence and ability to make my own decisions." },
        { text: "An opportunity to achieve something I have always dreamed of." },
        { text: "My personal principles and beliefs." },
        { text: "The security and stability of my everyday life." }
    ],
    relevant_characters: {
        "asbjørn":          profile(5, "DBECFA"),
        "jyrdania":         profile(5, "BDCAEF"),
        "lady-constantine": profile(5, "BDFECA"),
        "katharina":        profile(5, "CDEBFA"),
        "leopold":          profile(4, "CDBEFA"),
        "sabuh":            profile(4, "DBFECA"),
        "letessa":          profile(5, "FCEBDA"),
        "bartosh":          profile(5, "ABDFCE"),
        "signe":            profile(5, "CDBFEA"),
        "oscar":            profile(5, "EDCFBA"),
        "benjamin":         profile(4, "BADFCE"),
        "gustaf":           profile(4, "BEADFC")
    }
},
{
    id: "purpose-of-success",
    question: "Imagine you have spent years becoming successful. What would make all that effort truly worthwhile?",
    answers: [
        { text: "Being able to build a life with the person I love." },
        { text: "Having the influence to shape the world around me." },
        { text: "Knowing that nobody can take away my independence." },
        { text: "Being recognized as exceptional in my field." },
        { text: "Having the means to protect and provide for others." },
        { text: "Being able to enjoy all the comforts and opportunities that success brings." }
    ],
    relevant_characters: {
        "asbjørn":          profile(5, "ABFEDC"),
        "lady-constantine": profile(5, "ADBFEC"),
        "leopold":          profile(4, "BCDAEF"),
        "katharina":        profile(5, "CDBEAF"),
        "marek":            profile(5, "EACFDB"),
        "rahkan":           profile(5, "EBDFAC"),
        "sabuh":            profile(5, "DBFEAC"),
        "deliah":           profile(4, "DCBEFA"),
        "jyrdania":         profile(5, "BDFEAC"),
        "greveson":         profile(5, "FADEBC"),
        "signe":            profile(5, "CAFBDE"),
        "bartosh":          profile(4, "FCBDAE"),
        "benjamin":         profile(4, "BFDCEA")
    }
},
{
    id: "cost-of-kindness",
    question: "You could help someone in serious trouble, but doing so would put you at considerable personal risk. What determines your decision?",
    answers: [
        { text: "How desperately they need my help. I cannot abandon someone whose life depends on it." },
        { text: "Whether I can find a way to help without putting myself in unnecessary danger." },
        { text: "How important that person is to me personally." },
        { text: "Whether I am genuinely capable of improving their situation." },
        { text: "Whether helping them would jeopardize my other responsibilities." },
        { text: "Whether they knowingly put themselves in that situation." }
    ],
    relevant_characters: {
        "marek":     profile(5, "ADBCEF"),
        "rosalina":  profile(5, "CABDEF"),
        "katharina": profile(4, "BDACEF"),
        "lian":      profile(5, "DBCEAF"),
        "letessa":   profile(5, "CBEADF"),
        "runa":      profile(4, "ACBDEF"),
        "tom":       profile(5, "BADCEF"),
        "ræfna":     profile(4, "EDCBFA"),
        "sabuh":     profile(4, "ECDBAF"),
        "leopold":   profile(4, "CDBEAF"),
        "bartosh":   profile(4, "FEDBCA"),
        "oscar":     profile(4, "ADBECF")
    }
},
{
    id: "becoming-indispensable",
    question: "You find yourself in a position where you have very little authority. What would be your preferred way of improving your circumstances?",
    answers: [
        { text: "Make myself so useful that others cannot easily replace me." },
        { text: "Develop skills that would allow me to become independent." },
        { text: "Build relationships with people who have greater influence." },
        { text: "Earn the trust and appreciation of those responsible for me." },
        { text: "Look for opportunities to leave the situation entirely." },
        { text: "Focus on maintaining a comfortable and secure existence." }
    ],
    relevant_characters: {
        "marek":        profile(5, "ADBCFE"),
        "tom":          profile(5, "BAEFDC"),
        "katharina":    profile(5, "BEACDF"),
        "sabuh":        profile(5, "DCABFE"),
        "lian":         profile(5, "AFDBCE"),
        "letessa":      profile(5, "FDACBE"),
        "runa":         profile(4, "EFDBCA"),
        "signe":        profile(4, "FEBCAD"),
        "deliah":       profile(4, "ABDECF"),
        "asbjørn":      profile(4, "CABDEF"),
        "madam-purple": profile(4, "CBAEFD"),
        "jyrdania":     profile(4, "CADBEF")
    }
},
{
    id: "purpose-of-privilege",
    question: "You have earned privileges that most people in your position do not have. How would you prefer to use them?",
    answers: [
        { text: "Use my position to improve the lives of those around me." },
        { text: "Enjoy them. I have worked hard to earn them." },
        { text: "Use them to pursue even greater opportunities." },
        { text: "Protect them carefully so I do not lose what I have achieved." },
        { text: "Use them to become less dependent on others." },
        { text: "Share them with the few people who are especially important to me." }
    ],
    relevant_characters: {
        "marek":        profile(5, "AFEDCB"),
        "sabuh":        profile(5, "CBDFAE"),
        "katharina":    profile(5, "ECFADB"),
        "lian":         profile(5, "DFAECB"),
        "letessa":      profile(4, "DFABEC"),
        "tom":          profile(4, "EADFCB"),
        "rahkan":       profile(5, "ABCFDE"),
        "greveson":     profile(5, "BFCDAE"),
        "leopold":      profile(4, "CFBEAD"),
        "signe":        profile(5, "EBFDAC"),
        "asbjørn":      profile(4, "CFDABE"),
        "deliah":       profile(3, "CEBFAD")
    }
},{
    id: "undeserving-superior",
    question: "You work under someone who consistently makes poor decisions and fails to appreciate your abilities. What would you do?",
    answers: [
        { text: "Find a way to attract the attention of someone more worthy of my abilities." },
        { text: "Try harder to demonstrate my value to them." },
        { text: "Work toward a position where I no longer need a superior." },
        { text: "Accept the situation and focus on doing my work properly." },
        { text: "Challenge their decisions when I believe they are wrong." },
        { text: "Do what is necessary and invest my energy in my personal life." }
    ],
    relevant_characters: {
        "sabuh":     profile(5, "ABDEFC"),
        "katharina": profile(5, "CAEBFD"),
        "signe":     profile(5, "FCADBE"),
        "lian":      profile(5, "FADBCE"),
        "letessa":   profile(5, "DBFACE"),
        "torfinn":   profile(4, "EBDACF"),
        "ræfna":     profile(4, "DBAEFC"),
        "tom":       profile(4, "CAFBDE"),
        "deliah":    profile(4, "BCDAEF"),
        "runa":      profile(4, "BADFCE"),
        "marek":     profile(3, "BFADCE")
    }
},
{
    id: "worthy-recognition",
    question: "Whose recognition of your abilities would mean the most to you?",
    answers: [
        { text: "Someone exceptional whom I deeply admire." },
        { text: "Experts who truly understand the difficulty of what I have achieved." },
        { text: "The people I love and care about." },
        { text: "A large audience that can appreciate what makes me exceptional." },
        { text: "People who previously doubted my abilities." },
        { text: "My own recognition is ultimately the most important." }
    ],
    relevant_characters: {
        "sabuh":            profile(5, "ADBECF"),
        "deliah":           profile(5, "BDFEAC"),
        "torfinn":          profile(5, "BADEFC"),
        "ræfna":            profile(4, "ABEFCD"),
        "lady-constantine": profile(5, "ACDEBF"),
        "asbjørn":          profile(5, "CABDEF"),
        "katharina":        profile(4, "FEBCAD"),
        "leopold":          profile(4, "FBCAED"),
        "ørvad":            profile(5, "FBAECD"),
        "caroline":         profile(5, "BFCADE"),
        "marek":            profile(3, "CFBAED"),
        "signe":            profile(4, "CFABED")
    }
},
{
    id: "ideal-position",
    question: "Which of these positions would you find most fulfilling?",
    answers: [
        { text: "Being the indispensable companion of someone truly exceptional." },
        { text: "Being the person others look to for leadership and direction." },
        { text: "Being independently successful without answering to anyone." },
        { text: "Being a respected specialist whose abilities speak for themselves." },
        { text: "Having a secure position among people I trust." },
        { text: "Being free to pursue my personal interests without much responsibility." }
    ],
    relevant_characters: {
        "sabuh":        profile(5, "ADEBFC"),
        "katharina":    profile(5, "CDFBEA"),
        "leopold":      profile(5, "BCDFEA"),
        "deliah":       profile(5, "DCBEAF"),
        "letessa":      profile(5, "EAFDBC"),
        "lian":         profile(4, "EDFACB"),
        "signe":        profile(5, "FCEDAB"),
        "marek":        profile(4, "DEABCF"),
        "runa":         profile(4, "EFADCB"),
        "ørvad":        profile(5, "FDCBEA"),
        "caroline":     profile(4, "DCBFEA"),
        "asbjørn":      profile(4, "CBDAEF"),
        "madam-purple": profile(4, "CBFDEA")
    }
},
{
    id: "familiar-companion",
    question: "You have known someone for so long that you can almost always predict how they will respond. How does this affect your relationship?",
    answers: [
        { text: "I find it comforting. I can relax and be more honest around them." },
        { text: "I miss the excitement of discovering new things about them." },
        { text: "It makes them someone I can reliably depend on." },
        { text: "I appreciate them for our shared experiences rather than their unpredictability." },
        { text: "I would enjoy seeing whether I can still surprise them." },
        { text: "I would encourage them to try new things and develop as a person." }
    ],
    relevant_characters: {
        "leopold":  profile(5, "ACEDBF"),
        "asbjørn":  profile(5, "DACEFB"),
        "lian":     profile(5, "CADEFB"),
        "letessa":  profile(4, "ACDBFE"),
        "marek":    profile(4, "DACFEB"),
        "katharina":profile(4, "DEACFB"),
        "evalia":   profile(4, "DAFECB"),
        "signe":    profile(4, "ADFCEB"),
        "rosalina": profile(4, "EDAFBC"),
        "lilyana":  profile(4, "ADCEFB"),
        "ørvad":    profile(3, "BFECDA")
    }
},
{
    id: "continued-interest",
    question: "What makes someone remain interesting to you long after you have become familiar with them?",
    answers: [
        { text: "Their potential to accomplish or discover something unexpected." },
        { text: "The emotional connection we have developed." },
        { text: "The intellectual discussions we can have together." },
        { text: "The opportunities and experiences we can share." },
        { text: "Their ability to challenge my opinions and expectations." },
        { text: "The comfort and familiarity of their company." }
    ],
    relevant_characters: {
        "leopold":      profile(5, "ACEFBD"),
        "ørvad":        profile(5, "ACEDFB"),
        "asbjørn":      profile(5, "BFDACE"),
        "evalia":       profile(5, "CDBEFA"),
        "lian":         profile(4, "FBDCAE"),
        "letessa":      profile(4, "BFDCAE"),
        "signe":        profile(4, "BFCDAE"),
        "katharina":    profile(4, "ECDABF"),
        "madam-purple": profile(4, "ADCEBF"),
        "gustaf":       profile(4, "DACEBF"),
        "caroline":     profile(4, "CEADBF"),
        "greveson":     profile(3, "DFBACE")
    }
},
{
    id: "feeling-at-ease",
    question: "Under which circumstances do you feel most comfortable being completely yourself?",
    answers: [
        { text: "When I understand the people around me well enough to know how they will react." },
        { text: "When I am alone and do not have to consider anyone else's expectations." },
        { text: "When I know that someone will accept me regardless of what I say or do." },
        { text: "When I am occupied with something I genuinely enjoy." },
        { text: "When I have control over the situation." },
        { text: "When I am surrounded by people whose values and experiences resemble my own." }
    ],
    relevant_characters: {
        "leopold":          profile(5, "AEBCDF"),
        "lian":             profile(5, "ABCFED"),
        "asbjørn":          profile(5, "CAEFDB"),
        "signe":            profile(5, "CBDAFE"),
        "ørvad":            profile(5, "DBEACF"),
        "deliah":           profile(5, "DBCAEF"),
        "katharina":        profile(4, "BEDCAF"),
        "letessa":          profile(4, "CFADEB"),
        "sabuh":            profile(4, "FADCEB"),
        "samir":            profile(5, "FEADCB"),
        "lady-constantine": profile(4, "CFADBE"),
        "evalia":           profile(4, "CDFAEB"),
        "marek":            profile(4, "CFADBE"),
        "lilyana":          profile(4, "CBDAFE")
    }
},
// ==========================================
// Freedom and evolving ambition
// ==========================================

{
    id: "after-the-ultimate-goal",
    question: "After years of struggling toward a goal, you finally achieve everything you originally wanted. What comes next?",
    answers: [
        { text: "Pursue the unanswered questions I never had the opportunity to explore." },
        { text: "Enjoy the life I have worked so hard to obtain." },
        { text: "Set myself an even greater goal." },
        { text: "Help others overcome the struggles I experienced." },
        { text: "Protect what I have achieved and ensure I never lose it." },
        { text: "Reconsider what I truly want now that my circumstances have changed." }
    ],
    relevant_characters: {
        "katharina":    profile(5, "AFDCEB"),
        "leopold":      profile(5, "ACFEBD"),
        "ørvad":        profile(5, "ACFBDE"),
        "asbjørn":      profile(5, "BEFCDA"),
        "sabuh":        profile(4, "CEBFAD"),
        "deliah":       profile(5, "CFBAED"),
        "marek":        profile(5, "DBEFAC"),
        "letessa":      profile(4, "EBDFAC"),
        "signe":        profile(4, "BFEACD"),
        "oscar":        profile(4, "FDBEAC"),
        "benjamin":     profile(4, "CEABFD"),
        "greveson":     profile(4, "BFECDA")
    }
},
{
    id: "hidden-advantage",
    question: "You have secretly acquired enough influence that you no longer need to depend on someone who previously controlled your circumstances. How would you proceed?",
    answers: [
        { text: "Continue pretending to depend on them while using my new advantage discreetly." },
        { text: "Immediately make my independence known." },
        { text: "Negotiate a new relationship on more equal terms." },
        { text: "Keep the advantage hidden until I am certain it cannot be taken away." },
        { text: "Use my newfound influence to help others in similar circumstances." },
        { text: "Leave the situation behind and start a new life." }
    ],
    relevant_characters: {
        "katharina":    profile(5, "ADCEBF"),
        "leopold":      profile(5, "ADCBEF"),
        "lian":         profile(5, "DAFCEB"),
        "jyrdania":     profile(5, "ACDBEF"),
        "madam-purple": profile(5, "ADCFBE"),
        "asbjørn":      profile(4, "CDAEBF"),
        "sabuh":        profile(4, "CADBEF"),
        "tom":          profile(4, "DFACEB"),
        "signe":        profile(4, "FCDBAE"),
        "marek":        profile(4, "EADCFB"),
        "letessa":      profile(4, "DAECFB"),
        "deliah":       profile(3, "BCFDEA")
    }
},
{
    id: "changing-the-system",
    question: "You gain considerable influence within a system you previously considered unfair. What would you most want to do with it?",
    answers: [
        { text: "Change the system so others no longer experience the same injustices." },
        { text: "Use its existing structures to achieve my own objectives." },
        { text: "Understand why the system developed the way it did." },
        { text: "Make gradual improvements without destabilizing society." },
        { text: "Ensure that I can never again become a victim of the system." },
        { text: "Take control of the system and make it function according to my own judgment." }
    ],
    relevant_characters: {
        "katharina":    profile(5, "BFEACD"),
        "leopold":      profile(5, "FDCBEA"),
        "oscar":        profile(5, "ADCEBF"),
        "marek":        profile(5, "ADECBF"),
        "madam-purple": profile(4, "BEFDCA"),
        "jyrdania":     profile(4, "BDFECA"),
        "asbjørn":      profile(4, "BDFECA"),
        "lian":         profile(4, "EBDCAF"),
        "signe":        profile(4, "EBADCF"),
        "ræfna":        profile(4, "DCBFEA"),
        "tom":          profile(4, "EBADCF"),
        "caroline":     profile(3, "CDABEF")
    }
},
// ==========================================
// Resignation and cautious expectations
// ==========================================

{
    id: "rewarded-disobedience",
    question: "Someone repeatedly ignores rules you have always followed, yet receives better treatment and more opportunities than you. What do you think?",
    answers: [
        { text: "I wonder whether I have been approaching things incorrectly." },
        { text: "I worry that their good fortune will eventually turn against them." },
        { text: "I want to understand how they managed to get away with it." },
        { text: "I feel frustrated that my own efforts have gone unrewarded." },
        { text: "Life is unfair sometimes. There is little point dwelling on it." },
        { text: "I would try adopting their approach myself." }
    ],
    relevant_characters: {
        "letessa":         profile(5, "BEACDF"),
        "sabuh":           profile(5, "DCFAEB"),
        "katharina":       profile(5, "CFADEB"),
        "lian":            profile(5, "CBAEFD"),
        "runa":            profile(4, "AFCEBD"),
        "tom":             profile(4, "CFAEBD"),
        "deliah":          profile(4, "ACEDFB"),
        "torfinn":         profile(4, "DEBACF"),
        "ræfna":           profile(4, "BCEADF"),
        "lady-constantine":profile(4, "DABCEF"),
        "rosalina":        profile(3, "FCAEDB"),
        "lilyana":         profile(3, "CBAFDE")
    }
},
{
    id: "unexpected-generosity",
    question: "Someone in a position of authority unexpectedly offers you considerably more freedom and privileges than you are accustomed to. What is your immediate reaction?",
    answers: [
        { text: "I wonder what they expect from me in return." },
        { text: "I worry that accepting might eventually put me in a worse position." },
        { text: "I feel grateful that my efforts are finally being appreciated." },
        { text: "I immediately consider how I could make use of this opportunity." },
        { text: "I accept their kindness without questioning it too much." },
        { text: "I try to understand what has caused their attitude toward me to change." }
    ],
    relevant_characters: {
        "letessa":      profile(5, "BAFCDE"),
        "katharina":    profile(5, "DAFCBE"),
        "sabuh":        profile(5, "CDFAEB"),
        "lian":         profile(5, "FABDCE"),
        "runa":         profile(5, "ECDFAB"),
        "tom":          profile(4, "DAFCBE"),
        "marek":        profile(4, "DCAEFB"),
        "signe":        profile(4, "AFDBEC"),
        "asbjørn":      profile(4, "FADCEB"),
        "lilyana":      profile(4, "ECFBAD"),
        "rosalina":     profile(3, "EDCFAB"),
        "jyrdania":     profile(3, "AFDCBE")
    }
},
{
    id: "accepting-unfairness",
    question: "How do you generally come to terms with circumstances that are unfair but seem impossible to change?",
    answers: [
        { text: "Accept that the world is unfair and try to avoid making things worse." },
        { text: "Look for small opportunities to improve my circumstances." },
        { text: "Continue searching for a way to change them, regardless of how unlikely success seems." },
        { text: "Focus on helping those around me who are experiencing the same difficulties." },
        { text: "Find something personally meaningful that the circumstances cannot take away from me." },
        { text: "Learn how the system works and use it to my advantage." }
    ],
    relevant_characters: {
        "letessa":      profile(5, "ABEDFC"),
        "katharina":    profile(5, "FCBDEA"),
        "lian":         profile(5, "FBAEDC"),
        "marek":        profile(5, "DBFEAC"),
        "tom":          profile(5, "BFDEAC"),
        "runa":         profile(4, "BEDACF"),
        "sabuh":        profile(5, "FBEACD"),
        "signe":        profile(5, "EBFADC"),
        "deliah":       profile(4, "EBCFDA"),
        "oscar":        profile(5, "CDEBFA"),
        "ræfna":        profile(4, "AFBDEC"),
        "madam-purple": profile(4, "FBEADC")
    }
},
// ==========================================
// Defeat and personal accountability
// ==========================================

{
    id: "unexpected-defeat",
    question: "You lose a competition against someone you know is less experienced and technically skilled than you. They won fairly. What bothers you the most?",
    answers: [
        { text: "That I failed to recognize and address my own weakness." },
        { text: "That other people might now think less of my abilities." },
        { text: "That I do not yet understand exactly how they managed to win." },
        { text: "That all my hard work did not produce the result I deserved." },
        { text: "That I may have underestimated them simply because of their experience." },
        { text: "That I might not get another opportunity to demonstrate my abilities." }
    ],
    relevant_characters: {
        "deliah":          profile(5, "AFCEBD"),
        "sabuh":           profile(5, "BDFACE"),
        "torfinn":         profile(5, "BDAFCE"),
        "leopold":         profile(5, "CEAFBD"),
        "katharina":       profile(5, "CAEFDB"),
        "ørvad":           profile(4, "CEAFDB"),
        "caroline":        profile(4, "ECAFDB"),
        "asbjørn":         profile(4, "ACEBFD"),
        "ræfna":           profile(4, "AEBCFD"),
        "lady-constantine":profile(4, "BFDAEC"),
        "rosalina":        profile(3, "DFABEC"),
        "gustaf":          profile(3, "AECDFB")
    }
},
{
    id: "proving-yourself-again",
    question: "After suffering a surprising defeat, you are offered an immediate opportunity for a rematch. How would you respond?",
    answers: [
        { text: "Decline for now. I would rather wait until I have addressed the reason I lost." },
        { text: "Accept immediately. I want to prove that the first result was a fluke." },
        { text: "Accept if I believe the rematch offers something worth gaining." },
        { text: "Ask my opponent to explain how they managed to defeat me." },
        { text: "Decline. I have nothing to prove to anyone." },
        { text: "Consider whether another defeat could damage my reputation further." }
    ],
    relevant_characters: {
        "deliah":          profile(5, "ABFDCE"),
        "sabuh":           profile(5, "FBACDE"),
        "katharina":       profile(5, "CADBFE"),
        "leopold":         profile(5, "DCABFE"),
        "torfinn":         profile(5, "BAFCDE"),
        "asbjørn":         profile(4, "CFADBE"),
        "lian":            profile(4, "FAECDB"),
        "signe":           profile(4, "ECADFB"),
        "rosalina":        profile(4, "BCDAEF"),
        "gustaf":          profile(4, "CBADFE"),
        "samir":           profile(4, "BFCADE"),
        "greveson":        profile(3, "ECBFAD")
    }
},
{
    id: "choosing-your-strengths",
    question: "You possess several abilities that you have worked hard to develop. Which of them would you most want other people to see?",
    answers: [
        { text: "The abilities through which I can demonstrate undeniable competence." },
        { text: "The abilities that are most impressive and likely to earn admiration." },
        { text: "Only those that are useful for achieving my current objectives." },
        { text: "Those that allow me to help other people." },
        { text: "The abilities that express who I am as a person." },
        { text: "I would rather keep most of my abilities to myself." }
    ],
    relevant_characters: {
        "deliah":           profile(5, "AFCEBD"),
        "sabuh":            profile(5, "BACEDF"),
        "katharina":        profile(5, "CFADEB"),
        "leopold":          profile(5, "FCADEB"),
        "marek":            profile(5, "DACEFB"),
        "lian":             profile(4, "FCADBE"),
        "signe":            profile(4, "EFACDB"),
        "ørvad":            profile(4, "FCAEDB"),
        "lady-constantine": profile(4, "BEACDF"),
        "asbjørn":          profile(4, "CABEDF"),
        "evalia":           profile(4, "EADBCF"),
        "lilyana":          profile(3, "EFDBAC")
    }
},
// ==========================================
// Discretion and transactional loyalty
// ==========================================

{
    id: "price-of-a-secret",
    question: "You could make a considerable profit by revealing confidential information someone entrusted to you. They are unlikely to discover your involvement. What would determine your decision?",
    answers: [
        { text: "Whether I personally care about the person who entrusted me with it." },
        { text: "Whether the possible future consequences outweigh the immediate profit." },
        { text: "Whether keeping the information confidential was part of our agreement." },
        { text: "Whether revealing it could cause serious harm." },
        { text: "Whether the information is valuable enough to justify the betrayal." },
        { text: "Nothing. Information entrusted to me should remain confidential." }
    ],
    relevant_characters: {
        "madam-purple": profile(5, "BAECFD"),
        "asbjørn":      profile(5, "CAFBDE"),
        "bartosh":      profile(5, "EBCAFD"),
        "gustaf":       profile(5, "CFBADE"),
        "jyrdania":     profile(5, "BAECFD"),
        "leopold":      profile(4, "ABCFED"),
        "lian":         profile(5, "BADFCE"),
        "marek":        profile(4, "DFACBE"),
        "katharina":    profile(4, "DBACEF"),
        "rahkan":       profile(4, "BCAFDE"),
        "benjamin":     profile(4, "BCEAFD"),
        "oscar":        profile(4, "DFACBE")
    }
},
{
    id: "earned-loyalty",
    question: "What makes someone deserve your loyalty?",
    answers: [
        { text: "We have consistently looked after each other's interests." },
        { text: "I genuinely enjoy and value them as a person." },
        { text: "They have proven themselves worthy of my respect and admiration." },
        { text: "I have made a commitment to them and intend to honour it." },
        { text: "Remaining loyal is beneficial to my own circumstances." },
        { text: "They stood by me when doing so offered them no personal advantage." }
    ],
    relevant_characters: {
        "madam-purple": profile(5, "ABECDF"),
        "asbjørn":      profile(5, "BFDAEC"),
        "leopold":      profile(5, "BFCADE"),
        "sabuh":        profile(5, "CDAEBF"),
        "ræfna":        profile(5, "DCFAEB"),
        "jyrdania":     profile(5, "AECDBF"),
        "bartosh":      profile(4, "EACDBF"),
        "gustaf":       profile(4, "DABFCE"),
        "lian":         profile(4, "AFBDEC"),
        "marek":        profile(4, "FBDACE"),
        "katharina":    profile(4, "FBADEC"),
        "samir":        profile(4, "CBDAEF")
    }
},
{
    id: "long-term-consequences",
    question: "You are offered an opportunity that appears almost entirely safe, but you cannot predict what information other people might discover years from now. How would you assess it?",
    answers: [
        { text: "Consider how much damage the worst possible future discovery could cause." },
        { text: "Accept it if the immediate rewards are sufficiently attractive." },
        { text: "Avoid it if I cannot be reasonably certain of the long-term consequences." },
        { text: "Find a way to ensure I retain control over the relevant information." },
        { text: "Assess whether the opportunity is consistent with my principles." },
        { text: "Consider whether I could repair the damage if anything eventually went wrong." }
    ],
    relevant_characters: {
        "madam-purple": profile(5, "AFDBCE"),
        "jyrdania":     profile(5, "ADFCBE"),
        "asbjørn":      profile(5, "FACEDB"),
        "leopold":      profile(5, "DAFCEB"),
        "benjamin":     profile(5, "AFDBCE"),
        "gustaf":       profile(4, "CEAFDB"),
        "bartosh":      profile(5, "BFADEC"),
        "katharina":    profile(4, "DAFBEC"),
        "lian":         profile(4, "ACDFEB"),
        "letessa":      profile(4, "CAEDFB"),
        "oscar":        profile(4, "ECADFB"),
        "caroline":     profile(4, "CAEFDB")
    }
},
// ==========================================
// Moral consistency and acceptance
// ==========================================

{
    id: "personal-exception",
    question: "You have spent years opposing something because of the risks it poses to others. You suddenly discover that it could provide something you desperately want. How would you respond?",
    answers: [
        { text: "My personal circumstances do not change the risks that other people would face." },
        { text: "Investigate whether an exception could be made under carefully controlled conditions." },
        { text: "Reconsider whether my original opposition was entirely justified." },
        { text: "Accept the opportunity if I believe I can personally manage the risks." },
        { text: "Support further investigation privately while maintaining my public position." },
        { text: "Accept that some personal goals are worth taking extraordinary risks for." }
    ],
    relevant_characters: {
        "oscar":        profile(5, "ABCDFE"),
        "katharina":    profile(5, "DBFCEA"),
        "leopold":      profile(5, "DBCEFA"),
        "caroline":     profile(5, "BCADEF"),
        "benjamin":     profile(5, "BDCEFA"),
        "asbjørn":      profile(4, "BDFCAE"),
        "rahkan":       profile(4, "DBFCAE"),
        "madam-purple": profile(4, "EDBFCA"),
        "marek":        profile(4, "ABCDFE"),
        "jyrdania":     profile(4, "EDBFCA"),
        "ræfna":        profile(4, "ABDCFE"),
        "ørvad":        profile(4, "BCDFEA")
    }
},
{
    id: "letting-go-of-the-past",
    question: "Something deeply important to you has been lost, and you do not know whether it can ever be recovered. How do you move forward?",
    answers: [
        { text: "Accept the loss while remaining open to the possibility that things might change." },
        { text: "Continue searching until I have exhausted every possible opportunity." },
        { text: "Turn the loss into something meaningful that could benefit others." },
        { text: "Preserve what memories I can and focus on building a new life." },
        { text: "Avoid dwelling on something I have no power to change." },
        { text: "Seek enough influence or knowledge that I might eventually reverse the loss." }
    ],
    relevant_characters: {
        "oscar":        profile(5, "CADEBF"),
        "katharina":    profile(5, "FBADCE"),
        "letessa":      profile(5, "EADCBF"),
        "lian":         profile(5, "EDACBF"),
        "runa":         profile(4, "BDACEF"),
        "marek":        profile(5, "CDABEF"),
        "asbjørn":      profile(4, "FBCADE"),
        "leopold":      profile(4, "FBADCE"),
        "deliah":       profile(4, "DBEACF"),
        "ræfna":        profile(4, "EDCABF"),
        "signe":        profile(4, "DAECBF"),
        "rosalina":     profile(3, "BADFCE")
    }
},
{
    id: "loving-someone-who-changed",
    question: "Someone you once loved returns to your life after a long separation. Both of you have changed considerably. What would matter most to you?",
    answers: [
        { text: "Getting to know who they are now, without expecting our old relationship to resume." },
        { text: "Finding out whether we can rebuild what we once had." },
        { text: "Making sure they are happy and safe, regardless of our relationship." },
        { text: "Understanding everything they experienced while we were apart." },
        { text: "Discovering whether our present circumstances make a future together possible." },
        { text: "Appreciating our shared past while accepting that it may be better to move on." }
    ],
    relevant_characters: {
        "oscar":            profile(5, "ACFDEB"),
        "katharina":        profile(5, "DAFECB"),
        "asbjørn":          profile(5, "EBCADF"),
        "leopold":          profile(5, "DAECBF"),
        "signe":            profile(5, "AEFCBD"),
        "marek":            profile(5, "CABDFE"),
        "letessa":          profile(4, "BCADFE"),
        "lian":             profile(4, "FADCEB"),
        "lady-constantine": profile(5, "BECDAF"),
        "evalia":           profile(4, "AECDBF"),
        "runa":             profile(4, "BCADEF"),
        "greveson":         profile(3, "BEAFCD"),
        "lilyana":          profile(3, "CBADEF")
    }
},
];

function profile(relevancy, ranking) {
    return {
        relevancy: relevancy,
        ranking: ranking
    };
}


const round_1_profiles = {

    // ==========================================
    // Main protagonists
    // ==========================================

    "katharina": [
        "ACEDBF",
        "AFBDCE",
        "BDFCAE",
        "ECFABD",
        "AFDEBC",
        "FABDCE",
        "FABEDC",
        "AFDCEB"
    ],

    "leopold": [
        "CADFEB",
        "BFACDE",
        "DBEACF",
        "CDABEF",
        "BDECFA",
        "BFCADE",
        "ACFDBE",
        "DACFBE"
    ],

    // ==========================================
    // Ravnsund manor slaves
    // ==========================================

    "lian": [
        "BAECFD",
        "BFEACD",
        "CBFEDA",
        "EACFDB",
        "BECAFD",
        "BEFCDA",
        "AECDBF",
        "BAECDF"
    ],

    "letessa": [
        "EBFACD",
        "ECBAFD",
        "CFEABD",
        "EFACDB",
        "FBEACD",
        "ECBDFA",
        "CEDABF",
        "EBAFCD"
    ],

    "sabuh": [
        "DFBECA",
        "CBFEAD",
        "EABDCF",
        "ADBCEF",
        "CEBFDA",
        "DBACEF",
        "CBDAEF",
        "BCEADF"
    ],

    "deliah": [
        "DAFBEC",
        "DABCEF",
        "FCBDEA",
        "ADECFB",
        "EABFCD",
        "DBAFCE",
        "BFEACD",
        "CABEDF"
    ],

    "runa": [
        "EBFACD",
        "CEBADF",
        "CFAEBD",
        "EFADBC",
        "BFCEAD",
        "EBCDAF",
        "ECDABF",
        "EBACFD"
    ],

    "marek": [
        "EBFADC",
        "EDCBFA",
        "CAEFBD",
        "FEABDC",
        "FBAECD",
        "CAEDBF",
        "EDBFCA",
        "FEABCD"
    ],

    "tom": [
        "BEAFCD",
        "EBCADF",
        "FCBEAD",
        "EFABCD",
        "CBFEAD",
        "EBCDAF",
        "EDCAFB",
        "EBACFD"
    ],

    // ==========================================
    // Ravnsund manor management
    // ==========================================

    "asbjørn": [
        "DCFABE",
        "FBCADE",
        "ADEBCF",
        "BDACEF",
        "DECBFA",
        "FBCDAE",
        "DBCAFE",
        "CADBFE"
    ],

    "ræfna": [
        "FDBECA",
        "CBDFEA",
        "EBFCAD",
        "ADFBCE",
        "CEBDFA",
        "DBCAFE",
        "BACEDF",
        "BCEFAD"
    ],

    "torfinn": [
        "FDCBEA",
        "CBEFAD",
        "EBACFD",
        "ADFCBE",
        "CEBDAF",
        "DBCEAF",
        "ABCEDF",
        "CBDEFA"
    ],

    "signe": [
        "FDEBCA",
        "CBAEFD",
        "EACBDF",
        "AFDECB",
        "CEFBDA",
        "DCBEAF",
        "CBDAEF",
        "CBEDAF"
    ],

    // ==========================================
    // Imperial family
    // ==========================================

    "evalia": [
        "DEFCBA",
        "BFECAD",
        "AEBDCF",
        "DABECF",
        "CBEFDA",
        "BFCDAE",
        "CDEABF",
        "CBEADF"
    ],

    "rosalina": [
        "EADBCF",
        "DAEBCF",
        "ADCEBF",
        "EAFDCB",
        "AFBEDC",
        "ADCEFB",
        "FDCEBA",
        "BEACFD"
    ],

    "lilyana": [
        "EBAFCD",
        "EBACDF",
        "CAEFBD",
        "EFADCB",
        "BFEACD",
        "CEABDF",
        "FEDCAB",
        "EBACDF"
    ],

    // ==========================================
    // Nobility
    // ==========================================

    "rahkan": [
        "DBEFCA",
        "FCBDAE",
        "AEDBCF",
        "BDEACF",
        "BCEFDA",
        "CFBADE",
        "CDEAFB",
        "CABEFD"
    ],

    "jyrdania": [
        "DEFBCA",
        "FBECAD",
        "AEBDCF",
        "DBEAFC",
        "BCEDFA",
        "FBCEDA",
        "DCEAFB",
        "CEBADF"
    ],

    "greveson": [
        "DABECF",
        "DFABEC",
        "ADECBF",
        "EBDACF",
        "DEBCAF",
        "FADBCE",
        "DCEFBA",
        "CAEBFD"
    ],

    "lady-constantine": [
        "DEBFAC",
        "BEFCAD",
        "EADCBF",
        "DEABFC",
        "CBEFDA",
        "DBFCAE",
        "CDEBFA",
        "BCEADF"
    ],

    "samir": [
        "DAFEBC",
        "DFCBAE",
        "ADEBCF",
        "DBEACF",
        "CBEDAF",
        "AFDBCE",
        "FDCBEA",
        "CABEFD"
    ],

    // ==========================================
    // Merchants and other associates
    // ==========================================

    "madam-purple": [
        "DEBFCA",
        "BFECAD",
        "AEBCDF",
        "BDEAFC",
        "EBCDFA",
        "CFBEDA",
        "DCEABF",
        "CBEADF"
    ],

    "ørvad": [
        "CFADEB",
        "ABCFED",
        "DBFCEA",
        "CADFBE",
        "DEAFBC",
        "BCDEFA",
        "ABFECD",
        "DCAFBE"
    ],

    "gustaf": [
        "DCABEF",
        "FABDCE",
        "DAEBCF",
        "BDCAEF",
        "DEBCFA",
        "FBDACE",
        "FDCABE",
        "CADEBF"
    ],

    "bartosh": [
        "DBAFCE",
        "FCDBAE",
        "AEBDCF",
        "BEDACF",
        "EDBCFA",
        "FBDECA",
        "EDCFBA",
        "CABEFD"
    ],

    // ==========================================
    // Earth
    // ==========================================

    "oscar": [
        "EAFCBD",
        "DEBACF",
        "CBEAFD",
        "FEACDB",
        "FABECD",
        "ACDBEF",
        "AEDFBC",
        "FEABDC"
    ],

    "caroline": [
        "CFDAEB",
        "ABCEFD",
        "DBEACF",
        "CAFDBE",
        "DEAFBC",
        "CBDEFA",
        "ABFCED",
        "DFCAEB"
    ],

    "benjamin": [
        "DCFBEA",
        "FBCADE",
        "EADBCF",
        "BDCAFE",
        "DECBFA",
        "CFBDEA",
        "ABDECF",
        "CDABFE"
    ],

};


const quiz_result_cumulator = [

    // Main protagonists
    { name: "katharina", points: 0 },
    { name: "leopold", points: 0 },

    // Ravnsund manor slaves
    { name: "lian", points: 0 },
    { name: "letessa", points: 0 },
    { name: "sabuh", points: 0 },
    { name: "deliah", points: 0 },
    { name: "runa", points: 0 },
    { name: "marek", points: 0 },
    // { name: "eliza", points: 0 },
    { name: "tom", points: 0 },

    // Ravnsund manor management
    { name: "asbjørn", points: 0 },
    { name: "ræfna", points: 0 },
    { name: "torfinn", points: 0 },
    { name: "signe", points: 0 },

    // Imperial family
    { name: "evalia", points: 0 },
    { name: "rosalina", points: 0 },
    { name: "lilyana", points: 0 },

    // Nobility
    { name: "rahkan", points: 0 },
    { name: "jyrdania", points: 0 },
    // { name: "skowmose", points: 0 },
    { name: "greveson", points: 0 },
    // { name: "korran", points: 0 },
    { name: "lady-constantine", points: 0 },
    // { name: "baron-constantine", points: 0 },
    // { name: "saphira", points: 0 },
    { name: "samir", points: 0 },

    // Merchants and other associates
    { name: "madam-purple", points: 0 },
    { name: "ørvad", points: 0 },
    { name: "gustaf", points: 0 },
    { name: "bartosh", points: 0 },

    // Earth
    { name: "oscar", points: 0 },
    { name: "caroline", points: 0 },
    { name: "benjamin", points: 0 },
    // { name: "maja", points: 0 }
].map(character => ({
    ...character,
    round_points: 0,
    eliminated: false
}));

function initRound1Points() {
    const letters = "ABCDEF";
    const weights = [3, 2, 1, 0, -1, -2];

    quiz_round_1.forEach((question, question_index) => {

        question.answers.forEach((answer, answer_index) => {

            answer.points = {};

            const letter = letters[answer_index];

            for (const [character, profile] of Object.entries(round_1_profiles)) {

                const ranking = profile[question_index];
                const rank = ranking.indexOf(letter);

                answer.points[character] = weights[rank];
            }
        });
    });
}
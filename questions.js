/**
 * ============================================================================
 * BANK SOAL LENGKAP TOEFL® PBT PREDICTION TEST (140 SOAL)
 * UNIVERSAL LONDON ENGLISH SCHOOL (ULES) — PALOPO
 * ============================================================================
 * Struktur:
 * 1. LISTENING_AUDIO_GROUPS : 8 segmen audio Google Drive (Questions 1–50)
 * 2. READING_PASSAGES       : 5 teks bacaan akademis (Questions 1–50)
 * 3. TOEFL_QUESTIONS        : 140 soal (50 Listening, 40 Structure, 50 Reading)
 *                             lengkap dengan opsi A-D & kunci jawaban terverifikasi.
 */

const LISTENING_AUDIO_GROUPS = [
  {
    id: "part_a_1_10",
    part: "Part A",
    range: [1, 10],
    title: "Part A: Short Conversations (Questions 1–10)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1WQk-vw9TIZS-Q_0Txgm5GdEU-WdZXNTq",
    drivePreviewUrl: "https://drive.google.com/file/d/1WQk-vw9TIZS-Q_0Txgm5GdEU-WdZXNTq/preview",
    directions: "Each item in this part consists of a brief conversation involving two speakers. Following each conversation, a third voice will ask a question. Read the four answer choices and select (A), (B), (C), or (D) that best answers the question."
  },
  {
    id: "part_a_11_20",
    part: "Part A",
    range: [11, 20],
    title: "Part A: Short Conversations (Questions 11–20)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1z-D7VwVoK3M51JCf0P94P5ytiAmR4p0N",
    drivePreviewUrl: "https://drive.google.com/file/d/1z-D7VwVoK3M51JCf0P94P5ytiAmR4p0N/preview",
    directions: "Continue listening to the short conversations for Questions 11 to 20."
  },
  {
    id: "part_a_21_30",
    part: "Part A",
    range: [21, 30],
    title: "Part A: Short Conversations (Questions 21–30)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1b3hnT6417jZ3_4L6BFf9yXmzB3o8Cj0u",
    drivePreviewUrl: "https://drive.google.com/file/d/1b3hnT6417jZ3_4L6BFf9yXmzB3o8Cj0u/preview",
    directions: "Continue listening to the short conversations for Questions 21 to 30."
  },
  {
    id: "part_b_31_34",
    part: "Part B",
    range: [31, 34],
    title: "Part B: Longer Conversation 1 (Questions 31–34)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1M347DAGC9Gl2XqPKpx_m74z51rcTUu8t",
    drivePreviewUrl: "https://drive.google.com/file/d/1M347DAGC9Gl2XqPKpx_m74z51rcTUu8t/preview",
    directions: "In this part of the test, you will hear longer conversations. After each conversation, you will hear several questions. Read the four possible answers and choose the best answer."
  },
  {
    id: "part_b_35_38",
    part: "Part B",
    range: [35, 38],
    title: "Part B: Longer Conversation 2 (Questions 35–38)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1Elnw-lzY3svw7YEeO60cKWQdh6pCusL8",
    drivePreviewUrl: "https://drive.google.com/file/d/1Elnw-lzY3svw7YEeO60cKWQdh6pCusL8/preview",
    directions: "Listen to the second longer conversation and answer Questions 35 to 38."
  },
  {
    id: "part_c_39_42",
    part: "Part C",
    range: [39, 42],
    title: "Part C: Academic Talk 1 (Questions 39–42)",
    audioUrl: "https://drive.google.com/uc?export=download&id=17uIBNcBDHTqx8qwvvy50ozLNpK_HVzIU",
    drivePreviewUrl: "https://drive.google.com/file/d/17uIBNcBDHTqx8qwvvy50ozLNpK_HVzIU/preview",
    directions: "In Part C of this section, you will hear several talks. After each talk, you will hear some questions. Read the four possible answers and choose the best answer."
  },
  {
    id: "part_c_43_46",
    part: "Part C",
    range: [43, 46],
    title: "Part C: Academic Talk 2 (Questions 43–46)",
    audioUrl: "https://drive.google.com/uc?export=download&id=13GozvgTzCKtIPf93O29yjmWP-sZFwhBp",
    drivePreviewUrl: "https://drive.google.com/file/d/13GozvgTzCKtIPf93O29yjmWP-sZFwhBp/preview",
    directions: "Listen to the second talk and answer Questions 43 to 46."
  },
  {
    id: "part_c_47_50",
    part: "Part C",
    range: [47, 50],
    title: "Part C: Academic Talk 3 (Questions 47–50)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1R-cSujZxCBSEYnd4XWvybd-9T-IwgqYh",
    drivePreviewUrl: "https://drive.google.com/file/d/1R-cSujZxCBSEYnd4XWvybd-9T-IwgqYh/preview",
    directions: "Listen to the final radio announcement and answer Questions 47 to 50."
  }
];

const READING_PASSAGES = [
  {
    id: "passage_1",
    range: [1, 11],
    title: "Passage 1 (Questions 1–11) — The Life Cycle of the Sun",
    text: `The Sun today is a yellow dwarf star. It is fueled by thermonuclear reactions near its center that convert hydrogen to helium. The Sun has existed in its present state for about 4 billion, 600 million years and is thousands of times larger than the Earth.\n\nBy studying other stars, astronomers can predict what the rest of the Sun's life will be like. About 5 billion years from now, the core of the Sun will shrink and become hotter. The surface temperature will fall. The higher temperature of the center will increase the rate of thermonuclear reactions. The outer regions of the Sun will expand approximately 35 million miles, about the distance to Mercury, which is the closest planet to the Sun. The Sun will then be a red giant star. Temperatures on the Earth will become too hot for life to exist.\n\nOnce the Sun has used up its thermonuclear energy as a red giant, it will begin to shrink. After it shrinks to the size of the Earth, it will become a white dwarf star. The Sun may throw off huge amounts of gases in violent eruptions called nova explosions as it changes from a red giant to a white dwarf.\n\nAfter billions of years as a white dwarf, the Sun will have used up all its fuel and will have lost its heat. Such a star is called a black dwarf. After the Sun has become a black dwarf, the Earth will be dark and cold. If any atmosphere remains there, it will have frozen onto the Earth's surface.`
  },
  {
    id: "passage_2",
    range: [12, 23],
    title: "Passage 2 (Questions 12–23) — The Erie Canal",
    text: `It is said that George Washington was one of the first to realize how important the building of canals would be to the nation's development. In fact, before he became President, he headed the first company in the United States to build a canal which was to connect the Ohio and Potomac rivers. It was never completed, but it showed the nation the feasibility of canals. As the country expanded westward, settlers in western New York, Pennsylvania, and Ohio needed a means to ship goods. Canals linking natural waterways seemed to offer an effective solution.\n\nIn 1791 engineers commissioned by the state of New York investigated the possibility of a canal between Albany on the Hudson River and Buffalo on Lake Erie, which would link the Great Lakes area with the Atlantic seacoast. It would avoid the mountains that served as a barrier to canals from the Delaware and Potomac rivers.\n\nThe first attempt to dig the canal, to be called the Erie Canal, was made by private companies, but only a comparatively small portion was built before the project was halted for lack of funds. The cost of the project was an estimated five million dollars, an enormous amount for those days. There was some on-again-off-again Federal funding, but the War of 1812 put an end to this. In 1817 DeWitt Clinton was elected Governor of New York and persuaded the state to finance and build the canal. It was completed in 1825, costing two million dollars more than expected.\n\nThe canal rapidly lived up to its sponsors' faith, quickly paying for itself through tolls. It was far more economical than any other form of transportation at the time. It permitted trade between the Great Lakes region and East Coast, robbing the Mississippi River of much of its traffic. It allowed New York to supplant Boston, Philadelphia, and other Eastern cities as the chief center of both domestic and foreign commerce. Cities sprang up along the canal. It also contributed in a number of ways to the North's victory over the South in the Civil War.\n\nAn expansion of the canal was planned in 1849. Increased traffic would undoubtedly have warranted its construction had it not been for the development of the railroads.`
  },
  {
    id: "passage_3",
    range: [24, 33],
    title: "Passage 3 (Questions 24–33) — Distress Signals of Trees",
    text: `It's a sound you will probably never hear, a sickened tree sending out a distress signal. But a group of scientists has heard the cries, and they think some insects also hear the trees and are drawn to them like vultures to a dying animal.\n\nResearchers with the U.S. Department of Agriculture's Forest Service fastened sensors to the bark of parched trees and clearly heard distress calls. According to one of the scientists, most drought-stricken trees transmit their plight in the 50- to 500-kilohertz range. (The unaided human ear can detect no more than 20 kilohertz.) Red oak, maple, white pine, and birch all make slightly different sounds in the form of vibrations at the surface of the wood.\n\nThe scientists think that the vibrations are created when the water columns inside tubes that run the length of the tree break, a result of too little water flowing through them. These fractured columns send out distinctive vibration patterns. Because some insects communicate at ultrasonic frequencies, they may pick up the trees' vibrations and attack the weakened trees. Researchers are now running tests with potted trees that have been deprived of water to see if the sound is what attracts the insects. "Water-stressed trees also smell differently from other trees, and they experience thermal changes, so insects could be responding to something other than sound," one scientist said.`
  },
  {
    id: "passage_4",
    range: [34, 41],
    title: "Passage 4 (Questions 34–41) — Analogy and Homology",
    text: `The concepts of analogy and homology are probably easier to exemplify than to define. When different species are structurally compared, certain features can be described as either analogous or homologous. For example, flight requires certain rigid aeronautical principles of design, yet birds, bats, and insects have all conquered the air. The wings of all three types of animals derive from different embryological structures, but they perform the same functions. In this case, the flight organs of these creatures can be said to be analogous. In contrast, features that arise from the same structures in the embryo but are used in different functions are said to be homologous. The pectoral fins of a fish, the wings of a bird, and the forelimbs of a mammal are all homologous structures. They are genetically related in the sense that both the forelimb and the wing evolved from the fin.`
  },
  {
    id: "passage_5",
    range: [42, 50],
    title: "Passage 5 (Questions 42–50) — Charlie Chaplin's Modern Times",
    text: `Probably the most famous film commenting on twentieth century technology is Modern Times, made in 1936. Charlie Chaplin was motivated to make the film by a reporter who, while interviewing him, happened to describe working conditions in industrial Detroit. Chaplin was told that healthy young farm boys were lured to the city to work on automotive assembly lines. Within four or five years, these young men's health was destroyed by the stress of work in the factories.\n\nThe film opens with a shot of a mass of sheep making their way down a crowded ramp. Abruptly the scene shifts to a scene of factory workers jostling one another on their way to a factory. However, the rather bitter note of criticism in the implied comparison is not sustained. It is replaced by a gentler note of satire. Chaplin prefers to entertain rather than lecture.\n\nScenes of factory interiors account for only about one-third of the footage of Modern Times, but they contain some of the most pointed social commentary as well as the most comic situations. No one who has seen the film can ever forget Chaplin vainly trying to keep pace with the fast-moving conveyor belt, almost losing his mind in the process. Another popular scene involves an automatic feeding machine brought to the assembly line so that workers need not interrupt their labor to eat. The feeding machine malfunctions, hurling food at Chaplin, who is strapped into his position on the assembly line and cannot escape. This serves to illustrate people's utter helplessness in the face of machines that are meant to serve their basic needs.\n\nClearly, Modern Times has its faults, but it remains the best film treating technology within a social context. It does not offer a radical social message, but it does accurately reflect the sentiments of many who feel they are victims of an over-mechanized world.`
  }
];

const TOEFL_QUESTIONS = {
  // ==========================================================================
  // SECTION 1: LISTENING COMPREHENSION (50 QUESTIONS)
  // ==========================================================================
  listening: [
    // --- Part A (1-10) ---
    {
      number: 1,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She has an appointment.",
        B: "Her problem is complicated.",
        C: "She must live somewhere else.",
        D: "Her apartment isn't far away."
      },
      answer: "C"
    },
    {
      number: 2,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She can use his phone if she wants.",
        B: "There's no charge for phone calls.",
        C: "His phone is out of order.",
        D: "She can call him later if she likes."
      },
      answer: "A"
    },
    {
      number: 3,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He couldn't find it.",
        B: "It was too hard to solve.",
        C: "It was simpler than he'd thought.",
        D: "He solved it even though it was hard."
      },
      answer: "B"
    },
    {
      number: 4,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He cleaned up after cooking.",
        B: "He forgot to put the pots and pans away.",
        C: "He was out in a terrible storm.",
        D: "He put some plants in the kitchen."
      },
      answer: "A"
    },
    {
      number: 5,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He studied forestry in school.",
        B: "He worked in a forest.",
        C: "He has a lot of books about trees.",
        D: "His father taught him."
      },
      answer: "D"
    },
    {
      number: 6,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "How many pages he must write.",
        B: "What Professor Barclay discussed.",
        C: "How long the class lasted.",
        D: "When the paper is due."
      },
      answer: "D"
    },
    {
      number: 7,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She doesn't like any music except classical.",
        B: "There is some classical music she doesn't like.",
        C: "She likes classical music, but she can't play it.",
        D: "Classical music doesn't interest her at all."
      },
      answer: "B"
    },
    {
      number: 8,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He was too busy to take it.",
        B: "He did well on it.",
        C: "He left some questions unanswered on it.",
        D: "He took it twice."
      },
      answer: "C"
    },
    {
      number: 9,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Breaking the glass.",
        B: "Warming the lid.",
        C: "Hitting the lid.",
        D: "Filling the jar."
      },
      answer: "B"
    },
    {
      number: 10,
      part: "Part A",
      audioGroupId: "part_a_1_10",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "It was too expensive.",
        B: "She bought it at the shop next door.",
        C: "It was given to her as a gift.",
        D: "She paid very little for it."
      },
      answer: "D"
    },

    // --- Part A (11-20) ---
    {
      number: 11,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She doesn't want to discuss the traffic.",
        B: "She didn't have to go downtown today.",
        C: "She was in the traffic herself.",
        D: "She thinks the traffic was better today."
      },
      answer: "C"
    },
    {
      number: 12,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "The classes aren't interesting.",
        B: "Classes have been canceled.",
        C: "The weather is pleasant.",
        D: "It isn't very sunny today."
      },
      answer: "C"
    },
    {
      number: 13,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Gary doesn't need an audio player.",
        B: "She wants her audio player back.",
        C: "She's glad Gary is finally here.",
        D: "Gary can keep her audio player."
      },
      answer: "D"
    },
    {
      number: 14,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Stay inside and read it.",
        B: "Look in it for advertisements for umbrellas.",
        C: "Cover her head with it.",
        D: "Throw it away."
      },
      answer: "C"
    },
    {
      number: 15,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She originally supported Margaret.",
        B: "She can no longer support Ed.",
        C: "Ed has dropped out of the race.",
        D: "She's not interested in the election."
      },
      answer: "A"
    },
    {
      number: 16,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She and her brother painted the apartment.",
        B: "Her brother owes her some money.",
        C: "Her brother painted the apartment by himself.",
        D: "She painted her brother's apartment."
      },
      answer: "A"
    },
    {
      number: 17,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Give him a map.",
        B: "Cut his hair for him.",
        C: "Drive him to the lake.",
        D: "Show him another route."
      },
      answer: "D"
    },
    {
      number: 18,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Hanging it.",
        B: "Buying it.",
        C: "Painting it.",
        D: "Framing it."
      },
      answer: "A"
    },
    {
      number: 19,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Borrow Stephanie's computer.",
        B: "Buy her own computer.",
        C: "Save some money.",
        D: "Stay home and complete her assignment."
      },
      answer: "B"
    },
    {
      number: 20,
      part: "Part A",
      audioGroupId: "part_a_11_20",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He doesn't need to practice anymore.",
        B: "His team has won a lot of games.",
        C: "He doesn't want to play volleyball.",
        D: "His team needs to improve."
      },
      answer: "D"
    },

    // --- Part A (21-30) ---
    {
      number: 21,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She seems to be feeling better.",
        B: "She has quite an imagination.",
        C: "She takes beautiful pictures.",
        D: "She's too sick to go out."
      },
      answer: "A"
    },
    {
      number: 22,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Lou has been here once before.",
        B: "They'll start when Lou arrives.",
        C: "Lou has already started.",
        D: "Everyone is getting hungry."
      },
      answer: "B"
    },
    {
      number: 23,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She thinks they're reasonably priced.",
        B: "She doesn't like them at all.",
        C: "She'd buy them if she had enough money.",
        D: "She doesn't need them, but she still likes them."
      },
      answer: "B"
    },
    {
      number: 24,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "To improve his game quickly.",
        B: "To take more lessons.",
        C: "To train with a professional.",
        D: "To teach people to play tennis."
      },
      answer: "A"
    },
    {
      number: 25,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Wrap the present.",
        B: "Play a game.",
        C: "Point out a problem.",
        D: "End the discussion."
      },
      answer: "D"
    },
    {
      number: 26,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He wants to buy some books.",
        B: "Two of the books are the same.",
        C: "He needs some matches.",
        D: "The couple is a good match."
      },
      answer: "C"
    },
    {
      number: 27,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Neither street goes downtown.",
        B: "California Street is better than Oak Street.",
        C: "There's not enough time to go downtown.",
        D: "He can take either street."
      },
      answer: "D"
    },
    {
      number: 28,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "It was hard to hear.",
        B: "It wasn't true.",
        C: "It was surprising.",
        D: "It wasn't very interesting."
      },
      answer: "C"
    },
    {
      number: 29,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "The handle on the suitcase is broken.",
        B: "His hands are already full.",
        C: "The luggage is too heavy for him.",
        D: "He'll be happy to help."
      },
      answer: "B"
    },
    {
      number: 30,
      part: "Part A",
      audioGroupId: "part_a_21_30",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "She had to prepare for an exam.",
        B: "She'd passed the physics test.",
        C: "She was going camping.",
        D: "She'd dropped the physics class."
      },
      answer: "A"
    },

    // --- Part B (31-38) ---
    {
      number: 31,
      part: "Part B",
      audioGroupId: "part_b_31_34",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "They are both studying social anthropology.",
        B: "Both of them are going to the museum on Saturday.",
        C: "They both have the same teacher.",
        D: "Both of them have studied anthropology before."
      },
      answer: "C"
    },
    {
      number: 32,
      part: "Part B",
      audioGroupId: "part_b_31_34",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "In the morning.",
        B: "In the afternoon.",
        C: "In the evening.",
        D: "Only on Saturdays."
      },
      answer: "B"
    },
    {
      number: 33,
      part: "Part B",
      audioGroupId: "part_b_31_34",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Relationships between parents and children.",
        B: "The tools used by ancient people.",
        C: "Leadership in contemporary society.",
        D: "Marriage customs."
      },
      answer: "B"
    },
    {
      number: 34,
      part: "Part B",
      audioGroupId: "part_b_31_34",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He found it uninteresting.",
        B: "He found it useful.",
        C: "He found it fascinating.",
        D: "He found it difficult."
      },
      answer: "A"
    },
    {
      number: 35,
      part: "Part B",
      audioGroupId: "part_b_35_38",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "At a university.",
        B: "At a television station.",
        C: "At a newspaper office.",
        D: "At a hospital."
      },
      answer: "B"
    },
    {
      number: 36,
      part: "Part B",
      audioGroupId: "part_b_35_38",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "He needs a well-paying position.",
        B: "He was told to by a professor.",
        C: "He wants the experience.",
        D: "He recently lost another job."
      },
      answer: "C"
    },
    {
      number: 37,
      part: "Part B",
      audioGroupId: "part_b_35_38",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Drama.",
        B: "Journalism.",
        C: "Telecommunications.",
        D: "History."
      },
      answer: "B"
    },
    {
      number: 38,
      part: "Part B",
      audioGroupId: "part_b_35_38",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Talk to Ms. Wagner immediately on the phone.",
        B: "Go to the studio to fill out an application form.",
        C: "Mail his resume to the station.",
        D: "Apply for a paid position instead."
      },
      answer: "B"
    },

    // --- Part C (39-50) ---
    {
      number: 39,
      part: "Part C",
      audioGroupId: "part_c_39_42",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "A football game.",
        B: "Jet transportation.",
        C: "The Hindenburg disaster.",
        D: "Lighter-than-air craft."
      },
      answer: "D"
    },
    {
      number: 40,
      part: "Part C",
      audioGroupId: "part_c_39_42",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Early twentieth century airships.",
        B: "Blimps.",
        C: "Jet aircraft.",
        D: "Modern airships."
      },
      answer: "B"
    },
    {
      number: 41,
      part: "Part C",
      audioGroupId: "part_c_39_42",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "The age of zeppelins ended in disaster there.",
        B: "It was there that the first blimp was designed.",
        C: "Helium was first substituted for hydrogen there.",
        D: "It was there that the last zeppelin was built."
      },
      answer: "A"
    },
    {
      number: 42,
      part: "Part C",
      audioGroupId: "part_c_39_42",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "They would be safer.",
        B: "They would use less fuel.",
        C: "They would be faster.",
        D: "They could fly higher."
      },
      answer: "B"
    },
    {
      number: 43,
      part: "Part C",
      audioGroupId: "part_c_43_46",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "How clocks are repaired.",
        B: "The history and practice of daylight saving time.",
        C: "Benjamin Franklin's scientific inventions.",
        D: "Energy conservation during World War II."
      },
      answer: "B"
    },
    {
      number: 44,
      part: "Part C",
      audioGroupId: "part_c_43_46",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "In the spring.",
        B: "In the summer.",
        C: "In the fall.",
        D: "In the winter."
      },
      answer: "C"
    },
    {
      number: 45,
      part: "Part C",
      audioGroupId: "part_c_43_46",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "As confusing.",
        B: "As innovative.",
        C: "As amusing.",
        D: "As wasteful."
      },
      answer: "C"
    },
    {
      number: 46,
      part: "Part C",
      audioGroupId: "part_c_43_46",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "To standardize daylight saving time.",
        B: "To establish year-round daylight saving time.",
        C: "To abolish daylight saving time.",
        D: "To shorten daylight saving time."
      },
      answer: "A"
    },
    {
      number: 47,
      part: "Part C",
      audioGroupId: "part_c_47_50",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "A program the city is starting.",
        B: "The uses of recycled materials.",
        C: "A proposed schedule.",
        D: "A recent newspaper article."
      },
      answer: "A"
    },
    {
      number: 48,
      part: "Part C",
      audioGroupId: "part_c_47_50",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Newspapers.",
        B: "Aluminum cans.",
        C: "Plastic bottles.",
        D: "Glass containers."
      },
      answer: "C"
    },
    {
      number: 49,
      part: "Part C",
      audioGroupId: "part_c_47_50",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "The north.",
        B: "The east.",
        C: "The south.",
        D: "The central."
      },
      answer: "D"
    },
    {
      number: 50,
      part: "Part C",
      audioGroupId: "part_c_47_50",
      prompt: "Listen to the audio and select the best answer.",
      options: {
        A: "Look in the local newspaper.",
        B: "Keep listening to the radio.",
        C: "Stop by the recycling center.",
        D: "Call the radio station."
      },
      answer: "A"
    }
  ],

  // ==========================================================================
  // SECTION 2: STRUCTURE AND WRITTEN EXPRESSION (40 QUESTIONS)
  // ==========================================================================
  structure: [
    // --- Part A: Incomplete Sentences (1-15) ---
    {
      number: 1,
      part: "Part A",
      prompt: "___________ team sports require cooperation.",
      options: {
        A: "Of all",
        B: "They are",
        C: "All",
        D: "Why are all"
      },
      answer: "C"
    },
    {
      number: 2,
      part: "Part A",
      prompt: "Anyone who has ever pulled weeds from a garden ___________ roots firmly anchor plants to the soil.",
      options: {
        A: "is well aware of",
        B: "is well aware that",
        C: "well aware",
        D: "well aware that"
      },
      answer: "B"
    },
    {
      number: 3,
      part: "Part A",
      prompt: "Centuries of erosion have exposed ___________ rock surfaces in the Painted Desert of northern Arizona.",
      options: {
        A: "in colors of the rainbow",
        B: "colored like a rainbow",
        C: "rainbow-colored",
        D: "a rainbow's coloring"
      },
      answer: "C"
    },
    {
      number: 4,
      part: "Part A",
      prompt: "The higher the temperature of a molecule, ___________.",
      options: {
        A: "the more energy it has",
        B: "than it has more energy",
        C: "more energy has it",
        D: "it has more energy"
      },
      answer: "A"
    },
    {
      number: 5,
      part: "Part A",
      prompt: "Frontier surgeon Ephraim MacDonald had to perform operations ___________ anesthesia.",
      options: {
        A: "no",
        B: "not having",
        C: "without",
        D: "there wasn't"
      },
      answer: "C"
    },
    {
      number: 6,
      part: "Part A",
      prompt: "___________ young, chimpanzees are easily trained.",
      options: {
        A: "When are",
        B: "When",
        C: "They are",
        D: "When they"
      },
      answer: "B"
    },
    {
      number: 7,
      part: "Part A",
      prompt: "A person of ___________ age may suffer from defects of vision.",
      options: {
        A: "every",
        B: "some",
        C: "certain",
        D: "any"
      },
      answer: "D"
    },
    {
      number: 8,
      part: "Part A",
      prompt: "___________ have settled, one of their first concerns has been to locate an adequate water supply.",
      options: {
        A: "Wherever people",
        B: "There are people who",
        C: "Whether people",
        D: "People"
      },
      answer: "A"
    },
    {
      number: 9,
      part: "Part A",
      prompt: "If a bar magnet is ___________, the two pieces form two complete magnets, each with a north and south pole.",
      options: {
        A: "broken",
        B: "broke",
        C: "breaking",
        D: "break"
      },
      answer: "A"
    },
    {
      number: 10,
      part: "Part A",
      prompt: "The type of plant and animal life living in and around a pond depends on the soil of the pond, ___________, and the pond's location.",
      options: {
        A: "what the quality of the water is",
        B: "how is the water quality",
        C: "the quality of the water",
        D: "what is the water quality"
      },
      answer: "C"
    },
    {
      number: 11,
      part: "Part A",
      prompt: "Clifford Holland, ___________ civil engineer, was in charge of the construction of the first tunnel under the Hudson River.",
      options: {
        A: "he was a",
        B: "a",
        C: "being a",
        D: "who, as a"
      },
      answer: "B"
    },
    {
      number: 12,
      part: "Part A",
      prompt: "___________ parrots are native to tropical regions is untrue.",
      options: {
        A: "That all",
        B: "All",
        C: "Why all",
        D: "Since all"
      },
      answer: "A"
    },
    {
      number: 13,
      part: "Part A",
      prompt: "A major concern among archaeologists today is the preservation of archaeological sites, ___________ are threatened by development.",
      options: {
        A: "of which many",
        B: "many of them",
        C: "which many",
        D: "many of which"
      },
      answer: "D"
    },
    {
      number: 14,
      part: "Part A",
      prompt: "In 1775 Daniel Boone opened the Wilderness Trail and made ___________ the first settlements in Kentucky.",
      options: {
        A: "possibly it was",
        B: "as possible",
        C: "possible",
        D: "it possible"
      },
      answer: "C"
    },
    {
      number: 15,
      part: "Part A",
      prompt: "Rarely ___________ seen far from water.",
      options: {
        A: "spotted turtles",
        B: "spotted turtles are",
        C: "have spotted turtles",
        D: "are spotted turtles"
      },
      answer: "D"
    },

    // --- Part B: Written Expression / Error Identification (16-40) ---
    {
      number: 16,
      part: "Part B",
      prompt: "Ceramics can be <u>harder</u> (A), <u>light</u> (B), and more <u>resistant</u> (C) to <u>heat than</u> (D) metals.",
      options: {
        A: "harder",
        B: "light",
        C: "resistant",
        D: "heat than"
      },
      answer: "B"
    },
    {
      number: 17,
      part: "Part B",
      prompt: "Not everyone <u>realizes</u> (A) that the <u>most largest</u> (B) organ of the <u>human</u> (C) body is the <u>skin</u> (D).",
      options: {
        A: "realizes",
        B: "most largest",
        C: "human",
        D: "skin"
      },
      answer: "B"
    },
    {
      number: 18,
      part: "Part B",
      prompt: "Mold is <u>extremely</u> (A) <u>destruction</u> (B) to <u>books</u> (C) in a <u>library</u> (D).",
      options: {
        A: "extremely",
        B: "destruction",
        C: "books",
        D: "library"
      },
      answer: "B"
    },
    {
      number: 19,
      part: "Part B",
      prompt: "Sidney Lanier <u>achieved</u> (A) fame <u>both</u> (B) as a <u>poet</u> (C) <u>or</u> (D) as a symphony musician.",
      options: {
        A: "achieved",
        B: "both",
        C: "poet",
        D: "or"
      },
      answer: "D"
    },
    {
      number: 20,
      part: "Part B",
      prompt: "The <u>horses</u> (A) used <u>play</u> (B) polo are not of any <u>special</u> (C) breed or of any <u>definite</u> (D) size.",
      options: {
        A: "horses",
        B: "play",
        C: "special",
        D: "definite"
      },
      answer: "B"
    },
    {
      number: 21,
      part: "Part B",
      prompt: "A tapestry <u>consists of</u> (A) a foundation weave, called the warp, <u>which across</u> (B) are passed different <u>colored</u> (C) threads, called the weft, forming <u>decorative</u> (D) patterns.",
      options: {
        A: "consists of",
        B: "which across",
        C: "colored",
        D: "decorative"
      },
      answer: "B"
    },
    {
      number: 22,
      part: "Part B",
      prompt: "The <u>works</u> (A) of early American woodcarvers had <u>artistic</u> (B) qualities, but these craftsmen probably did not <u>think of</u> (C) <u>them</u> (D) as artists.",
      options: {
        A: "works",
        B: "artistic",
        C: "think of",
        D: "them"
      },
      answer: "D"
    },
    {
      number: 23,
      part: "Part B",
      prompt: "Perhaps <u>mankind's</u> (A) <u>first</u> (B) important musical <u>influence</u> (C) <u>were</u> (D) the songs of birds.",
      options: {
        A: "mankind's",
        B: "first",
        C: "influence",
        D: "were"
      },
      answer: "D"
    },
    {
      number: 24,
      part: "Part B",
      prompt: "The techniques of science and <u>magic</u> (A) are quite <u>different</u> (B), but their basic aims—to understand and control nature—<u>they are</u> (C) very <u>similar</u> (D).",
      options: {
        A: "magic",
        B: "different",
        C: "they are",
        D: "similar"
      },
      answer: "C"
    },
    {
      number: 25,
      part: "Part B",
      prompt: "It was in a cave <u>near</u> (A) Magdalena, New Mexico, <u>when</u> (B) the <u>oldest</u> (C) known ears of cultivated corn were <u>discovered</u> (D).",
      options: {
        A: "near",
        B: "when",
        C: "oldest",
        D: "discovered"
      },
      answer: "B"
    },
    {
      number: 26,
      part: "Part B",
      prompt: "The fossil remains of <u>much</u> (A) extinct <u>mammals</u> (B) have been <u>found</u> (C) in the tar pits at Rancho La Brea <u>in</u> (D) Los Angeles.",
      options: {
        A: "much",
        B: "mammals",
        C: "found",
        D: "in"
      },
      answer: "A"
    },
    {
      number: 27,
      part: "Part B",
      prompt: "Sharks <u>can detect</u> (A) <u>minute</u> (B) electrical <u>discharges</u> (C) coming from <u>its</u> (D) prey.",
      options: {
        A: "can detect",
        B: "minute",
        C: "discharges",
        D: "its"
      },
      answer: "D"
    },
    {
      number: 28,
      part: "Part B",
      prompt: "A dark nebula <u>consists of</u> (A) a cloud of interstellar dust <u>enough dense</u> (B) <u>to obscure</u> (C) the stars <u>beyond it</u> (D).",
      options: {
        A: "consists of",
        B: "enough dense",
        C: "to obscure",
        D: "beyond it"
      },
      answer: "B"
    },
    {
      number: 29,
      part: "Part B",
      prompt: "<u>Commercially</u> (A) honey is heated and <u>filtered</u> (B) in order to <u>stabilize</u> (C) and clarify <u>it</u> (D).",
      options: {
        A: "Commercially",
        B: "filtered",
        C: "stabilize",
        D: "it"
      },
      answer: "A"
    },
    {
      number: 30,
      part: "Part B",
      prompt: "The <u>various</u> (A) parts of the body require <u>so</u> (B) different surgical <u>skills</u> (C) that <u>many</u> (D) surgical specialties have developed.",
      options: {
        A: "various",
        B: "so",
        C: "skills",
        D: "many"
      },
      answer: "B"
    },
    {
      number: 31,
      part: "Part B",
      prompt: "One reason birds <u>have been</u> (A) so successful is <u>because of</u> (B) their <u>able</u> (C) to escape from danger <u>quickly</u> (D).",
      options: {
        A: "have been",
        B: "because of",
        C: "able",
        D: "quickly"
      },
      answer: "C"
    },
    {
      number: 32,
      part: "Part B",
      prompt: "The <u>wood</u> (A) of the rosewood tree <u>is used</u> (B) to <u>do</u> (C) fine <u>musical</u> (D) instruments.",
      options: {
        A: "wood",
        B: "is used",
        C: "do",
        D: "musical"
      },
      answer: "C"
    },
    {
      number: 33,
      part: "Part B",
      prompt: "Chemical <u>engineering</u> (A) is based <u>on</u> (B) the <u>principles</u> (C) of physics, <u>chemists</u> (D), and mathematics.",
      options: {
        A: "engineering",
        B: "on",
        C: "principles",
        D: "chemists"
      },
      answer: "D"
    },
    {
      number: 34,
      part: "Part B",
      prompt: "Ballet performers <u>must be</u> (A) believable <u>actors</u> (B) and actresses as <u>well</u> (C) as <u>experts</u> (D) dancers.",
      options: {
        A: "must be",
        B: "actors",
        C: "well",
        D: "experts"
      },
      answer: "D"
    },
    {
      number: 35,
      part: "Part B",
      prompt: "Venus, <u>the second</u> (A) planet <u>from</u> (B) the Sun, is <u>exactly almost</u> (C) the <u>same size as</u> (D) the Earth.",
      options: {
        A: "the second",
        B: "from",
        C: "exactly almost",
        D: "same size as"
      },
      answer: "C"
    },
    {
      number: 36,
      part: "Part B",
      prompt: "P. T. Barnum opened <u>his own</u> (A) circus in 1871 and <u>become</u> (B) the <u>most famous</u> (C) showman of his <u>time</u> (D).",
      options: {
        A: "his own",
        B: "become",
        C: "most famous",
        D: "time"
      },
      answer: "B"
    },
    {
      number: 37,
      part: "Part B",
      prompt: "The way a child <u>plays with</u> (A) other children <u>reveals</u> (B) <u>a lots</u> (C) about the child's <u>emotional</u> (D) development.",
      options: {
        A: "plays with",
        B: "reveals",
        C: "a lots",
        D: "emotional"
      },
      answer: "C"
    },
    {
      number: 38,
      part: "Part B",
      prompt: "Sheep <u>have been</u> (A) <u>domesticated</u> (B) <u>for</u> (C) over 5,000 years <u>ago</u> (D).",
      options: {
        A: "have been",
        B: "domesticated",
        C: "for",
        D: "ago"
      },
      answer: "D"
    },
    {
      number: 39,
      part: "Part B",
      prompt: "Chemical compounds <u>with</u> (A) barium, cobalt, and strontium <u>are</u> (B) responsible <u>to</u> (C) many of the vivid <u>colors</u> (D) in fireworks.",
      options: {
        A: "with",
        B: "are",
        C: "to",
        D: "colors"
      },
      answer: "C"
    },
    {
      number: 40,
      part: "Part B",
      prompt: "Duke University in North Carolina <u>has</u> (A) an outstanding <u>collecting</u> (B) of documents <u>concerning</u> (C) Southern <u>history</u> (D).",
      options: {
        A: "has",
        B: "collecting",
        C: "concerning",
        D: "history"
      },
      answer: "B"
    }
  ],

  // ==========================================================================
  // SECTION 3: READING COMPREHENSION (50 QUESTIONS)
  // ==========================================================================
  reading: [
    // --- Passage 1 (1-11) ---
    {
      number: 1,
      passageId: "passage_1",
      prompt: "What is the primary purpose of this passage?",
      options: {
        A: "To alert people to the dangers posed by the Sun",
        B: "To discuss conditions on Earth in the far future",
        C: "To present a theory about red giant stars",
        D: "To describe changes that the Sun will go through"
      },
      answer: "D"
    },
    {
      number: 2,
      passageId: "passage_1",
      prompt: "The word \"fueled\" in line 1 is closest in meaning to",
      options: {
        A: "powered",
        B: "bombarded",
        C: "created",
        D: "propelled"
      },
      answer: "A"
    },
    {
      number: 3,
      passageId: "passage_1",
      prompt: "The word \"state\" in line 3 is closest in meaning to",
      options: {
        A: "shape",
        B: "condition",
        C: "location",
        D: "size"
      },
      answer: "B"
    },
    {
      number: 4,
      passageId: "passage_1",
      prompt: "It can be inferred from the passage that the Sun",
      options: {
        A: "is approximately halfway through its life as a yellow dwarf",
        B: "has been in existence for 10 billion years",
        C: "is rapidly changing in size and brightness",
        D: "will continue as a yellow dwarf for another 10 billion years"
      },
      answer: "A"
    },
    {
      number: 5,
      passageId: "passage_1",
      prompt: "What will probably be the first stage of change as the Sun becomes a red giant?",
      options: {
        A: "Its core will cool off and use less fuel.",
        B: "Its surface will become hotter and shrink.",
        C: "It will throw off huge amounts of gases.",
        D: "Its center will grow smaller and hotter."
      },
      answer: "D"
    },
    {
      number: 6,
      passageId: "passage_1",
      prompt: "When the Sun becomes a red giant, what will conditions be like on Earth?",
      options: {
        A: "Its atmosphere will freeze and become solid.",
        B: "It will be enveloped in the expanding surface of the Sun.",
        C: "It will become too hot for life to exist.",
        D: "It will be nearly destroyed by nova explosions."
      },
      answer: "C"
    },
    {
      number: 7,
      passageId: "passage_1",
      prompt: "As a white dwarf, the Sun will be",
      options: {
        A: "the same size as the planet Mercury",
        B: "thousands of times smaller than it is today",
        C: "around 35 million miles in diameter",
        D: "cold and dark"
      },
      answer: "B"
    },
    {
      number: 8,
      passageId: "passage_1",
      prompt: "According to the passage, which of the following best describes the sequence of stages that the Sun will pass through?",
      options: {
        A: "Yellow dwarf, white dwarf, red giant, black giant",
        B: "Red giant, white dwarf, red dwarf, nova explosion",
        C: "Yellow dwarf, red giant, white dwarf, black dwarf",
        D: "White dwarf, red giant, black dwarf, yellow dwarf"
      },
      answer: "C"
    },
    {
      number: 9,
      passageId: "passage_1",
      prompt: "The phrase \"throw off\" in line 17 is closest in meaning to",
      options: {
        A: "eject",
        B: "burn up",
        C: "convert",
        D: "let in"
      },
      answer: "A"
    },
    {
      number: 10,
      passageId: "passage_1",
      prompt: "The word \"there\" in line 23 refers to",
      options: {
        A: "our own planet",
        B: "the outer surface of the Sun",
        C: "the core of a black dwarf",
        D: "the planet Mercury"
      },
      answer: "A"
    },
    {
      number: 11,
      passageId: "passage_1",
      prompt: "Which of the following best describes the tone of the passage?",
      options: {
        A: "Alarmed",
        B: "Pessimistic",
        C: "Comic",
        D: "Objective"
      },
      answer: "D"
    },

    // --- Passage 2 (12-23) ---
    {
      number: 12,
      passageId: "passage_2",
      prompt: "Why does the author most likely mention George Washington in the first paragraph?",
      options: {
        A: "He was President at the time the Erie Canal was built.",
        B: "He was involved in pioneering efforts to build canals.",
        C: "He successfully opened the first canal in the United States.",
        D: "He commissioned engineers to study the possibility of building the Erie Canal."
      },
      answer: "B"
    },
    {
      number: 13,
      passageId: "passage_2",
      prompt: "The word \"feasibility\" in line 6 is closest in meaning to",
      options: {
        A: "profitability",
        B: "difficulty",
        C: "possibility",
        D: "capability"
      },
      answer: "C"
    },
    {
      number: 14,
      passageId: "passage_2",
      prompt: "According to the passage, the Erie Canal connected the",
      options: {
        A: "Potomac and Ohio rivers",
        B: "Hudson River and Lake Erie",
        C: "Delaware and Potomac rivers",
        D: "Atlantic Ocean and the Hudson River"
      },
      answer: "B"
    },
    {
      number: 15,
      passageId: "passage_2",
      prompt: "Which of the following is closest in meaning to the word \"comparatively\" in line 17?",
      options: {
        A: "Relatively",
        B: "Contrarily",
        C: "Incredibly",
        D: "Considerably"
      },
      answer: "A"
    },
    {
      number: 16,
      passageId: "passage_2",
      prompt: "The phrase \"on-again-off-again\" in line 20 could be replaced by which of the following with the least change in meaning?",
      options: {
        A: "Intermittent",
        B: "Unsolicited",
        C: "Ineffectual",
        D: "Gradual"
      },
      answer: "A"
    },
    {
      number: 17,
      passageId: "passage_2",
      prompt: "The completion of the Erie Canal was financed by",
      options: {
        A: "the state of New York",
        B: "private companies",
        C: "the federal government",
        D: "DeWitt Clinton"
      },
      answer: "A"
    },
    {
      number: 18,
      passageId: "passage_2",
      prompt: "The actual cost of building the Erie Canal was",
      options: {
        A: "five million dollars",
        B: "less than had been estimated",
        C: "seven million dollars",
        D: "more than could be repaid"
      },
      answer: "C"
    },
    {
      number: 19,
      passageId: "passage_2",
      prompt: "The word \"tolls\" in line 26 is closest in meaning to which of the following?",
      options: {
        A: "Jobs",
        B: "Grants",
        C: "Links",
        D: "Fees"
      },
      answer: "D"
    },
    {
      number: 20,
      passageId: "passage_2",
      prompt: "Which of the following is NOT given in the fourth paragraph as an effect of the building of the Erie Canal?",
      options: {
        A: "It allowed the East Coast to trade with the Great Lakes area.",
        B: "It took water traffic away from the Mississippi River.",
        C: "It helped determine the outcome of the Civil War.",
        D: "It established Boston and Philadelphia as the most important centers of trade."
      },
      answer: "D"
    },
    {
      number: 21,
      passageId: "passage_2",
      prompt: "What can be inferred about railroads in 1849 from the information in the last paragraph?",
      options: {
        A: "They were being planned but had not yet been built.",
        B: "They were seriously underdeveloped.",
        C: "They had begun to compete with the Erie Canal for traffic.",
        D: "They were weakened by the expansion of the canal."
      },
      answer: "C"
    },
    {
      number: 22,
      passageId: "passage_2",
      prompt: "The word \"warranted\" in line 35 is closest in meaning to",
      options: {
        A: "guaranteed",
        B: "justified",
        C: "hastened",
        D: "prevented"
      },
      answer: "B"
    },
    {
      number: 23,
      passageId: "passage_2",
      prompt: "At what point in the passage does the author focus on the beginning of construction of the Erie Canal?",
      options: {
        A: "Lines 3–5",
        B: "Lines 10–13",
        C: "Lines 16–18",
        D: "Lines 25–26"
      },
      answer: "C"
    },

    // --- Passage 3 (24-33) ---
    {
      number: 24,
      passageId: "passage_3",
      prompt: "Which of the following is the main topic of the passage?",
      options: {
        A: "The vibrations produced by insects",
        B: "The mission of the U.S. Forest Service",
        C: "The effect of insects on trees",
        D: "The sounds made by distressed trees"
      },
      answer: "D"
    },
    {
      number: 25,
      passageId: "passage_3",
      prompt: "The word \"them\" in line 4 refers to",
      options: {
        A: "trees",
        B: "scientists",
        C: "insects",
        D: "cries"
      },
      answer: "A"
    },
    {
      number: 26,
      passageId: "passage_3",
      prompt: "The word \"parched\" in line 6 is closest in meaning to which of the following?",
      options: {
        A: "Burned",
        B: "Dehydrated",
        C: "Recovered",
        D: "Fallen"
      },
      answer: "B"
    },
    {
      number: 27,
      passageId: "passage_3",
      prompt: "The word \"plight\" in line 8 is closest in meaning to",
      options: {
        A: "signal",
        B: "condition",
        C: "need",
        D: "agony"
      },
      answer: "B"
    },
    {
      number: 28,
      passageId: "passage_3",
      prompt: "It can be inferred from the passage that the sounds produced by the trees",
      options: {
        A: "serve as a form of communication with other trees",
        B: "are the same no matter what type of tree produces them",
        C: "cannot be heard by the unaided human ear",
        D: "fall into the 1–20 kilohertz range"
      },
      answer: "C"
    },
    {
      number: 29,
      passageId: "passage_3",
      prompt: "The word \"fractured\" in line 15 is closest in meaning to",
      options: {
        A: "long",
        B: "blocked",
        C: "hollow",
        D: "broken"
      },
      answer: "D"
    },
    {
      number: 30,
      passageId: "passage_3",
      prompt: "Which of the following could be considered a cause of the trees' distress signals?",
      options: {
        A: "Torn roots",
        B: "Attacks by insects",
        C: "Experiments by scientists",
        D: "Lack of water"
      },
      answer: "D"
    },
    {
      number: 31,
      passageId: "passage_3",
      prompt: "In line 17, the phrase \"pick up\" could best be replaced by which of the following?",
      options: {
        A: "Perceive",
        B: "Lift",
        C: "Transmit",
        D: "Attack"
      },
      answer: "A"
    },
    {
      number: 32,
      passageId: "passage_3",
      prompt: "All of the following are mentioned as possible factors in drawing insects to weakened trees EXCEPT",
      options: {
        A: "thermal changes",
        B: "smells",
        C: "sounds",
        D: "changes in color"
      },
      answer: "D"
    },
    {
      number: 33,
      passageId: "passage_3",
      prompt: "It can be inferred that, at the time the passage was written, research concerning the distress signals of trees",
      options: {
        A: "had been conducted many years earlier",
        B: "had been unproductive up to then",
        C: "was continuing",
        D: "was no longer sponsored by the government"
      },
      answer: "C"
    },

    // --- Passage 4 (34-41) ---
    {
      number: 34,
      passageId: "passage_4",
      prompt: "Which of the following best describes the organization of the passage?",
      options: {
        A: "A contrast is drawn between two concepts by means of examples.",
        B: "A general concept is introduced, examples are given, and a conclusion is offered.",
        C: "Two definitions of the same concept are compared.",
        D: "Two proposals are suggested and support for both is offered."
      },
      answer: "A"
    },
    {
      number: 35,
      passageId: "passage_4",
      prompt: "According to the passage, the concepts of analogy and homology are",
      options: {
        A: "difficult to understand",
        B: "easier to understand through examples than through definitions",
        C: "impossible to explain",
        D: "simple to define but hard to apply"
      },
      answer: "B"
    },
    {
      number: 36,
      passageId: "passage_4",
      prompt: "The word \"rigid\" in line 4 is closest in meaning to",
      options: {
        A: "inflexible",
        B: "ideal",
        C: "unnatural",
        D: "steep"
      },
      answer: "A"
    },
    {
      number: 37,
      passageId: "passage_4",
      prompt: "According to the information provided in the passage, which of the following would most probably be considered analogous?",
      options: {
        A: "A shark's fin and a tiger's claws",
        B: "A man's arms and a bird's wings",
        C: "A monkey's tail and an elephant's tail",
        D: "A spider's legs and a horse's legs"
      },
      answer: "D"
    },
    {
      number: 38,
      passageId: "passage_4",
      prompt: "According to the passage, one way in which homologous organs differ from analogous organs is that they",
      options: {
        A: "are genetically related",
        B: "are only found in highly developed animals",
        C: "perform the same general functions",
        D: "come from different embryological structures"
      },
      answer: "A"
    },
    {
      number: 39,
      passageId: "passage_4",
      prompt: "As used throughout the passage, the term \"structures\" most nearly means",
      options: {
        A: "buildings",
        B: "features of an animal's anatomy",
        C: "organizational principles",
        D: "units of grammar"
      },
      answer: "B"
    },
    {
      number: 40,
      passageId: "passage_4",
      prompt: "The word \"sense\" in line 13 is closest in meaning to",
      options: {
        A: "feeling",
        B: "logic",
        C: "meaning",
        D: "perception"
      },
      answer: "C"
    },
    {
      number: 41,
      passageId: "passage_4",
      prompt: "Where in the passage does the author first focus his discussion on the concept of homology?",
      options: {
        A: "Lines 2–4",
        B: "Lines 6–8",
        C: "Lines 9–11",
        D: "Lines 13–14"
      },
      answer: "C"
    },

    // --- Passage 5 (42-50) ---
    {
      number: 42,
      passageId: "passage_5",
      prompt: "The author's main purpose in writing this passage is to",
      options: {
        A: "criticize the factory system of the 1930's",
        B: "analyze an important film",
        C: "explain Chaplin's style of acting",
        D: "discuss how film reveals the benefits of technology"
      },
      answer: "B"
    },
    {
      number: 43,
      passageId: "passage_5",
      prompt: "According to the passage, Chaplin got the idea for the film Modern Times from",
      options: {
        A: "a newspaper article",
        B: "a scene in a movie",
        C: "a job he had once held",
        D: "a conversation with a reporter"
      },
      answer: "D"
    },
    {
      number: 44,
      passageId: "passage_5",
      prompt: "The word \"abruptly\" in line 10 is closest in meaning to",
      options: {
        A: "suddenly",
        B: "mysteriously",
        C: "finally",
        D: "predictably"
      },
      answer: "A"
    },
    {
      number: 45,
      passageId: "passage_5",
      prompt: "It can be inferred from the passage that two-thirds of the film Modern Times",
      options: {
        A: "is completely unforgettable",
        B: "takes place outside a factory",
        C: "is more critical than the other third",
        D: "entertains the audience more than the other third"
      },
      answer: "B"
    },
    {
      number: 46,
      passageId: "passage_5",
      prompt: "Which of the following could best replace the phrase \"losing his mind\" in lines 19–20?",
      options: {
        A: "Getting fired",
        B: "Doing his job",
        C: "Going insane",
        D: "Falling behind"
      },
      answer: "C"
    },
    {
      number: 47,
      passageId: "passage_5",
      prompt: "The word \"This\" in line 24 refers to which of the following?",
      options: {
        A: "The machine",
        B: "The food",
        C: "The assembly line",
        D: "The scene"
      },
      answer: "D"
    },
    {
      number: 48,
      passageId: "passage_5",
      prompt: "According to the passage, the purpose of the scene involving the feeding machine is to show people's",
      options: {
        A: "ingenuity",
        B: "adaptability",
        C: "helplessness",
        D: "independence"
      },
      answer: "C"
    },
    {
      number: 49,
      passageId: "passage_5",
      prompt: "The word \"utter\" in line 25 is closest in meaning to which of the following?",
      options: {
        A: "Notable",
        B: "Complete",
        C: "Regrettable",
        D: "Necessary"
      },
      answer: "B"
    },
    {
      number: 50,
      passageId: "passage_5",
      prompt: "The author would probably be LEAST likely to use which of the following words to describe the film Modern Times?",
      options: {
        A: "Revolutionary",
        B: "Entertaining",
        C: "Memorable",
        D: "Satirical"
      },
      answer: "A"
    }
  ]
};

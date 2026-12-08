/**
 * BANK SOAL TOEFL PBT PREDICTION - UNIVERSAL LONDON ENGLISH SCHOOL (ULES)
 * SECTION 1: LISTENING COMPREHENSION (50 SOAL)
 * Terintegrasi dengan Audio Google Drive & Kunci Jawaban Terverifikasi
 */

const LISTENING_AUDIO_GROUPS = [
  {
    id: "part_a_1_10",
    part: "Part A",
    range: [1, 10],
    title: "Part A: Short Conversations (Questions 1–10)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1WQk-vw9TIZS-Q_0Txgm5GdEU-WdZXNTq",
    drivePreviewUrl: "https://drive.google.com/file/d/1WQk-vw9TIZS-Q_0Txgm5GdEU-WdZXNTq/preview",
    directions: "In Part A, you will hear short conversations between two people. After each conversation, you will hear a question about the conversation. Choose the best answer to the question you have heard."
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
    directions: "In Part B, you will hear longer conversations. After each conversation, you will be asked several questions. Listen carefully and answer Questions 31 to 34."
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
    title: "Part C: Talk 1 (Questions 39–42)",
    audioUrl: "https://drive.google.com/uc?export=download&id=17uIBNcBDHTqx8qwvvy50ozLNpK_HVzIU",
    drivePreviewUrl: "https://drive.google.com/file/d/17uIBNcBDHTqx8qwvvy50ozLNpK_HVzIU/preview",
    directions: "In Part C, you will hear several talks. After each talk, you will be asked some questions. Listen carefully and answer Questions 39 to 42."
  },
  {
    id: "part_c_43_46",
    part: "Part C",
    range: [43, 46],
    title: "Part C: Talk 2 (Questions 43–46)",
    audioUrl: "https://drive.google.com/uc?export=download&id=13GozvgTzCKtIPf93O29yjmWP-sZFwhBp",
    drivePreviewUrl: "https://drive.google.com/file/d/13GozvgTzCKtIPf93O29yjmWP-sZFwhBp/preview",
    directions: "Listen to the second talk and answer Questions 43 to 46."
  },
  {
    id: "part_c_47_50",
    part: "Part C",
    range: [47, 50],
    title: "Part C: Talk 3 (Questions 47–50)",
    audioUrl: "https://drive.google.com/uc?export=download&id=1R-cSujZxCBSEYnd4XWvybd-9T-IwgqYh",
    drivePreviewUrl: "https://drive.google.com/file/d/1R-cSujZxCBSEYnd4XWvybd-9T-IwgqYh/preview",
    directions: "Listen to the final radio announcement and answer Questions 47 to 50."
  }
];

const LISTENING_QUESTIONS = [
  // ================= PART A (1-10) =================
  {
    number: 1,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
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
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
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
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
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
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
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
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
    options: {
      A: "He studied forestry in school.",
      B: "He worked in a forest.",
      C: "He read a lot of books about trees.",
      D: "His father taught him."
    },
    answer: "D"
  },
  {
    number: 6,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
    options: {
      A: "How many pages he must write.",
      B: "What Professor Barkley discussed.",
      C: "How long the class lasted.",
      D: "When the paper is due."
    },
    answer: "D"
  },
  {
    number: 7,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
    options: {
      A: "She doesn't like any music.",
      B: "She can play classical music.",
      C: "She is particular about the music she listens to.",
      D: "She doesn't know much about classical music."
    },
    answer: "C"
  },
  {
    number: 8,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
    options: {
      A: "He had not studied the material.",
      B: "He didn't finish the test.",
      C: "He thought the test was easy.",
      D: "He arrived late for the test."
    },
    answer: "B"
  },
  {
    number: 9,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
    options: {
      A: "Put the jar in warm water.",
      B: "Ask someone else to open the jar.",
      C: "Get a new jar.",
      D: "Use a tool to open the lid."
    },
    answer: "A"
  },
  {
    number: 10,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_1_10",
    options: {
      A: "She bought it at an antique store.",
      B: "It wasn't very expensive.",
      C: "It belonged to her family.",
      D: "She paid too much for it."
    },
    answer: "B"
  },

  // ================= PART A (11-20) =================
  {
    number: 11,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "She didn't drive downtown today.",
      B: "She agrees that the traffic was bad.",
      C: "She didn't notice the traffic.",
      D: "She thinks the traffic is usually worse."
    },
    answer: "B"
  },
  {
    number: 12,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "He is also waiting for his class to end.",
      B: "He thinks the weather is pleasant.",
      C: "He prefers to stay indoors.",
      D: "He doesn't know what the weather is like."
    },
    answer: "B"
  },
  {
    number: 13,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "She doesn't mind if Gary uses it.",
      B: "She wants Gary to return it soon.",
      C: "The tape player is broken.",
      D: "Gary took it without asking."
    },
    answer: "A"
  },
  {
    number: 14,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "Read the weather forecast.",
      B: "Wait until the rain stops.",
      C: "Cover her head with the newspaper.",
      D: "Buy an umbrella at the store."
    },
    answer: "C"
  },
  {
    number: 15,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "She prefers Margaret over Ed.",
      B: "She agrees that Ed is the best candidate now.",
      C: "She doesn't plan to vote in the election.",
      D: "She thinks Margaret will win the race."
    },
    answer: "B"
  },
  {
    number: 16,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "She painted the apartment alone.",
      B: "She paid someone to paint her apartment.",
      C: "Her brother helped her paint it.",
      D: "She still needs to finish painting."
    },
    answer: "C"
  },
  {
    number: 17,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "Drive him to the lake.",
      B: "Go swimming with him.",
      C: "Show him a shorter route on a map.",
      D: "Give him directions to the nearest pool."
    },
    answer: "C"
  },
  {
    number: 18,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "Taking a photograph.",
      B: "Hanging a picture on the wall.",
      C: "Painting a portrait.",
      D: "Moving some furniture."
    },
    answer: "B"
  },
  {
    number: 19,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "Ask Stephanie to help with the assignment.",
      B: "Buy her own computer.",
      C: "Use the computer at the library.",
      D: "Finish her work before going to Stephanie's."
    },
    answer: "B"
  },
  {
    number: 20,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_11_20",
    options: {
      A: "His team has won most of its games.",
      B: "He doesn't have time to practice.",
      C: "His team needs to practice more if they want to win.",
      D: "He disagrees with the woman's opinion."
    },
    answer: "C"
  },

  // ================= PART A (21-30) =================
  {
    number: 21,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "She is still feeling sick.",
      B: "She looked very healthy this morning.",
      C: "He hasn't seen her recently.",
      D: "She went to see a doctor."
    },
    answer: "B"
  },
  {
    number: 22,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "The meeting has been canceled.",
      B: "They should wait for Lou before starting.",
      C: "Lou is already at the meeting.",
      D: "Everyone is ready to begin."
    },
    answer: "B"
  },
  {
    number: 23,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "She plans to buy them soon.",
      B: "She doesn't want to buy that pair at all.",
      C: "She already owns a similar pair.",
      D: "She will buy them when she has enough money."
    },
    answer: "B"
  },
  {
    number: 24,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "To become a professional tennis player.",
      B: "To improve quickly after just a few lessons.",
      C: "To stop taking tennis lessons.",
      D: "To find a better tennis coach."
    },
    answer: "B"
  },
  {
    number: 25,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "Postpone the rest of the discussion.",
      B: "Finish the meeting soon.",
      C: "Add more points to the agenda.",
      D: "Wrap a package before leaving."
    },
    answer: "B"
  },
  {
    number: 26,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "He wants to buy some books.",
      B: "He needs two packs of matches.",
      C: "He is looking for a bookstore.",
      D: "He doesn't need any help."
    },
    answer: "B"
  },
  {
    number: 27,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "California Street is much faster.",
      B: "Oak Street has less traffic.",
      C: "Both routes are the same distance.",
      D: "Neither street goes downtown."
    },
    answer: "C"
  },
  {
    number: 28,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "She didn't hear it clearly.",
      B: "She was very surprised by it.",
      C: "She already knew the news.",
      D: "She thinks the announcement was a mistake."
    },
    answer: "B"
  },
  {
    number: 29,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "He can easily carry the suitcase.",
      B: "His hands are already full.",
      C: "He has lost his luggage.",
      D: "He will come back for the suitcase later."
    },
    answer: "B"
  },
  {
    number: 30,
    section: "Listening",
    part: "Part A",
    audioGroupId: "part_a_21_30",
    options: {
      A: "She was going to go camping alone.",
      B: "She had already taken her physics test.",
      C: "She needed to study for a physics exam.",
      D: "She didn't like camping."
    },
    answer: "C"
  },

  // ================= PART B (31-38) =================
  {
    number: 31,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_31_34",
    options: {
      A: "They are in the same morning class.",
      B: "They both have the same anthropology professor.",
      C: "They are working on a research paper together.",
      D: "They are both majoring in anthropology."
    },
    answer: "B"
  },
  {
    number: 32,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_31_34",
    options: {
      A: "In the morning.",
      B: "In the afternoon.",
      C: "In the evening.",
      D: "On Saturdays."
    },
    answer: "B"
  },
  {
    number: 33,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_31_34",
    options: {
      A: "Marriage customs.",
      B: "Family relationships.",
      C: "Tools and architecture of different cultures.",
      D: "Modern social groups."
    },
    answer: "C"
  },
  {
    number: 34,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_31_34",
    options: {
      A: "He thought it would be very easy.",
      B: "He didn't think it was an interesting subject.",
      C: "He wanted to specialize in it.",
      D: "He had taken several courses in it before."
    },
    answer: "B"
  },
  {
    number: 35,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_35_38",
    options: {
      A: "At a campus newspaper.",
      B: "At a community television station.",
      C: "At a university admissions office.",
      D: "At a radio broadcasting studio."
    },
    answer: "B"
  },
  {
    number: 36,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_35_38",
    options: {
      A: "To earn extra money for tuition.",
      B: "To fulfill a graduation requirement.",
      C: "To gain experience in television news production.",
      D: "To get a full-time job immediately."
    },
    answer: "C"
  },
  {
    number: 37,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_35_38",
    options: {
      A: "Telecommunications.",
      B: "Journalism.",
      C: "Business administration.",
      D: "Theater arts."
    },
    answer: "B"
  },
  {
    number: 38,
    section: "Listening",
    part: "Part B",
    audioGroupId: "part_b_35_38",
    options: {
      A: "Mail his resume to Ms. Wagner.",
      B: "Call back tomorrow morning.",
      C: "Go to the studio to fill out an application form.",
      D: "Submit a sample news broadcast."
    },
    answer: "C"
  },

  // ================= PART C (39-50) =================
  {
    number: 39,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_39_42",
    options: {
      A: "The history of football stadiums.",
      B: "Differences between blimps and early airships.",
      C: "How jet engines are manufactured.",
      D: "The career of Count Zeppelin."
    },
    answer: "B"
  },
  {
    number: 40,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_39_42",
    options: {
      A: "Zeppelins.",
      B: "Blimps.",
      C: "Jet airplanes.",
      D: "The Hindenburg."
    },
    answer: "B"
  },
  {
    number: 41,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_39_42",
    options: {
      A: "The first blimp was flown.",
      B: "Helium was discovered.",
      C: "The airship Hindenburg exploded.",
      D: "Jet engines were invented."
    },
    answer: "C"
  },
  {
    number: 42,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_39_42",
    options: {
      A: "They would fly much faster.",
      B: "They would be much more fuel-efficient.",
      C: "They would cost less to build.",
      D: "They would carry fewer passengers."
    },
    answer: "B"
  },
  {
    number: 43,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_43_46",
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
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_43_46",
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
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_43_46",
    options: {
      A: "Practical and innovative.",
      B: "A joke and not serious.",
      C: "Too expensive to implement.",
      D: "Dangerous to public safety."
    },
    answer: "B"
  },
  {
    number: 46,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_43_46",
    options: {
      A: "It abolished daylight saving time.",
      B: "It standardized daylight saving time across the country.",
      C: "It established year-round daylight saving time.",
      D: "It allowed each state to choose its own time zone."
    },
    answer: "B"
  },
  {
    number: 47,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_47_50",
    options: {
      A: "A new city bus schedule.",
      B: "A curbside recycling program.",
      C: "Road construction on Pine Street.",
      D: "A local newspaper subscription drive."
    },
    answer: "B"
  },
  {
    number: 48,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_47_50",
    options: {
      A: "Newspapers.",
      B: "Aluminum cans.",
      C: "Glass containers.",
      D: "Plastic bottles."
    },
    answer: "D"
  },
  {
    number: 49,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_47_50",
    options: {
      A: "The north side.",
      B: "The west side.",
      C: "The east and south parts.",
      D: "The central section."
    },
    answer: "D"
  },
  {
    number: 50,
    section: "Listening",
    part: "Part C",
    audioGroupId: "part_c_47_50",
    options: {
      A: "Call the city recycling center.",
      B: "Check the map in today's newspaper.",
      C: "Visit the city hall on Pine Street.",
      D: "Listen to tomorrow's radio broadcast."
    },
    answer: "B"
  }
];

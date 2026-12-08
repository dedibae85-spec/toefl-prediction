/**
 * BANK SOAL FULL TEST TOEFL PBT PREDICTION & TABEL KONVERSI SKOR (310 - 677)
 * Universal London English School (ULES)
 */

const SCORE_TABLE = {
  // Raw correct -> [Listening, Structure, Reading]
  0:  [24, 20, 21],  1: [25, 20, 22],  2: [26, 21, 23],  3: [27, 22, 23],  4: [28, 23, 24],
  5:  [29, 25, 25],  6: [30, 26, 26],  7: [31, 27, 27],  8: [32, 29, 28],  9: [32, 31, 28],
  10: [33, 33, 29], 11: [35, 35, 30], 12: [37, 36, 31], 13: [38, 37, 32], 14: [39, 38, 34],
  15: [41, 40, 35], 16: [41, 40, 36], 17: [42, 41, 37], 18: [43, 42, 38], 19: [44, 43, 39],
  20: [45, 44, 40], 21: [45, 45, 41], 22: [46, 46, 42], 23: [47, 47, 43], 24: [47, 48, 43],
  25: [48, 49, 44], 26: [48, 50, 45], 27: [49, 51, 46], 28: [49, 52, 46], 29: [50, 53, 47],
  30: [51, 54, 48], 31: [51, 55, 48], 32: [52, 56, 49], 33: [52, 57, 50], 34: [53, 58, 51],
  35: [54, 60, 52], 36: [54, 61, 52], 37: [55, 63, 53], 38: [56, 65, 54], 39: [57, 67, 54],
  40: [57, 68, 55], 41: [58, 68, 56], 42: [59, 68, 57], 43: [60, 68, 58], 44: [61, 68, 59],
  45: [62, 68, 60], 46: [63, 68, 61], 47: [65, 68, 63], 48: [66, 68, 65], 49: [67, 68, 66],
  50: [68, 68, 67]
};

function calculateTOEFLScores(rawL, rawS, rawR) {
  const l = SCORE_TABLE[Math.min(50, Math.max(0, rawL))][0];
  const s = SCORE_TABLE[Math.min(40, Math.max(0, rawS))][1];
  const r = SCORE_TABLE[Math.min(50, Math.max(0, rawR))][2];
  const total = Math.round(((l + s + r) * 10) / 3);
  return { listening: l, structure: s, reading: r, total: total };
}

const TOEFL_EXAM_DATA = {
  listening: {
    title: "Section 1: Listening Comprehension",
    durationMinutes: 35,
    directions: "In this section of the test, you will have an opportunity to demonstrate your ability to understand conversations and talks in English. There are three parts to this section (Part A, Part B, and Part C). Answer all the questions on the basis of what is stated or implied by the speakers you hear.",
    audioBlocks: [
      {
        id: "audio-1-10",
        label: "Part A — Audio Questions 1–10",
        range: [1, 10],
        driveId: "1WQk-vw9TIZS-Q_0Txgm5GdEU-WdZXNTq",
        instruction: "Part A Directions: You will hear short conversations between two people. After each conversation, a third voice will ask a question. Choose the best answer (A), (B), (C), or (D)."
      },
      {
        id: "audio-11-20",
        label: "Part A — Audio Questions 11–20",
        range: [11, 20],
        driveId: "1z-D7VwVoK3M51JCf0P94P5ytiAmR4p0N",
        instruction: "Continue listening to Part A conversations for Questions 11–20."
      },
      {
        id: "audio-21-30",
        label: "Part A — Audio Questions 21–30",
        range: [21, 30],
        driveId: "1b3hnT6417jZ3_4L6BFf9yXmzB3o8Cj0u",
        instruction: "Continue listening to Part A conversations for Questions 21–30."
      },
      {
        id: "audio-31-34",
        label: "Part B — Longer Conversation (Questions 31–34)",
        range: [31, 34],
        driveId: "1M347DAGC9Gl2XqPKpx_m74z51rcTUu8t",
        instruction: "Part B Directions: You will hear a longer conversation. After the conversation, you will hear several questions. Choose the best answer."
      },
      {
        id: "audio-35-38",
        label: "Part B — Longer Conversation (Questions 35–38)",
        range: [35, 38],
        driveId: "1Elnw-lzY3svw7YEe060cKWQdh6pCusL8",
        instruction: "Listen to the second conversation in Part B for Questions 35–38."
      },
      {
        id: "audio-39-42",
        label: "Part C — Talk 1 (Questions 39–42)",
        range: [39, 42],
        driveId: "17uIBNcBDHTqx8qwvvy50ozLNpK_HVzIU",
        instruction: "Part C Directions: You will hear several talks. After each talk, you will hear some questions. Choose the best answer."
      },
      {
        id: "audio-43-46",
        label: "Part C — Talk 2 (Questions 43–46)",
        range: [43, 46],
        driveId: "13GozvgTzCKtIPf93029yjmWP-sZFwhBp",
        instruction: "Listen to the second talk in Part C for Questions 43–46."
      },
      {
        id: "audio-47-50",
        label: "Part C — Talk 3 (Questions 47–50)",
        range: [47, 50],
        driveId: "1R-cSujZxCBSEYnd4XWvybd-9T-IwgqYh",
        instruction: "Listen to the final talk in Part C for Questions 47–50."
      }
    ],
    questions: [
      { no: 1, options: ["She has an appointment.", "Her problem is complicated.", "She must live somewhere else.", "Her apartment isn't far away."], answer: "D" },
      { no: 2, options: ["She can use his phone if she wants.", "There's no charge for phone calls.", "His phone is out of order.", "She can call him later if she likes."], answer: "A" },
      { no: 3, options: ["He couldn't find it.", "It was too hard to solve.", "It was simpler than he'd thought.", "He solved it even though it was hard."], answer: "C" },
      { no: 4, options: ["He cleaned up after cooking.", "He forgot to put the pots and pans away.", "He was out in a terrible storm.", "He put some plants in the kitchen."], answer: "A" },
      { no: 5, options: ["He studied forestry in school.", "He worked in a forest.", "He has a lot of books about trees.", "His father taught him."], answer: "D" },
      { no: 6, options: ["How many pages he must write.", "What Professor Barclay discussed.", "How long the class lasted.", "When the paper is due."], answer: "D" },
      { no: 7, options: ["She doesn't like any music except classical.", "There is some classical music she doesn't like.", "She likes classical music, but she can't play it.", "Classical music doesn't interest her at all."], answer: "B" },
      { no: 8, options: ["He was too busy to take it.", "He did well on it.", "He left some questions unanswered on it.", "He took it two times."], answer: "B" },
      { no: 9, options: ["Breaking the glass.", "Warming the lid.", "Hitting the lid.", "Filling the jar."], answer: "B" },
      { no: 10, options: ["It was too expensive.", "She bought it at the shop next door.", "It was given to her as a gift.", "She paid very little for it."], answer: "D" },
      { no: 11, options: ["She doesn't want to discuss the traffic.", "She didn't have to go downtown today.", "She was in the traffic herself.", "She thinks the traffic was better today."], answer: "C" },
      { no: 12, options: ["The classes aren't interesting.", "Classes have been canceled.", "The weather is pleasant.", "It isn't very sunny today."], answer: "C" },
      { no: 13, options: ["Gary doesn't need an audio player.", "She wants her audio player back.", "She's glad Gary is finally here.", "Gary can keep her audio player."], answer: "B" },
      { no: 14, options: ["Stay inside and read it.", "Look in it for advertisements for umbrellas.", "Cover her head with it.", "Throw it away."], answer: "C" },
      { no: 15, options: ["She originally supported Margaret.", "She can no longer support Ed.", "Ed has dropped out of the race.", "She's not interested in the election."], answer: "B" },
      { no: 16, options: ["She and her brother painted the apartment.", "Her brother owes her some money.", "Her brother painted the apartment by himself.", "She painted her brother's apartment."], answer: "C" },
      { no: 17, options: ["Give him a map.", "Cut his hair for him.", "Drive him to the lake.", "Show him another route."], answer: "D" },
      { no: 18, options: ["Hanging it.", "Buying it.", "Painting it.", "Framing it."], answer: "D" },
      { no: 19, options: ["Borrow Stephanie's computer.", "Buy her own computer.", "Save some money.", "Stay home and complete her assignment."], answer: "A" },
      { no: 20, options: ["He doesn't need to practice anymore.", "His team has won a lot of games.", "He doesn't want to play volleyball.", "His team needs to improve."], answer: "D" },
      { no: 21, options: ["She seems to be feeling better.", "She has quite an imagination.", "She takes beautiful pictures.", "She's too sick to go out."], answer: "A" },
      { no: 22, options: ["Lou has been here once before.", "They'll start when Lou arrives.", "Lou has already started.", "Everyone is getting hungry."], answer: "B" },
      { no: 23, options: ["She thinks they're reasonably priced.", "She doesn't like them at all.", "She'd buy them if she had enough money.", "She doesn't need them, but she still likes them."], answer: "D" },
      { no: 24, options: ["To improve his game quickly.", "To take more lessons.", "To train with a professional.", "To teach people to play tennis."], answer: "A" },
      { no: 25, options: ["Wrap the present.", "Play a game.", "Point out a problem.", "End the discussion."], answer: "D" },
      { no: 26, options: ["He wants to buy some books.", "Two of the books are the same.", "He needs some matches.", "The couple is a good match."], answer: "B" },
      { no: 27, options: ["Neither street goes downtown.", "California Street is better than Oak Street.", "There's not enough time to go downtown.", "He can take either street."], answer: "D" },
      { no: 28, options: ["It was hard to hear.", "It wasn't true.", "It was surprising.", "It wasn't very interesting."], answer: "C" },
      { no: 29, options: ["The handle on the suitcase is broken.", "His hands are already full.", "The luggage is too heavy for him.", "He'll be happy to help."], answer: "D" },
      { no: 30, options: ["She had to prepare for an exam.", "She'd passed the physics test.", "She was going camping.", "She'd dropped the physics class."], answer: "A" },
      { no: 31, options: ["They are both studying social anthropology.", "Both of them are going to the museum on Saturday.", "They both have the same teacher.", "Both of them have studied anthropology before."], answer: "B" },
      { no: 32, options: ["In the morning.", "In the afternoon.", "In the evening.", "Only on Saturdays."], answer: "C" },
      { no: 33, options: ["Relationships between parents and children.", "The tools used by ancient people.", "Leadership in contemporary society.", "Marriage customs."], answer: "A" },
      { no: 34, options: ["He found it uninteresting.", "He found it useful.", "He found it fascinating.", "He found it difficult."], answer: "C" },
      { no: 35, options: ["At a university.", "At a television station.", "At a newspaper office.", "At a hospital."], answer: "B" },
      { no: 36, options: ["He needs a well-paying position.", "He was told to by a professor.", "He wants the experience.", "He recently lost another job."], answer: "C" },
      { no: 37, options: ["Drama.", "Journalism.", "Telecommunications.", "History."], answer: "A" },
      { no: 38, options: ["Drama.", "Journalism.", "Telecommunications.", "History."], answer: "C" },
      { no: 39, options: ["A football game.", "Jet transportation.", "The Hindenburg disaster.", "Lighter-than-air craft."], answer: "D" },
      { no: 40, options: ["Early twentieth century airships.", "Blimps.", "Jet aircraft.", "Modern airships."], answer: "B" },
      { no: 41, options: ["The age of zeppelins ended in disaster there.", "It was there that the first blimp was designed.", "Helium was first substituted for hydrogen there.", "It was there that the last zeppelin was built."], answer: "A" },
      { no: 42, options: ["They would be safer.", "They would use less fuel.", "They would be faster.", "They could fly higher."], answer: "A" },
      { no: 43, options: ["The Uniform Time Act.", "The role of daylight saving time in wartime.", "Ways to save energy.", "The history of daylight saving time."], answer: "D" },
      { no: 44, options: ["In the spring.", "In the summer.", "In the fall.", "In the winter."], answer: "A" },
      { no: 45, options: ["As confusing.", "As innovative.", "As amusing.", "As wasteful."], answer: "C" },
      { no: 46, options: ["To standardize daylight saving time.", "To establish year-round daylight saving time.", "To abolish daylight saving time.", "To shorten daylight saving time."], answer: "A" },
      { no: 47, options: ["A program the city is starting.", "The uses of recycled materials.", "A proposed schedule.", "A recent newspaper article."], answer: "A" },
      { no: 48, options: ["Newspapers.", "Aluminum cans.", "Plastic bottles.", "Glass containers."], answer: "C" },
      { no: 49, options: ["The north.", "The east.", "The south.", "The central."], answer: "A" },
      { no: 50, options: ["Look in the local newspaper.", "Keep listening to the radio.", "Stop by the recycling center.", "Call the radio station."], answer: "B" }
    ]
  },

  structure: {
    title: "Section 2: Structure and Written Expression",
    durationMinutes: 25,
    directions: "This section is designed to measure your ability to recognize language that is appropriate for standard written English. Questions 1–15 are incomplete sentences. Questions 16–40 each have four underlined words or phrases marked (A), (B), (C), and (D); identify the one underlined part that must be changed.",
    questions: [
      { no: 1, prompt: "_______ team sports require cooperation.", options: ["Of all", "They are", "All", "Why are all"], answer: "C" },
      { no: 2, prompt: "Anyone who has ever pulled weeds from a garden _______ roots firmly anchor plants to the soil.", options: ["is well aware of", "is well aware that", "well aware", "well aware that"], answer: "B" },
      { no: 3, prompt: "Centuries of erosion have exposed _______ rock surfaces in the Painted Desert of northern Arizona.", options: ["in colors of the rainbow", "colored like a rainbow", "rainbow-colored", "a rainbow's coloring"], answer: "C" },
      { no: 4, prompt: "The higher the temperature of a molecule, _______.", options: ["the more energy it has", "than it has more energy", "more energy has it", "it has more energy"], answer: "A" },
      { no: 5, prompt: "Frontier surgeon Ephraim MacDonald had to perform operations _______ anesthesia.", options: ["no", "not having", "without", "there wasn't"], answer: "C" },
      { no: 6, prompt: "_______ young, chimpanzees are easily trained.", options: ["When are", "When", "They are", "When they"], answer: "B" },
      { no: 7, prompt: "A person of _______ age may suffer from defects of vision.", options: ["every", "some", "certain", "any"], answer: "D" },
      { no: 8, prompt: "_______ have settled, one of their first concerns has been to locate an adequate water supply.", options: ["Wherever people", "There are people who", "Whether people", "People"], answer: "A" },
      { no: 9, prompt: "If a bar magnet is _______, the two pieces form two complete magnets, each with a north and south pole.", options: ["broken", "broke", "breaking", "break"], answer: "A" },
      { no: 10, prompt: "The type of plant and animal life living in and around a pond depends on the soil of the pond, _______, and the pond's location.", options: ["what the quality of the water is", "how is the water quality", "the quality of the water", "what is the water quality"], answer: "C" },
      { no: 11, prompt: "Clifford Holland, _______ civil engineer, was in charge of the construction of the first tunnel under the Hudson River.", options: ["he was a", "a", "being a", "who, as a"], answer: "B" },
      { no: 12, prompt: "_______ parrots are native to tropical regions is untrue.", options: ["That all", "All", "Why all", "Since all"], answer: "A" },
      { no: 13, prompt: "A major concern among archaeologists today is the preservation of archaeological sites, _______ are threatened by development.", options: ["of which many", "many of them", "which many", "many of which"], answer: "D" },
      { no: 14, prompt: "In 1775 Daniel Boone opened the Wilderness Trail and made _______ the first settlements in Kentucky.", options: ["possibly it was", "as possible", "possible", "it possible"], answer: "C" },
      { no: 15, prompt: "Rarely _______ seen far from water.", options: ["spotted turtles", "spotted turtles are", "have spotted turtles", "are spotted turtles"], answer: "D" },

      // Written Expression (16-40)
      { no: 16, htmlPrompt: 'Ceramics can be harder, <u>light</u> (A), and more <u>resistant</u> (B) to <u>heat</u> (C) than <u>metals</u> (D).', options: ["(A) light", "(B) resistant", "(C) heat", "(D) metals"], answer: "A" },
      { no: 17, htmlPrompt: 'Not everyone <u>realizes</u> (A) that the <u>most largest</u> (B) organ of the <u>human</u> (C) body is the <u>skin</u> (D).', options: ["(A) realizes", "(B) most largest", "(C) human", "(D) skin"], answer: "B" },
      { no: 18, htmlPrompt: 'Mold is <u>extremely</u> (A) <u>destruction</u> (B) to <u>books</u> (C) in a <u>library</u> (D).', options: ["(A) extremely", "(B) destruction", "(C) books", "(D) library"], answer: "B" },
      { no: 19, htmlPrompt: 'Sidney Lanier <u>achieved</u> (A) fame both <u>as a</u> (B) poet <u>or</u> (C) as a symphony <u>musician</u> (D).', options: ["(A) achieved", "(B) as a", "(C) or", "(D) musician"], answer: "C" },
      { no: 20, htmlPrompt: 'The <u>horses</u> (A) used <u>play</u> (B) polo are not of any <u>special</u> (C) breed or of any <u>definite</u> (D) size.', options: ["(A) horses", "(B) play", "(C) special", "(D) definite"], answer: "B" },
      { no: 21, htmlPrompt: 'A tapestry <u>consists of</u> (A) a foundation weave, called the warp, <u>which across</u> (B) are passed different <u>colored</u> (C) threads, called the weft, forming decorative <u>patterns</u> (D).', options: ["(A) consists of", "(B) which across", "(C) colored", "(D) patterns"], answer: "B" },
      { no: 22, htmlPrompt: 'The <u>works</u> (A) of early American woodcarvers had <u>many</u> (B) artistic qualities, but these craftsmen probably did not <u>think of</u> (C) <u>them</u> (D) as artists.', options: ["(A) works", "(B) many", "(C) think of", "(D) them"], answer: "D" },
      { no: 23, htmlPrompt: 'Perhaps mankind\'s <u>first</u> (A) important <u>musical</u> (B) influence <u>were</u> (C) the <u>songs</u> (D) of birds.', options: ["(A) first", "(B) musical", "(C) were", "(D) songs"], answer: "C" },
      { no: 24, htmlPrompt: 'The techniques of science and <u>magic</u> (A) are quite <u>different</u> (B), but their basic aims—<u>to understand</u> (C) and control nature—<u>they are</u> (D) very similar.', options: ["(A) magic", "(B) different", "(C) to understand", "(D) they are"], answer: "D" },
      { no: 25, htmlPrompt: 'It was in a cave <u>near</u> (A) Magdalena, New Mexico, <u>when</u> (B) the <u>oldest</u> (C) known ears of cultivated corn were <u>discovered</u> (D).', options: ["(A) near", "(B) when", "(C) oldest", "(D) discovered"], answer: "B" },
      { no: 26, htmlPrompt: 'The fossil remains of <u>much</u> (A) extinct <u>mammals</u> (B) have been <u>found</u> (C) in the tar pits at Rancho La Brea <u>in</u> (D) Los Angeles.', options: ["(A) much", "(B) mammals", "(C) found", "(D) in"], answer: "A" },
      { no: 27, htmlPrompt: 'Sharks <u>can detect</u> (A) minute <u>electrical</u> (B) discharges <u>coming</u> (C) from <u>its</u> (D) prey.', options: ["(A) can detect", "(B) electrical", "(C) coming", "(D) its"], answer: "D" },
      { no: 28, htmlPrompt: 'A dark nebula consists of <u>a cloud of</u> (A) interstellar dust <u>enough dense</u> (B) to obscure <u>the stars</u> (C) <u>beyond</u> (D) it.', options: ["(A) a cloud of", "(B) enough dense", "(C) the stars", "(D) beyond"], answer: "B" },
      { no: 29, htmlPrompt: '<u>Commercially</u> (A) honey is heated and <u>filtered</u> (B) in order to <u>stabilize</u> (C) and clarify <u>it</u> (D).', options: ["(A) Commercially", "(B) filtered", "(C) stabilize", "(D) it"], answer: "A" },
      { no: 30, htmlPrompt: 'The <u>various</u> (A) parts of the body require <u>so</u> (B) different <u>surgical</u> (C) skills that <u>many</u> (D) surgical specialties have developed.', options: ["(A) various", "(B) so", "(C) surgical", "(D) many"], answer: "B" },
      { no: 31, htmlPrompt: 'One reason birds <u>have been</u> (A) so <u>successful</u> (B) is because of their <u>able</u> (C) to escape from danger <u>quickly</u> (D).', options: ["(A) have been", "(B) successful", "(C) able", "(D) quickly"], answer: "C" },
      { no: 32, htmlPrompt: 'The <u>wood</u> (A) of the rosewood tree <u>is used</u> (B) to <u>do</u> (C) fine <u>musical</u> (D) instruments.', options: ["(A) wood", "(B) is used", "(C) do", "(D) musical"], answer: "C" },
      { no: 33, htmlPrompt: 'Chemical engineering is based <u>on</u> (A) the <u>principles</u> (B) of physics, <u>chemists</u> (C), and <u>mathematics</u> (D).', options: ["(A) on", "(B) principles", "(C) chemists", "(D) mathematics"], answer: "C" },
      { no: 34, htmlPrompt: 'Ballet performers <u>must be</u> (A) believable <u>actors</u> (B) and actresses <u>as well</u> (C) as <u>experts</u> (D) dancers.', options: ["(A) must be", "(B) actors", "(C) as well", "(D) experts"], answer: "D" },
      { no: 35, htmlPrompt: 'Venus, <u>the second</u> (A) planet from the Sun, is <u>exactly almost</u> (B) the <u>same size</u> (C) as <u>the Earth</u> (D).', options: ["(A) the second", "(B) exactly almost", "(C) same size", "(D) the Earth"], answer: "B" },
      { no: 36, htmlPrompt: 'P. T. Barnum opened <u>his own</u> (A) circus in 1871 and <u>become</u> (B) the <u>most famous</u> (C) showman of his <u>time</u> (D).', options: ["(A) his own", "(B) become", "(C) most famous", "(D) time"], answer: "B" },
      { no: 37, htmlPrompt: 'The way a child <u>plays with</u> (A) other children <u>reveals</u> (B) <u>a lots</u> (C) about the child\'s emotional <u>development</u> (D).', options: ["(A) plays with", "(B) reveals", "(C) a lots", "(D) development"], answer: "C" },
      { no: 38, htmlPrompt: 'Sheep <u>have been</u> (A) <u>domesticated</u> (B) for <u>over</u> (C) 5,000 years <u>ago</u> (D).', options: ["(A) have been", "(B) domesticated", "(C) over", "(D) ago"], answer: "D" },
      { no: 39, htmlPrompt: 'Chemical compounds <u>with</u> (A) barium, cobalt, and strontium <u>are</u> (B) responsible <u>to</u> (C) many of the vivid <u>colors</u> (D) in fireworks.', options: ["(A) with", "(B) are", "(C) to", "(D) colors"], answer: "C" },
      { no: 40, htmlPrompt: 'Duke University in North Carolina <u>has</u> (A) an outstanding <u>collecting</u> (B) of documents <u>concerning</u> (C) Southern <u>history</u> (D).', options: ["(A) has", "(B) collecting", "(C) concerning", "(D) history"], answer: "B" }
    ]
  },

  reading: {
    title: "Section 3: Reading Comprehension",
    durationMinutes: 55,
    directions: "In this section you will read five passages. Each one is followed by a number of questions about it. Choose the one best answer, (A), (B), (C), or (D), to each question on the basis of what is stated or implied in that passage.",
    passages: [
      {
        id: "passage-1",
        title: "Passage 1 (Questions 1–11)",
        range: [1, 11],
        lines: [
          "The Sun today is a yellow dwarf star. It is fueled by thermonuclear reactions near its center that convert hydrogen to helium. The Sun has existed in its present state for about 4 billion, 600 million years and is thousands of times larger than the Earth.",
          "By studying other stars, astronomers can predict what the rest of the Sun's life will be like. About 5 billion years from now, the core of the Sun will shrink and become hotter. The surface temperature will fall. The higher temperature of the center will increase the rate of thermonuclear reactions. The outer regions of the Sun will expand approximately 35 million miles, about the distance to Mercury, which is the closest planet to the Sun. The Sun will then be a red giant star. Temperatures on the Earth will become too hot for life to exist.",
          "Once the Sun has used up its thermonuclear energy as a red giant, it will begin to shrink. After it shrinks to the size of the Earth, it will become a white dwarf star. The Sun may throw off huge amounts of gases in violent eruptions called nova explosions as it changes from a red giant to a white dwarf.",
          "After billions of years as a white dwarf, the Sun will have used up all its fuel and will have lost its heat. Such a star is called a black dwarf. After the Sun has become a black dwarf, the Earth will be dark and cold. If any atmosphere remains there, it will have frozen onto the Earth's surface."
        ]
      },
      {
        id: "passage-2",
        title: "Passage 2 (Questions 12–23)",
        range: [12, 23],
        lines: [
          "It is said that George Washington was one of the first to realize how important the building of canals would be to the nation's development. In fact, before he became President, he headed the first company in the United States to build a canal which was to connect the Ohio and Potomac rivers. It was never completed, but it showed the nation the feasibility of canals. As the country expanded westward, settlers in western New York, Pennsylvania, and Ohio needed a means to ship goods. Canals linking natural waterways seemed to offer an effective solution.",
          "In 1791 engineers commissioned by the state of New York investigated the possibility of a canal between Albany on the Hudson River and Buffalo on Lake Erie, which would link the Great Lakes area with the Atlantic seacoast. It would avoid the mountains that served as a barrier to canals from the Delaware and Potomac rivers.",
          "The first attempt to dig the canal, to be called the Erie Canal, was made by private companies, but only a comparatively small portion was built before the project was halted for lack of funds. The cost of the project was an estimated five million dollars, an enormous amount for those days. There was some on-again-off-again Federal funding, but the War of 1812 put an end to this. In 1817 DeWitt Clinton was elected Governor of New York and persuaded the state to finance and build the canal. It was completed in 1825, costing two million dollars more than expected.",
          "The canal rapidly lived up to its sponsors' faith, quickly paying for itself through tolls. It was far more economical than any other form of transportation at the time. It permitted trade between the Great Lakes region and East Coast, robbing the Mississippi River of much of its traffic. It allowed New York to supplant Boston, Philadelphia, and other Eastern cities as the chief center of both domestic and foreign commerce. Cities sprang up along the canal. It also contributed in a number of ways to the North's victory over the South in the Civil War.",
          "An expansion of the canal was planned in 1849. Increased traffic would undoubtedly have warranted its construction had it not been for the development of the railroads."
        ]
      },
      {
        id: "passage-3",
        title: "Passage 3 (Questions 24–33)",
        range: [24, 33],
        lines: [
          "It's a sound you will probably never hear, a sickened tree sending out a distress signal. But a group of scientists has heard the cries, and they think some insects also hear the trees and are drawn to them like vultures to a dying animal.",
          "Researchers with the U.S. Department of Agriculture's Forest Service fastened sensors to the bark of parched trees and clearly heard distress calls. According to one of the scientists, most drought-stricken trees transmit their plight in the 50- to 500-kilohertz range. (The unaided human ear can detect no more than 20 kilohertz.) Red oak, maple, white pine, and birch all make slightly different sounds in the form of vibrations at the surface of the wood.",
          "The scientists think that the vibrations are created when the water columns inside tubes that run the length of the tree break, a result of too little water flowing through them. These fractured columns send out distinctive vibration patterns. Because some insects communicate at ultrasonic frequencies, they may pick up the trees' vibrations and attack the weakened trees. Researchers are now running tests with potted trees that have been deprived of water to see if the sound is what attracts the insects. \"Water-stressed trees also smell differently from other trees, and they experience thermal changes, so insects could be responding to something other than sound,\" one scientist said."
        ]
      },
      {
        id: "passage-4",
        title: "Passage 4 (Questions 34–41)",
        range: [34, 41],
        lines: [
          "The concepts of analogy and homology are probably easier to exemplify than to define. When different species are structurally compared, certain features can be described as either analogous or homologous. For example, flight requires certain rigid aeronautical principles of design, yet birds, bats, and insects have all conquered the air. The wings of all three types of animals derive from different embryological structures, but they perform the same functions. In this case, the flight organs of these creatures can be said to be analogous. In contrast, features that arise from the same structures in the embryo but are used in different functions are said to be homologous. The pectoral fins of a fish, the wings of a bird, and the forelimbs of a mammal are all homologous structures. They are genetically related in the sense that both the forelimb and the wing evolved from the fin."
        ]
      },
      {
        id: "passage-5",
        title: "Passage 5 (Questions 42–50)",
        range: [42, 50],
        lines: [
          "Probably the most famous film commenting on twentieth-century technology is Modern Times, made in 1936. Charlie Chaplin was motivated to make the film by a reporter who, while interviewing him, happened to describe working conditions in industrial Detroit. Chaplin was told that healthy young farm boys were lured to the city to work on automotive assembly lines. Within four or five years, these young men's health was destroyed by the stress of work in the factories.",
          "The film opens with a shot of a mass of sheep making their way down a crowded ramp. Abruptly the scene shifts to a scene of factory workers jostling one another on their way to a factory. However, the rather bitter note of criticism in the implied comparison is not sustained. It is replaced by a gentler note of satire. Chaplin prefers to entertain rather than lecture.",
          "Scenes of factory interiors account for only about one-third of the footage of Modern Times, but they contain some of the most pointed social commentary as well as the most comic situations. No one who has seen the film can ever forget Chaplin vainly trying to keep pace with the fast-moving conveyor belt, almost losing his mind in the process. Another popular scene involves an automatic feeding machine brought to the assembly line so that workers need not interrupt their labor to eat. The feeding machine malfunctions, hurling food at Chaplin, who is strapped into his position on the assembly line and cannot escape. This serves to illustrate people's utter helplessness in the face of machines that are meant to serve their basic needs.",
          "Clearly, Modern Times has its faults, but it remains the best film treating technology within a social context. It does not offer a radical social message, but it does accurately reflect the sentiments of many who feel they are victims of an over-mechanized world."
        ]
      }
    ],
    questions: [
      // Passage 1 (1-11)
      { no: 1, passageId: "passage-1", prompt: "What is the primary purpose of this passage?", options: ["To alert people to the dangers posed by the Sun", "To discuss conditions on Earth in the far future", "To present a theory about red giant stars", "To describe changes that the Sun will go through"], answer: "D" },
      { no: 2, passageId: "passage-1", prompt: "The word \"fueled\" in line 1 is closest in meaning to", options: ["powered", "bombarded", "created", "propelled"], answer: "A" },
      { no: 3, passageId: "passage-1", prompt: "The word \"state\" in line 3 is closest in meaning to", options: ["shape", "condition", "location", "size"], answer: "B" },
      { no: 4, passageId: "passage-1", prompt: "It can be inferred from the passage that the Sun", options: ["is approximately halfway through its life as a yellow dwarf", "has been in existence for 10 billion years", "is rapidly changing in size and brightness", "will continue as a yellow dwarf for another 10 billion years"], answer: "A" },
      { no: 5, passageId: "passage-1", prompt: "What will probably be the first stage of change as the Sun becomes a red giant?", options: ["Its core will cool off and use less fuel.", "Its surface will become hotter and shrink.", "It will throw off huge amounts of gases.", "Its center will grow smaller and hotter."], answer: "D" },
      { no: 6, passageId: "passage-1", prompt: "When the Sun becomes a red giant, what will conditions be like on Earth?", options: ["Its atmosphere will freeze and become solid.", "It will be enveloped in the expanding surface of the Sun.", "It will become too hot for life to exist.", "It will be nearly destroyed by nova explosions."], answer: "C" },
      { no: 7, passageId: "passage-1", prompt: "As a white dwarf, the Sun will be", options: ["the same size as the planet Mercury", "thousands of times smaller than it is today", "around 35 million miles in diameter", "cold and dark"], answer: "B" },
      { no: 8, passageId: "passage-1", prompt: "According to the passage, which of the following best describes the sequence of stages that the Sun will pass through?", options: ["Yellow dwarf, white dwarf, red giant, black giant", "Red giant, white dwarf, red dwarf, nova explosion", "Yellow dwarf, red giant, white dwarf, black dwarf", "White dwarf, red giant, black dwarf, yellow dwarf"], answer: "C" },
      { no: 9, passageId: "passage-1", prompt: "The phrase \"throw off\" in paragraph 3 is closest in meaning to", options: ["eject", "burn up", "convert", "let in"], answer: "A" },
      { no: 10, passageId: "passage-1", prompt: "The word \"there\" in the last sentence refers to", options: ["our own planet", "the outer surface of the Sun", "the core of a black dwarf", "the planet Mercury"], answer: "A" },
      { no: 11, passageId: "passage-1", prompt: "Which of the following best describes the tone of the passage?", options: ["Alarmed", "Pessimistic", "Comic", "Objective"], answer: "D" },

      // Passage 2 (12-23)
      { no: 12, passageId: "passage-2", prompt: "Why does the author most likely mention George Washington in the first paragraph?", options: ["He was President at the time the Erie Canal was built.", "He was involved in pioneering efforts to build canals.", "He successfully opened the first canal in the United States.", "He commissioned engineers to study the possibility of building the Erie Canal."], answer: "B" },
      { no: 13, passageId: "passage-2", prompt: "The word \"feasibility\" in paragraph 1 is closest in meaning to", options: ["profitability", "difficulty", "possibility", "capability"], answer: "C" },
      { no: 14, passageId: "passage-2", prompt: "According to the passage, the Erie Canal connected the", options: ["Potomac and Ohio rivers", "Hudson River and Lake Erie", "Delaware and Potomac rivers", "Atlantic Ocean and the Hudson River"], answer: "B" },
      { no: 15, passageId: "passage-2", prompt: "Which of the following is closest in meaning to the word \"comparatively\" in paragraph 3?", options: ["Relatively", "Contrarily", "Incredibly", "Considerably"], answer: "A" },
      { no: 16, passageId: "passage-2", prompt: "The phrase \"on-again-off-again\" in paragraph 3 could be replaced by which of the following with the least change in meaning?", options: ["Intermittent", "Unsolicited", "Ineffectual", "Gradual"], answer: "A" },
      { no: 17, passageId: "passage-2", prompt: "The completion of the Erie Canal was financed by", options: ["the state of New York", "private companies", "the federal government", "DeWitt Clinton"], answer: "A" },
      { no: 18, passageId: "passage-2", prompt: "The actual cost of building the Erie Canal was", options: ["five million dollars", "less than had been estimated", "seven million dollars", "more than could be repaid"], answer: "C" },
      { no: 19, passageId: "passage-2", prompt: "The word \"tolls\" in paragraph 4 is closest in meaning to which of the following?", options: ["Jobs", "Grants", "Links", "Fees"], answer: "D" },
      { no: 20, passageId: "passage-2", prompt: "Which of the following is NOT given in the fourth paragraph as an effect of the building of the Erie Canal?", options: ["It allowed the East Coast to trade with the Great Lakes area.", "It took water traffic away from the Mississippi River.", "It helped determine the outcome of the Civil War.", "It established Boston and Philadelphia as the most important centers of trade."], answer: "D" },
      { no: 21, passageId: "passage-2", prompt: "What can be inferred about railroads in 1849 from the information in the last paragraph?", options: ["They were being planned but had not yet been built.", "They were seriously underdeveloped.", "They had begun to compete with the Erie Canal for traffic.", "They were weakened by the expansion of the canal."], answer: "C" },
      { no: 22, passageId: "passage-2", prompt: "The word \"warranted\" in the last paragraph is closest in meaning to", options: ["guaranteed", "justified", "hastened", "prevented"], answer: "B" },
      { no: 23, passageId: "passage-2", prompt: "At what point in the passage does the author focus on the beginning of construction of the Erie Canal?", options: ["Paragraph 1 (Lines 3–5)", "Paragraph 2 (Lines 10–13)", "Paragraph 3 (Lines 16–18)", "Paragraph 4 (Lines 25–26)"], answer: "C" },

      // Passage 3 (24-33)
      { no: 24, passageId: "passage-3", prompt: "Which of the following is the main topic of the passage?", options: ["The vibrations produced by insects", "The mission of the U.S. Forest Service", "The effect of insects on trees", "The sounds made by distressed trees"], answer: "D" },
      { no: 25, passageId: "passage-3", prompt: "The word \"them\" in line 4 refers to", options: ["trees", "scientists", "insects", "cries"], answer: "A" },
      { no: 26, passageId: "passage-3", prompt: "The word \"parched\" in paragraph 2 is closest in meaning to which of the following?", options: ["Burned", "Dehydrated", "Recovered", "Fallen"], answer: "B" },
      { no: 27, passageId: "passage-3", prompt: "The word \"plight\" in paragraph 2 is closest in meaning to", options: ["signal", "condition", "need", "agony"], answer: "B" },
      { no: 28, passageId: "passage-3", prompt: "It can be inferred from the passage that the sounds produced by the trees", options: ["serve as a form of communication with other trees", "are the same no matter what type of tree produces them", "cannot be heard by the unaided human ear", "fall into the 1–20 kilohertz range"], answer: "C" },
      { no: 29, passageId: "passage-3", prompt: "The word \"fractured\" in paragraph 3 is closest in meaning to", options: ["long", "blocked", "hollow", "broken"], answer: "D" },
      { no: 30, passageId: "passage-3", prompt: "Which of the following could be considered a cause of the trees' distress signals?", options: ["Torn roots", "Attacks by insects", "Experiments by scientists", "Lack of water"], answer: "D" },
      { no: 31, passageId: "passage-3", prompt: "In paragraph 3, the phrase \"pick up\" could best be replaced by which of the following?", options: ["Perceive", "Lift", "Transmit", "Attack"], answer: "A" },
      { no: 32, passageId: "passage-3", prompt: "All of the following are mentioned as possible factors in drawing insects to weakened trees EXCEPT", options: ["thermal changes", "smells", "sounds", "changes in color"], answer: "D" },
      { no: 33, passageId: "passage-3", prompt: "It can be inferred that, at the time the passage was written, research concerning the distress signals of trees", options: ["had been conducted many years earlier", "had been unproductive up to then", "was continuing", "was no longer sponsored by the government"], answer: "C" },

      // Passage 4 (34-41)
      { no: 34, passageId: "passage-4", prompt: "Which of the following best describes the organization of the passage?", options: ["A contrast is drawn between two concepts by means of examples.", "A general concept is introduced, examples are given, and a conclusion is offered.", "Two definitions of the same concept are compared.", "Two proposals are suggested and support for both is offered."], answer: "A" },
      { no: 35, passageId: "passage-4", prompt: "According to the passage, the concepts of analogy and homology are", options: ["difficult to understand", "easier to understand through examples than through definitions", "impossible to explain", "simple to define but hard to apply"], answer: "B" },
      { no: 36, passageId: "passage-4", prompt: "The word \"rigid\" in line 4 is closest in meaning to", options: ["inflexible", "ideal", "unnatural", "steep"], answer: "A" },
      { no: 37, passageId: "passage-4", prompt: "According to the information provided in the passage, which of the following would most probably be considered analogous?", options: ["A shark's fin and a tiger's claws", "A man's arms and a bird's wings", "A monkey's tail and an elephant's tail", "A spider's legs and a horse's legs"], answer: "D" },
      { no: 38, passageId: "passage-4", prompt: "According to the passage, one way in which homologous organs differ from analogous organs is that they", options: ["are genetically related", "are only found in highly developed animals", "perform the same general functions", "come from different embryological structures"], answer: "A" },
      { no: 39, passageId: "passage-4", prompt: "As used throughout the passage, the term \"structures\" most nearly means", options: ["buildings", "features of an animal's anatomy", "organizational principles", "units of grammar"], answer: "B" },
      { no: 40, passageId: "passage-4", prompt: "The word \"sense\" in the last sentence is closest in meaning to", options: ["feeling", "logic", "meaning", "perception"], answer: "C" },
      { no: 41, passageId: "passage-4", prompt: "Where in the passage does the author first focus his discussion on the concept of homology?", options: ["Lines 2–4", "Lines 6–8", "Lines 9–11", "Lines 13–14"], answer: "C" },

      // Passage 5 (42-50)
      { no: 42, passageId: "passage-5", prompt: "The author's main purpose in writing this passage is to", options: ["criticize the factory system of the 1930's", "analyze an important film", "explain Chaplin's style of acting", "discuss how film reveals the benefits of technology"], answer: "B" },
      { no: 43, passageId: "passage-5", prompt: "According to the passage, Chaplin got the idea for the film Modern Times from", options: ["a newspaper article", "a scene in a movie", "a job he had once held", "a conversation with a reporter"], answer: "D" },
      { no: 44, passageId: "passage-5", prompt: "The word \"abruptly\" in paragraph 2 is closest in meaning to", options: ["suddenly", "mysteriously", "finally", "predictably"], answer: "A" },
      { no: 45, passageId: "passage-5", prompt: "It can be inferred from the passage that two-thirds of the film Modern Times", options: ["is completely unforgettable", "takes place outside a factory", "is more critical than the other third", "entertains the audience more than the other third"], answer: "B" },
      { no: 46, passageId: "passage-5", prompt: "Which of the following could best replace the phrase \"losing his mind\" in paragraph 3?", options: ["Getting fired", "Doing his job", "Going insane", "Falling behind"], answer: "C" },
      { no: 47, passageId: "passage-5", prompt: "The word \"This\" in paragraph 3 refers to which of the following?", options: ["The machine", "The food", "The assembly line", "The scene"], answer: "D" },
      { no: 48, passageId: "passage-5", prompt: "According to the passage, the purpose of the scene involving the feeding machine is to show people's", options: ["ingenuity", "adaptability", "helplessness", "independence"], answer: "C" },
      { no: 49, passageId: "passage-5", prompt: "The word \"utter\" in paragraph 3 is closest in meaning to which of the following?", options: ["Notable", "Complete", "Regrettable", "Necessary"], answer: "B" },
      { no: 50, passageId: "passage-5", prompt: "The author would probably be LEAST likely to use which of the following words to describe the film Modern Times?", options: ["Revolutionary", "Entertaining", "Memorable", "Satirical"], answer: "A" }
    ]
  }
};

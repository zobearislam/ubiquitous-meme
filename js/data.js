// ============================================================
// LEARNIFY – CONTENT DATA
// Edit this file to add courses, lessons, quizzes & games.
// ============================================================

const DATA = {
  courses: [
    {
      id: "ancient-history",
      name: "Ancient Civilizations",
      icon: "🏛️",
      description: "Explore Egypt, Rome, Greece and the foundations of human civilization.",
      color: "#e8f0e9",
      lessons: ["hist-egypt", "hist-rome", "hist-greece"]
    },
    {
      id: "world-geography",
      name: "World Geography",
      icon: "🌍",
      description: "Continents, oceans, countries and the physical world around us.",
      color: "#e3f2fd",
      lessons: ["geo-continents", "geo-oceans", "geo-countries"]
    },
    {
      id: "basic-science",
      name: "Science Foundations",
      icon: "🔬",
      description: "Space, living things, and the forces that shape our world.",
      color: "#f3e5f5",
      lessons: ["sci-solar", "sci-biology", "sci-forces"]
    },
    {
      id: "mathematics",
      name: "Essential Math",
      icon: "📐",
      description: "Numbers, operations, fractions and practical problem solving.",
      color: "#fff3e0",
      lessons: ["math-basics", "math-fractions", "math-percent"]
    },
    {
      id: "english-language",
      name: "English Language",
      icon: "📖",
      description: "Grammar, vocabulary and clear communication skills.",
      color: "#e8eaf6",
      lessons: ["eng-grammar", "eng-vocab", "eng-writing"]
    },
    {
      id: "art-history",
      name: "Art Through Time",
      icon: "🎨",
      description: "Famous movements, artists and the stories behind great works.",
      color: "#fce4ec",
      lessons: ["art-renaissance", "art-impressionism"]
    },
    {
      id: "technology",
      name: "Technology Basics",
      icon: "💻",
      description: "Computers, the internet and how digital tools work.",
      color: "#e0f2f1",
      lessons: ["tech-computers", "tech-internet"]
    },
    {
      id: "human-body",
      name: "The Human Body",
      icon: "🫀",
      description: "Organs, systems and how your body keeps you alive.",
      color: "#fbe9e7",
      lessons: ["body-organs", "body-systems"]
    }
  ],

  lessons: {
    // ——— Ancient Civilizations ———
    "hist-egypt": {
      id: "hist-egypt",
      title: "Ancient Egypt",
      icon: "🏺",
      description: "Pharaohs, pyramids and life along the Nile.",
      xp: 35,
      info: {
        title: "Life Along the Nile",
        content: "Ancient Egypt grew along the Nile River for more than 3000 years. Every year the river flooded, leaving rich black soil that made farming possible in the desert.\n\nEgyptians built massive pyramids as tombs for their pharaohs. The Great Pyramid of Giza, built for Pharaoh Khufu, is the only one of the Seven Wonders of the Ancient World still standing.\n\nThey wrote with hieroglyphs — picture symbols carved on stone or painted on papyrus. Religion was central to daily life, and they believed in an afterlife where the soul would need a preserved body, which is why they practiced mummification.\n\nKey figures include Ramses II, Hatshepsut, and Cleopatra VII, the last active ruler of the Ptolemaic Kingdom."
      },
      quizzes: ["q-egypt-1", "q-egypt-2"]
    },
    "hist-rome": {
      id: "hist-rome",
      title: "The Roman Empire",
      icon: "⚔️",
      description: "From a small city to a vast empire across three continents.",
      xp: 35,
      info: {
        title: "Rise of Rome",
        content: "Rome began as a small settlement on the Tiber River in Italy. According to legend it was founded in 753 BCE by Romulus. Over centuries it grew from a kingdom to a republic, then into a powerful empire.\n\nAt its height the Roman Empire controlled lands from Britain to Egypt and from Spain to the Middle East. Latin became the language of law, government and scholarship across Europe.\n\nRomans were famous for engineering: roads, aqueducts, the Colosseum, and concrete. Julius Caesar expanded Rome’s power but was assassinated in 44 BCE. His adopted heir Octavian became Augustus, the first emperor.\n\nThe Western Roman Empire eventually fell in 476 CE, but its laws, language and architecture still influence the modern world."
      },
      quizzes: ["q-rome-1"]
    },
    "hist-greece": {
      id: "hist-greece",
      title: "Ancient Greece",
      icon: "🏛️",
      description: "Democracy, philosophy and the roots of Western culture.",
      xp: 30,
      info: {
        title: "The Greek Legacy",
        content: "Ancient Greece was not one country but many city-states such as Athens, Sparta, and Corinth. Athens is often called the birthplace of democracy because free male citizens could vote on laws.\n\nGreek thinkers like Socrates, Plato and Aristotle asked deep questions about knowledge, ethics and government. Their ideas still shape philosophy and science today.\n\nThe Greeks also gave us the Olympic Games, classical architecture (columns and temples), and epic stories such as the Iliad and the Odyssey. Alexander the Great later spread Greek culture across a huge empire from Egypt to India."
      },
      quizzes: ["q-greece-1"]
    },

    // ——— Geography ———
    "geo-continents": {
      id: "geo-continents",
      title: "The Continents",
      icon: "🗺️",
      description: "Learn the seven continents and their key features.",
      xp: 25,
      info: {
        title: "Seven Continents",
        content: "Earth’s land is divided into seven continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia (sometimes called Oceania).\n\nAsia is the largest by both area and population. Africa is the second largest and has the most countries. Antarctica is covered almost entirely by ice and has no permanent residents.\n\nEurope and Asia share the same landmass (Eurasia) but are treated as separate continents for historical and cultural reasons. Australia is the smallest continent and is also a single country."
      },
      quizzes: ["q-continents"]
    },
    "geo-oceans": {
      id: "geo-oceans",
      title: "Oceans of the World",
      icon: "🌊",
      description: "The five oceans and why they matter.",
      xp: 25,
      info: {
        title: "Earth’s Oceans",
        content: "About 71% of Earth’s surface is covered by ocean. There are five oceans: Pacific, Atlantic, Indian, Southern (Antarctic), and Arctic.\n\nThe Pacific is the largest and deepest. The Atlantic separates the Americas from Europe and Africa. The Indian Ocean is the warmest on average. The Southern Ocean surrounds Antarctica, and the Arctic Ocean is the smallest and shallowest.\n\nOceans regulate climate, produce much of the oxygen we breathe (via phytoplankton), and provide food and transport routes for billions of people."
      },
      quizzes: ["q-oceans"]
    },
    "geo-countries": {
      id: "geo-countries",
      title: "Countries & Capitals",
      icon: "🏙️",
      description: "Major countries and their capital cities.",
      xp: 25,
      info: {
        title: "Capitals Matter",
        content: "A capital city is usually the seat of government. Some capitals are also the largest city (like Tokyo or London), while others are not (Canberra in Australia, Brasília in Brazil).\n\nKnowing capitals helps with news, travel and understanding world events. There are nearly 200 independent countries today, each with its own capital."
      },
      quizzes: ["q-capitals"]
    },

    // ——— Science ———
    "sci-solar": {
      id: "sci-solar",
      title: "The Solar System",
      icon: "🪐",
      description: "Planets, the Sun and our place in space.",
      xp: 30,
      info: {
        title: "Our Cosmic Neighborhood",
        content: "The solar system formed about 4.6 billion years ago from a cloud of gas and dust. At the center is the Sun, a star that holds everything in orbit with its gravity.\n\nThere are eight planets. The inner rocky planets are Mercury, Venus, Earth and Mars. The outer gas and ice giants are Jupiter, Saturn, Uranus and Neptune.\n\nJupiter is the largest planet. Saturn is famous for its bright rings. Earth is the only planet known to support life. Pluto was reclassified as a dwarf planet in 2006.\n\nMoons, asteroids, comets and the Kuiper Belt are also part of the solar system."
      },
      quizzes: ["q-solar"]
    },
    "sci-biology": {
      id: "sci-biology",
      title: "Introduction to Biology",
      icon: "🧬",
      description: "Cells, living things and the building blocks of life.",
      xp: 30,
      info: {
        title: "What Is Life?",
        content: "Biology is the study of living things. All living organisms are made of cells — the basic unit of life. Some organisms are single-celled (like bacteria); others are made of trillions of cells (like humans).\n\nLiving things grow, reproduce, respond to their environment, and use energy. DNA carries the genetic instructions that make each organism unique.\n\nBiology includes many fields: zoology (animals), botany (plants), microbiology, genetics and ecology. Understanding biology helps us improve medicine, food and conservation."
      },
      quizzes: ["q-biology"]
    },
    "sci-forces": {
      id: "sci-forces",
      title: "Forces and Motion",
      icon: "⚙️",
      description: "Gravity, friction and how things move.",
      xp: 25,
      info: {
        title: "Why Things Move",
        content: "A force is a push or a pull. Forces can make objects start moving, stop, speed up, slow down or change direction.\n\nGravity pulls objects toward each other. On Earth it gives us weight. Friction resists motion when surfaces rub together. Balanced forces cancel out; unbalanced forces cause acceleration.\n\nIsaac Newton’s three laws of motion describe how forces and motion are related. They are still the foundation of classical physics."
      },
      quizzes: ["q-forces"]
    },

    // ——— Math ———
    "math-basics": {
      id: "math-basics",
      title: "Numbers & Operations",
      icon: "➕",
      description: "Addition, subtraction, multiplication and division.",
      xp: 20,
      info: {
        title: "The Four Operations",
        content: "Arithmetic is built on four basic operations:\n\n• Addition (+) combines quantities.\n• Subtraction (−) finds the difference.\n• Multiplication (×) is repeated addition.\n• Division (÷) splits a quantity into equal parts.\n\nMastering these operations is the foundation for almost every other area of mathematics, from fractions to algebra."
      },
      quizzes: ["q-math-basics"]
    },
    "math-fractions": {
      id: "math-fractions",
      title: "Fractions",
      icon: "🍕",
      description: "Parts of a whole, simplifying and comparing fractions.",
      xp: 25,
      info: {
        title: "Understanding Fractions",
        content: "A fraction represents a part of a whole. The top number is the numerator (how many parts you have). The bottom number is the denominator (how many equal parts the whole is divided into).\n\nFor example, 3/4 means three out of four equal parts. Fractions can be simplified by dividing numerator and denominator by the same number. Equivalent fractions look different but have the same value (1/2 = 2/4 = 3/6)."
      },
      quizzes: ["q-fractions"]
    },
    "math-percent": {
      id: "math-percent",
      title: "Percentages",
      icon: "%",
      description: "What percent means and how to calculate it.",
      xp: 25,
      info: {
        title: "Per Cent = Per Hundred",
        content: "Percent means “out of one hundred.” 25% is the same as 25/100 or 1/4.\n\nPercentages are used for discounts, test scores, interest rates and statistics. To find a percentage of a number, convert the percent to a decimal and multiply. For example, 20% of 50 = 0.20 × 50 = 10."
      },
      quizzes: ["q-percent"]
    },

    // ——— English ———
    "eng-grammar": {
      id: "eng-grammar",
      title: "Basic Grammar",
      icon: "📝",
      description: "Nouns, verbs, adjectives and sentence structure.",
      xp: 25,
      info: {
        title: "Building Blocks of Sentences",
        content: "English sentences are built from parts of speech:\n\n• Nouns name people, places, things or ideas (city, happiness).\n• Verbs show actions or states (run, is, become).\n• Adjectives describe nouns (blue, tall, ancient).\n• Adverbs describe verbs, adjectives or other adverbs (quickly, very).\n\nA complete sentence usually needs at least a subject and a verb. Good grammar helps your meaning stay clear."
      },
      quizzes: ["q-grammar"]
    },
    "eng-vocab": {
      id: "eng-vocab",
      title: "Useful Vocabulary",
      icon: "📚",
      description: "Expand everyday and academic word knowledge.",
      xp: 20,
      info: {
        title: "Why Vocabulary Matters",
        content: "A strong vocabulary helps you understand what you read and express ideas more precisely. Learning words in context — through reading and listening — is more effective than memorizing lists alone.\n\nPrefixes (un-, re-, pre-) and suffixes (-tion, -able, -ly) can help you unlock the meaning of new words."
      },
      quizzes: ["q-vocab"]
    },
    "eng-writing": {
      id: "eng-writing",
      title: "Clear Writing",
      icon: "✍️",
      description: "How to organize ideas and write with clarity.",
      xp: 25,
      info: {
        title: "Write So Others Understand",
        content: "Clear writing has a purpose, a logical order and simple language. Start with a main idea, support it with reasons or examples, and finish with a short conclusion.\n\nShort sentences are often stronger than long ones. Avoid unnecessary words. Read your writing aloud to catch awkward phrases."
      },
      quizzes: ["q-writing"]
    },

    // ——— Art ———
    "art-renaissance": {
      id: "art-renaissance",
      title: "The Renaissance",
      icon: "🖼️",
      description: "A rebirth of art, science and human creativity.",
      xp: 30,
      info: {
        title: "Rebirth in Europe",
        content: "The Renaissance (roughly 1400–1600) began in Italy and spread across Europe. Artists rediscovered classical Greek and Roman ideas and developed new techniques such as perspective, realistic anatomy and the use of light and shadow.\n\nLeonardo da Vinci, Michelangelo and Raphael are among its most famous figures. Leonardo’s Mona Lisa and Michelangelo’s Sistine Chapel ceiling remain icons of human creativity.\n\nThe Renaissance was not only about art — it also advanced science, exploration and literature."
      },
      quizzes: ["q-renaissance"]
    },
    "art-impressionism": {
      id: "art-impressionism",
      title: "Impressionism",
      icon: "🌅",
      description: "Light, color and everyday scenes in a new style.",
      xp: 25,
      info: {
        title: "Capturing a Moment",
        content: "Impressionism emerged in France in the late 1800s. Artists such as Claude Monet, Pierre-Auguste Renoir and Edgar Degas painted outdoors and focused on light, atmosphere and ordinary life rather than grand historical scenes.\n\nThey used visible brushstrokes and bright, unmixed colors. The name “Impressionism” came from Monet’s painting Impression, Sunrise. At first critics mocked the style; today it is one of the most loved movements in art history."
      },
      quizzes: ["q-impressionism"]
    },

    // ——— Technology ———
    "tech-computers": {
      id: "tech-computers",
      title: "How Computers Work",
      icon: "🖥️",
      description: "Hardware, software and the basics of computing.",
      xp: 25,
      info: {
        title: "Inside a Computer",
        content: "A computer takes input, processes it, stores data and produces output. Key hardware includes the CPU (the “brain”), memory (RAM), storage (SSD or hard drive), and input/output devices such as keyboard, mouse and screen.\n\nSoftware is the set of instructions that tells the hardware what to do. The operating system (Windows, macOS, Linux) manages resources, while applications perform specific tasks."
      },
      quizzes: ["q-computers"]
    },
    "tech-internet": {
      id: "tech-internet",
      title: "The Internet",
      icon: "🌐",
      description: "How the web connects the world.",
      xp: 25,
      info: {
        title: "A Network of Networks",
        content: "The internet is a global network of connected computers. It uses standardized protocols (especially TCP/IP) so that devices can exchange data.\n\nThe World Wide Web is one service that runs on the internet. Websites are identified by URLs and located using the Domain Name System (DNS). Browsers request pages from servers and display them.\n\nEmail, streaming, online games and cloud storage all rely on the same underlying network."
      },
      quizzes: ["q-internet"]
    },

    // ——— Human Body ———
    "body-organs": {
      id: "body-organs",
      title: "Major Organs",
      icon: "❤️",
      description: "Heart, lungs, brain and other vital organs.",
      xp: 30,
      info: {
        title: "Organs That Keep You Alive",
        content: "An organ is a group of tissues that performs a specific job.\n\n• The heart pumps blood through the body.\n• The lungs exchange oxygen and carbon dioxide.\n• The brain controls thought, movement and automatic functions.\n• The liver processes nutrients and detoxifies chemicals.\n• The kidneys filter blood and produce urine.\n\nAll organs work together. Damage to one often affects others."
      },
      quizzes: ["q-organs"]
    },
    "body-systems": {
      id: "body-systems",
      title: "Body Systems",
      icon: "🦴",
      description: "How systems cooperate to keep you healthy.",
      xp: 30,
      info: {
        title: "Systems Working Together",
        content: "The human body is organized into systems:\n\n• Circulatory – heart and blood vessels\n• Respiratory – lungs and airways\n• Digestive – breaks down food\n• Nervous – brain, spinal cord, nerves\n• Skeletal – bones and support\n• Muscular – movement\n• Immune – defense against disease\n\nThese systems constantly interact. For example, the respiratory and circulatory systems work together to deliver oxygen to every cell."
      },
      quizzes: ["q-systems"]
    },

    // ——— Independent lessons ———
    "indep-climate": {
      id: "indep-climate",
      title: "Climate & Weather",
      icon: "🌦️",
      description: "Difference between weather and climate, and why it matters.",
      xp: 20,
      independent: true,
      info: {
        title: "Weather vs Climate",
        content: "Weather is the day-to-day state of the atmosphere — temperature, rain, wind, clouds. Climate is the average weather pattern of a region over many years (usually 30+ years).\n\nA single hot day is weather. A long-term rise in global average temperature is a change in climate. Understanding both helps us prepare for storms, plan agriculture and respond to climate change."
      },
      quizzes: ["q-climate"]
    },
    "indep-money": {
      id: "indep-money",
      title: "Money Basics",
      icon: "💰",
      description: "Saving, spending and simple financial literacy.",
      xp: 20,
      independent: true,
      info: {
        title: "Smart Money Habits",
        content: "Money is a tool for exchanging value. Key ideas:\n\n• Income is money you receive.\n• Expenses are money you spend.\n• Saving means setting money aside for future needs.\n• A budget is a plan for how you will use your money.\n\nStarting simple habits early — tracking spending, saving a little regularly — builds financial confidence over time."
      },
      quizzes: ["q-money"]
    }
  },

  quizzes: {
    "q-egypt-1": {
      id: "q-egypt-1",
      title: "Egypt Basics",
      questions: [
        { type: "multiple", text: "Which river was central to Ancient Egyptian civilization?", options: ["Amazon", "Nile", "Yangtze", "Danube"], correct: 1, explanation: "The Nile provided water, fertile soil and transportation." },
        { type: "truefalse", text: "The pyramids were built primarily as temples for public worship.", correct: false, explanation: "They were built as tombs for pharaohs." },
        { type: "fill", text: "The modern capital of Egypt is ______.", correct: ["cairo", "Cairo"] },
        { type: "multiple", text: "Who was typically buried inside the great pyramids?", options: ["Farmers", "Pharaohs", "Merchants", "Soldiers"], correct: 1 },
        { type: "truefalse", text: "Hieroglyphs were the writing system of Ancient Egypt.", correct: true }
      ]
    },
    "q-egypt-2": {
      id: "q-egypt-2",
      title: "Egypt Challenge",
      questions: [
        { type: "multiple", text: "Which structure is the oldest of the Seven Wonders still standing?", options: ["Colossus of Rhodes", "Great Pyramid of Giza", "Hanging Gardens", "Lighthouse of Alexandria"], correct: 1 },
        { type: "fill", text: "Ancient Egyptians wrote using symbols called ______.", correct: ["hieroglyphs", "Hieroglyphs", "hieroglyphics"] },
        { type: "truefalse", text: "The Sphinx has the body of a lion and the head of a human.", correct: true },
        { type: "multiple", text: "What material was commonly used for writing?", options: ["Papyrus", "Plastic", "Metal sheets only", "Glass"], correct: 0 },
        { type: "truefalse", text: "Cleopatra was the last active ruler of the Ptolemaic Kingdom.", correct: true }
      ]
    },
    "q-rome-1": {
      id: "q-rome-1",
      title: "Rome Basics",
      questions: [
        { type: "multiple", text: "Rome was founded on which river?", options: ["Tiber", "Po", "Arno", "Rhine"], correct: 0 },
        { type: "truefalse", text: "Julius Caesar was the first emperor of Rome.", correct: false, explanation: "Augustus (Octavian) is considered the first emperor." },
        { type: "fill", text: "The language of the Romans was ______.", correct: ["latin", "Latin"] },
        { type: "multiple", text: "What was the large arena in Rome called?", options: ["Parthenon", "Colosseum", "Pantheon", "Forum"], correct: 1 },
        { type: "truefalse", text: "At its height the Roman Empire controlled parts of three continents.", correct: true }
      ]
    },
    "q-greece-1": {
      id: "q-greece-1",
      title: "Greece Basics",
      questions: [
        { type: "multiple", text: "Which city-state is often called the birthplace of democracy?", options: ["Sparta", "Athens", "Corinth", "Thebes"], correct: 1 },
        { type: "truefalse", text: "Ancient Greece was a single unified country.", correct: false, explanation: "It was made up of many independent city-states." },
        { type: "fill", text: "The famous Greek philosopher who taught Plato was ______.", correct: ["socrates", "Socrates"] },
        { type: "multiple", text: "Who spread Greek culture across a vast empire?", options: ["Julius Caesar", "Alexander the Great", "Ramses II", "Augustus"], correct: 1 },
        { type: "truefalse", text: "The Olympic Games began in ancient Greece.", correct: true }
      ]
    },
    "q-continents": {
      id: "q-continents",
      title: "Continents Quiz",
      questions: [
        { type: "multiple", text: "How many continents are there?", options: ["5", "6", "7", "8"], correct: 2 },
        { type: "truefalse", text: "Asia is the largest continent by area and population.", correct: true },
        { type: "fill", text: "The continent covered almost entirely by ice is ______.", correct: ["antarctica", "Antarctica"] },
        { type: "multiple", text: "Which is the smallest continent?", options: ["Europe", "Australia", "Antarctica", "South America"], correct: 1 },
        { type: "truefalse", text: "Europe and Asia share the same landmass.", correct: true }
      ]
    },
    "q-oceans": {
      id: "q-oceans",
      title: "Oceans Quiz",
      questions: [
        { type: "multiple", text: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
        { type: "truefalse", text: "About 71% of Earth’s surface is covered by ocean.", correct: true },
        { type: "fill", text: "The smallest ocean is the ______ Ocean.", correct: ["arctic", "Arctic"] },
        { type: "multiple", text: "How many oceans are there?", options: ["3", "4", "5", "6"], correct: 2 },
        { type: "truefalse", text: "The Southern Ocean surrounds Antarctica.", correct: true }
      ]
    },
    "q-capitals": {
      id: "q-capitals",
      title: "Capitals Quiz",
      questions: [
        { type: "multiple", text: "What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correct: 2 },
        { type: "truefalse", text: "Canberra is the capital of Australia.", correct: true },
        { type: "fill", text: "The capital of France is ______.", correct: ["paris", "Paris"] },
        { type: "multiple", text: "What is the capital of Egypt?", options: ["Cairo", "Alexandria", "Giza", "Luxor"], correct: 0 },
        { type: "truefalse", text: "Brasília is the capital of Brazil.", correct: true }
      ]
    },
    "q-solar": {
      id: "q-solar",
      title: "Solar System Quiz",
      questions: [
        { type: "multiple", text: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], correct: 1 },
        { type: "truefalse", text: "Jupiter is the largest planet in our solar system.", correct: true },
        { type: "fill", text: "The planet known for its rings is ______.", correct: ["saturn", "Saturn"] },
        { type: "multiple", text: "How many planets are currently recognized?", options: ["7", "8", "9", "10"], correct: 1 },
        { type: "truefalse", text: "Pluto is still classified as a full planet.", correct: false, explanation: "It was reclassified as a dwarf planet in 2006." }
      ]
    },
    "q-biology": {
      id: "q-biology",
      title: "Biology Basics",
      questions: [
        { type: "multiple", text: "What is the basic unit of life?", options: ["Atom", "Cell", "Organ", "Tissue"], correct: 1 },
        { type: "truefalse", text: "All living things are made of cells.", correct: true },
        { type: "fill", text: "The molecule that carries genetic instructions is called ______.", correct: ["dna", "DNA"] },
        { type: "multiple", text: "Which field studies plants?", options: ["Zoology", "Botany", "Geology", "Astronomy"], correct: 1 },
        { type: "truefalse", text: "Bacteria are multi-celled organisms.", correct: false, explanation: "Most bacteria are single-celled." }
      ]
    },
    "q-forces": {
      id: "q-forces",
      title: "Forces Quiz",
      questions: [
        { type: "multiple", text: "What is a force?", options: ["A type of energy", "A push or a pull", "A chemical reaction", "A form of light"], correct: 1 },
        { type: "truefalse", text: "Gravity pulls objects toward each other.", correct: true },
        { type: "fill", text: "The force that resists motion when surfaces rub is called ______.", correct: ["friction", "Friction"] },
        { type: "multiple", text: "Who formulated the three laws of motion?", options: ["Einstein", "Newton", "Galileo", "Darwin"], correct: 1 },
        { type: "truefalse", text: "Balanced forces cause acceleration.", correct: false, explanation: "Unbalanced forces cause acceleration." }
      ]
    },
    "q-math-basics": {
      id: "q-math-basics",
      title: "Arithmetic Quiz",
      questions: [
        { type: "multiple", text: "What is 7 + 5?", options: ["10", "11", "12", "13"], correct: 2 },
        { type: "truefalse", text: "9 × 3 = 27", correct: true },
        { type: "fill", text: "15 − 8 = ______", correct: ["7"] },
        { type: "multiple", text: "What is 4 × 6?", options: ["20", "22", "24", "26"], correct: 2 },
        { type: "truefalse", text: "100 ÷ 4 = 20", correct: false, explanation: "100 ÷ 4 = 25." }
      ]
    },
    "q-fractions": {
      id: "q-fractions",
      title: "Fractions Quiz",
      questions: [
        { type: "multiple", text: "In the fraction 3/4, what is the numerator?", options: ["3", "4", "7", "1"], correct: 0 },
        { type: "truefalse", text: "1/2 is equivalent to 2/4.", correct: true },
        { type: "fill", text: "The bottom number of a fraction is called the ______.", correct: ["denominator", "Denominator"] },
        { type: "multiple", text: "Which fraction is larger?", options: ["1/4", "1/2", "1/8", "1/16"], correct: 1 },
        { type: "truefalse", text: "A fraction represents a part of a whole.", correct: true }
      ]
    },
    "q-percent": {
      id: "q-percent",
      title: "Percentages Quiz",
      questions: [
        { type: "multiple", text: "What does percent mean?", options: ["Per ten", "Per hundred", "Per thousand", "Per million"], correct: 1 },
        { type: "truefalse", text: "25% is the same as 1/4.", correct: true },
        { type: "fill", text: "20% of 50 is ______.", correct: ["10"] },
        { type: "multiple", text: "50% of 80 is?", options: ["30", "40", "50", "60"], correct: 1 },
        { type: "truefalse", text: "100% of a number is the number itself.", correct: true }
      ]
    },
    "q-grammar": {
      id: "q-grammar",
      title: "Grammar Quiz",
      questions: [
        { type: "multiple", text: "Which word is a noun?", options: ["run", "happy", "city", "quickly"], correct: 2 },
        { type: "truefalse", text: "An adjective describes a noun.", correct: true },
        { type: "fill", text: "The past tense of ‘go’ is ______.", correct: ["went", "Went"] },
        { type: "multiple", text: "Which sentence is correct?", options: ["She go to school.", "She goes to school.", "She going to school.", "She gone to school."], correct: 1 },
        { type: "truefalse", text: "A verb shows an action or a state of being.", correct: true }
      ]
    },
    "q-vocab": {
      id: "q-vocab",
      title: "Vocabulary Quiz",
      questions: [
        { type: "multiple", text: "What does ‘ancient’ mean?", options: ["Very new", "Very old", "Very large", "Very fast"], correct: 1 },
        { type: "truefalse", text: "A prefix is added to the beginning of a word.", correct: true },
        { type: "fill", text: "The opposite of ‘hot’ is ______.", correct: ["cold", "Cold"] },
        { type: "multiple", text: "Which word is a synonym of ‘happy’?", options: ["Sad", "Angry", "Joyful", "Tired"], correct: 2 },
        { type: "truefalse", text: "Vocabulary means the set of words a person knows.", correct: true }
      ]
    },
    "q-writing": {
      id: "q-writing",
      title: "Writing Quiz",
      questions: [
        { type: "multiple", text: "What should a clear paragraph usually start with?", options: ["A joke", "A main idea", "A list", "A question only"], correct: 1 },
        { type: "truefalse", text: "Short sentences are often clearer than very long ones.", correct: true },
        { type: "fill", text: "Reading your writing ______ can help you catch mistakes.", correct: ["aloud", "out loud", "outloud"] },
        { type: "multiple", text: "What is a good way to end a short piece of writing?", options: ["With a new unrelated topic", "With a brief conclusion", "With a random fact", "With no ending"], correct: 1 },
        { type: "truefalse", text: "Clear writing has a purpose and logical order.", correct: true }
      ]
    },
    "q-renaissance": {
      id: "q-renaissance",
      title: "Renaissance Quiz",
      questions: [
        { type: "multiple", text: "Where did the Renaissance begin?", options: ["France", "Italy", "England", "Spain"], correct: 1 },
        { type: "truefalse", text: "Leonardo da Vinci painted the Mona Lisa.", correct: true },
        { type: "fill", text: "Michelangelo painted the ceiling of the ______ Chapel.", correct: ["sistine", "Sistine"] },
        { type: "multiple", text: "The Renaissance roughly covers which centuries?", options: ["1000–1200", "1400–1600", "1700–1800", "1900–2000"], correct: 1 },
        { type: "truefalse", text: "The Renaissance only affected painting, not science or literature.", correct: false }
      ]
    },
    "q-impressionism": {
      id: "q-impressionism",
      title: "Impressionism Quiz",
      questions: [
        { type: "multiple", text: "In which country did Impressionism begin?", options: ["Italy", "France", "Germany", "Spain"], correct: 1 },
        { type: "truefalse", text: "Claude Monet was an Impressionist painter.", correct: true },
        { type: "fill", text: "The movement was named after Monet’s painting Impression, ______.", correct: ["sunrise", "Sunrise"] },
        { type: "multiple", text: "Impressionists often painted:", options: ["Only kings and battles", "Outdoors, focusing on light", "Only in black and white", "Only religious scenes"], correct: 1 },
        { type: "truefalse", text: "Impressionism was immediately praised by all critics.", correct: false, explanation: "Early critics often mocked the style." }
      ]
    },
    "q-computers": {
      id: "q-computers",
      title: "Computers Quiz",
      questions: [
        { type: "multiple", text: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Power Unit", "Central Print Utility", "Control Program Unit"], correct: 0 },
        { type: "truefalse", text: "RAM is a type of temporary memory.", correct: true },
        { type: "fill", text: "The physical parts of a computer are called ______.", correct: ["hardware", "Hardware"] },
        { type: "multiple", text: "Which of these is software?", options: ["Keyboard", "Monitor", "Operating system", "Mouse"], correct: 2 },
        { type: "truefalse", text: "An operating system manages hardware resources.", correct: true }
      ]
    },
    "q-internet": {
      id: "q-internet",
      title: "Internet Quiz",
      questions: [
        { type: "multiple", text: "What does URL stand for?", options: ["Universal Resource Locator", "Uniform Resource Locator", "United Resource Link", "User Remote Login"], correct: 1 },
        { type: "truefalse", text: "The World Wide Web is the same thing as the internet.", correct: false, explanation: "The Web is a service that runs on the internet." },
        { type: "fill", text: "DNS stands for Domain Name ______.", correct: ["system", "System"] },
        { type: "multiple", text: "Which protocol is fundamental to the internet?", options: ["HTTP only", "TCP/IP", "FTP only", "SMTP only"], correct: 1 },
        { type: "truefalse", text: "Browsers request web pages from servers.", correct: true }
      ]
    },
    "q-organs": {
      id: "q-organs",
      title: "Organs Quiz",
      questions: [
        { type: "multiple", text: "Which organ pumps blood?", options: ["Lungs", "Heart", "Liver", "Kidney"], correct: 1 },
        { type: "truefalse", text: "The lungs exchange oxygen and carbon dioxide.", correct: true },
        { type: "fill", text: "The organ that filters blood and produces urine is the ______.", correct: ["kidney", "Kidney", "kidneys", "Kidneys"] },
        { type: "multiple", text: "Which organ is the control center of the body?", options: ["Heart", "Liver", "Brain", "Stomach"], correct: 2 },
        { type: "truefalse", text: "The liver helps process nutrients and detoxify chemicals.", correct: true }
      ]
    },
    "q-systems": {
      id: "q-systems",
      title: "Body Systems Quiz",
      questions: [
        { type: "multiple", text: "Which system includes the heart and blood vessels?", options: ["Respiratory", "Circulatory", "Digestive", "Nervous"], correct: 1 },
        { type: "truefalse", text: "The skeletal system provides support and structure.", correct: true },
        { type: "fill", text: "The system that breaks down food is the ______ system.", correct: ["digestive", "Digestive"] },
        { type: "multiple", text: "Which system defends against disease?", options: ["Muscular", "Immune", "Skeletal", "Digestive"], correct: 1 },
        { type: "truefalse", text: "Body systems work independently and never interact.", correct: false }
      ]
    },
    "q-climate": {
      id: "q-climate",
      title: "Climate Quiz",
      questions: [
        { type: "multiple", text: "Weather describes conditions over:", options: ["Centuries", "Days or hours", "Millions of years", "Only winters"], correct: 1 },
        { type: "truefalse", text: "Climate is the average weather over a long period.", correct: true },
        { type: "fill", text: "Climate is usually measured over at least ______ years.", correct: ["30", "thirty"] },
        { type: "multiple", text: "A single hot day is an example of:", options: ["Climate", "Weather", "Neither", "Both equally"], correct: 1 },
        { type: "truefalse", text: "Climate change refers to long-term shifts in temperature and weather patterns.", correct: true }
      ]
    },
    "q-money": {
      id: "q-money",
      title: "Money Basics Quiz",
      questions: [
        { type: "multiple", text: "Money you receive is called:", options: ["Expense", "Income", "Debt", "Tax"], correct: 1 },
        { type: "truefalse", text: "A budget is a plan for how to use money.", correct: true },
        { type: "fill", text: "Setting money aside for the future is called ______.", correct: ["saving", "Saving"] },
        { type: "multiple", text: "Money you spend is called:", options: ["Income", "Investment", "Expenses", "Salary"], correct: 2 },
        { type: "truefalse", text: "Tracking spending can help you manage money better.", correct: true }
      ]
    }
  },

  games: [
    {
      id: "quick-history",
      name: "History Speed Quiz",
      icon: "⏳",
      description: "Test your knowledge of ancient civilizations.",
      type: "quiz",
      quizId: "q-egypt-1",
      xpReward: 15
    },
    {
      id: "vocab-match",
      name: "Word Match",
      icon: "🧩",
      description: "Match terms with their meanings.",
      type: "matching",
      pairs: [
        { term: "Pharaoh", meaning: "Ruler of Ancient Egypt" },
        { term: "Nile", meaning: "Long river in Africa" },
        { term: "Democracy", meaning: "Rule by the people" },
        { term: "Continent", meaning: "Large landmass" },
        { term: "Photosynthesis", meaning: "How plants make food" }
      ],
      xpReward: 12
    },
    {
      id: "science-challenge",
      name: "Science Challenge",
      icon: "🔬",
      description: "Quick questions about space and life.",
      type: "quiz",
      quizId: "q-solar",
      xpReward: 15
    },
    {
      id: "true-false-challenge",
      name: "True or False Challenge",
      icon: "✅",
      description: "Decide if statements are true or false.",
      type: "quiz",
      quizId: "q-rome-1",
      xpReward: 10
    }
  ]
};

function getCourse(id) { return DATA.courses.find(c => c.id === id) || null; }
function getLesson(id) { return DATA.lessons[id] || null; }
function getQuiz(id) { return DATA.quizzes[id] || null; }
function getIndependentLessons() { return Object.values(DATA.lessons).filter(l => l.independent === true); }
function getCourseLessons(courseId) {
  const course = getCourse(courseId);
  if (!course) return [];
  return course.lessons.map(id => getLesson(id)).filter(Boolean);
}

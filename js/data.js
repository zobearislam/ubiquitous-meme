// ============================================================
// LEARNIFY – CONTENT DATA
// ============================================================
// THIS IS THE ONLY FILE YOU NEED TO EDIT TO ADD CONTENT.
//
// How to add:
// 1. A new COURSE   → add object inside DATA.courses
// 2. A LESSON       → add object inside DATA.lessons
// 3. A QUIZ         → add object inside DATA.quizzes
// 4. A GAME         → add object inside DATA.games
//
// Question types:
//   "multiple"  → options array + correct index (0-based)
//   "truefalse" → correct: true or false
//   "fill"      → correct: array of accepted answers
// ============================================================

const DATA = {
  courses: [
    {
      id: "demo-history",
      name: "World History Demo",
      icon: "🏛️",
      description: "A short demonstration course about ancient civilizations. Replace with your real content.",
      color: "#e8f0e9",
      lessons: ["hist-lesson-1", "hist-lesson-2"]
    },
    {
      id: "demo-science",
      name: "Science Basics Demo",
      icon: "🔬",
      description: "Placeholder science course. Add your own lessons later.",
      color: "#e8eef8",
      lessons: ["sci-lesson-1"]
    }
  ],

  lessons: {
    "hist-lesson-1": {
      id: "hist-lesson-1",
      title: "Ancient Egypt Overview",
      icon: "🏺",
      description: "Learn the basics of Ancient Egyptian civilization.",
      xp: 30,
      info: {
        title: "Quick Facts",
        content: "Ancient Egypt lasted for over 3000 years along the Nile River.\n\nThe pyramids were built as tombs for pharaohs. The Great Pyramid of Giza is the oldest of the Seven Wonders of the Ancient World."
      },
      quizzes: ["hist-q1", "hist-q2"]
    },
    "hist-lesson-2": {
      id: "hist-lesson-2",
      title: "The Roman Empire",
      icon: "⚔️",
      description: "A brief look at Rome’s rise and influence.",
      xp: 25,
      info: null,
      quizzes: ["hist-q3"]
    },
    "sci-lesson-1": {
      id: "sci-lesson-1",
      title: "The Solar System",
      icon: "🪐",
      description: "Planets and our place in space.",
      xp: 20,
      info: {
        title: "Remember",
        content: "There are eight planets in our solar system. Mercury is closest to the Sun and Neptune is the farthest."
      },
      quizzes: ["sci-q1"]
    },
    "indep-grammar": {
      id: "indep-grammar",
      title: "Basic English Grammar",
      icon: "📝",
      description: "Practice simple grammar concepts. This lesson is independent.",
      xp: 25,
      independent: true,
      info: {
        title: "Tip",
        content: "A noun is a person, place, or thing. A verb is an action word."
      },
      quizzes: ["gram-q1"]
    },
    "indep-math": {
      id: "indep-math",
      title: "Quick Math Practice",
      icon: "➕",
      description: "Short independent math quiz set.",
      xp: 15,
      independent: true,
      info: null,
      quizzes: ["math-q1"]
    }
  },

  quizzes: {
    "hist-q1": {
      id: "hist-q1",
      title: "Egypt Basics",
      questions: [
        { type: "multiple", text: "Which river was central to Ancient Egyptian civilization?", options: ["Amazon", "Nile", "Yangtze", "Danube"], correct: 1, explanation: "The Nile provided water, fertile soil, and transportation." },
        { type: "truefalse", text: "The pyramids were built primarily as temples for public worship.", correct: false, explanation: "They were built as tombs for pharaohs." },
        { type: "fill", text: "The capital city that later became famous is called ______.", correct: ["cairo", "Cairo"], explanation: "Cairo is the modern capital of Egypt." },
        { type: "multiple", text: "Who was typically buried inside the great pyramids?", options: ["Farmers", "Pharaohs", "Merchants", "Soldiers"], correct: 1 },
        { type: "truefalse", text: "Hieroglyphs were the writing system of Ancient Egypt.", correct: true }
      ]
    },
    "hist-q2": {
      id: "hist-q2",
      title: "Egypt Challenge",
      questions: [
        { type: "multiple", text: "Which structure is the oldest of the Seven Wonders still standing?", options: ["Colossus of Rhodes", "Great Pyramid of Giza", "Hanging Gardens", "Lighthouse of Alexandria"], correct: 1 },
        { type: "fill", text: "Ancient Egyptians wrote using symbols called ______.", correct: ["hieroglyphs", "Hieroglyphs", "hieroglyphics"] },
        { type: "truefalse", text: "The Sphinx has the body of a lion and the head of a human.", correct: true },
        { type: "multiple", text: "What material was most commonly used for writing in later periods?", options: ["Papyrus", "Clay only", "Metal sheets", "Stone only"], correct: 0 },
        { type: "truefalse", text: "Cleopatra was the last active ruler of the Ptolemaic Kingdom.", correct: true },
        { type: "multiple", text: "The process of preserving bodies was called:", options: ["Embalming", "Mummification", "Both are related", "Cremation"], correct: 2, explanation: "Mummification is the full process; embalming is part of it." }
      ]
    },
    "hist-q3": {
      id: "hist-q3",
      title: "Rome Basics",
      questions: [
        { type: "multiple", text: "Rome was founded on which river?", options: ["Tiber", "Po", "Arno", "Rhine"], correct: 0 },
        { type: "truefalse", text: "Julius Caesar was the first emperor of Rome.", correct: false, explanation: "Augustus (Octavian) is considered the first emperor." },
        { type: "fill", text: "The language of the Romans was ______.", correct: ["latin", "Latin"] },
        { type: "multiple", text: "What was the name of the large arena in Rome?", options: ["Parthenon", "Colosseum", "Pantheon", "Forum"], correct: 1 },
        { type: "truefalse", text: "The Roman Empire at its height controlled parts of three continents.", correct: true }
      ]
    },
    "sci-q1": {
      id: "sci-q1",
      title: "Solar System Quiz",
      questions: [
        { type: "multiple", text: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Earth", "Mars"], correct: 1 },
        { type: "truefalse", text: "Jupiter is the largest planet in our solar system.", correct: true },
        { type: "fill", text: "The planet known for its rings is ______.", correct: ["saturn", "Saturn"] },
        { type: "multiple", text: "How many planets are currently recognized in our solar system?", options: ["7", "8", "9", "10"], correct: 1 },
        { type: "truefalse", text: "Pluto is still classified as a full planet.", correct: false, explanation: "Pluto was reclassified as a dwarf planet in 2006." }
      ]
    },
    "gram-q1": {
      id: "gram-q1",
      title: "Grammar Basics",
      questions: [
        { type: "multiple", text: "Which word is a noun?", options: ["run", "happy", "city", "quickly"], correct: 2 },
        { type: "truefalse", text: "An adjective describes a noun.", correct: true },
        { type: "fill", text: "The past tense of 'go' is ______.", correct: ["went", "Went"] },
        { type: "multiple", text: "Which sentence is correct?", options: ["She go to school.", "She goes to school.", "She going to school.", "She gone to school."], correct: 1 },
        { type: "truefalse", text: "A verb always shows an action or a state of being.", correct: true }
      ]
    },
    "math-q1": {
      id: "math-q1",
      title: "Simple Arithmetic",
      questions: [
        { type: "multiple", text: "What is 7 + 5?", options: ["10", "11", "12", "13"], correct: 2 },
        { type: "truefalse", text: "9 × 3 = 27", correct: true },
        { type: "fill", text: "15 − 8 = ______", correct: ["7"] },
        { type: "multiple", text: "What is 4 × 6?", options: ["20", "22", "24", "26"], correct: 2 },
        { type: "truefalse", text: "100 ÷ 4 = 20", correct: false, explanation: "100 ÷ 4 = 25." }
      ]
    }
  },

  games: [
    {
      id: "quick-history",
      name: "History Speed Quiz",
      icon: "⏳",
      description: "Answer as many history questions as you can. Great for revision.",
      type: "quiz",
      quizId: "hist-q1",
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
        { term: "Hieroglyph", meaning: "Egyptian writing symbol" },
        { term: "Pyramid", meaning: "Triangular tomb structure" },
        { term: "Sphinx", meaning: "Creature with lion body and human head" }
      ],
      xpReward: 12
    },
    {
      id: "true-false-challenge",
      name: "True or False Challenge",
      icon: "✅",
      description: "Quick true/false questions from different topics.",
      type: "quiz",
      quizId: "hist-q3",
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

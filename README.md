# Learnify

A complete, static educational website inspired by Duolingo with a calm museum-style design.

**Works on GitHub Pages** – no server, no database, no build step.

## Features

- Structured **Courses** with lessons and progress bars
- **Independent Lessons** that work without a course
- Multi-quiz lessons (Multiple Choice, True/False, Fill-in-the-blank)
- Optional information sections that can be skipped
- Educational **Games** (quiz challenges + matching) with XP rewards
- XP, daily streak, completed lessons & quizzes stored in localStorage
- Ad placeholders ready for Google AdSense
- Fully responsive (phone, tablet, desktop)
- Clean, expandable data structure

## File Structure

```
index.html                 → Homepage
courses.html               → All courses
course.html                → Single course + its lessons
independent-lessons.html   → Lessons not tied to a course
lesson.html                → Lesson player (info + quizzes)
games.html                 → Educational games
progress.html              → XP, streak, completed items
lessons.html               → Redirects to independent-lessons.html
css/style.css
js/data.js                 → ALL educational content lives here
js/progress.js             → localStorage progress system
```

## How to Add Content

Edit **only** `js/data.js`.

### Add a Course
```js
{
  id: "my-course",
  name: "My Course Name",
  icon: "📖",
  description: "Short description.",
  color: "#f0e6d8",
  lessons: ["lesson-id-1", "lesson-id-2"]
}
```

### Add a Lesson
```js
"lesson-id-1": {
  id: "lesson-id-1",
  title: "Lesson Title",
  icon: "📚",
  description: "What students will learn.",
  xp: 20,
  independent: false,   // true = appears in Independent Lessons
  info: {               // optional – set to null to skip
    title: "Background",
    content: "Text the student can read before quizzes..."
  },
  quizzes: ["quiz-id-1", "quiz-id-2"]
}
```

### Add a Quiz
```js
"quiz-id-1": {
  id: "quiz-id-1",
  title: "Quiz Title",
  questions: [
    {
      type: "multiple",
      text: "Question?",
      options: ["A", "B", "C", "D"],
      correct: 1,
      explanation: "Optional explanation."
    },
    {
      type: "truefalse",
      text: "Statement.",
      correct: true
    },
    {
      type: "fill",
      text: "The answer is ______.",
      correct: ["Paris", "paris"]
    }
  ]
}
```

### Add a Game
```js
{
  id: "my-game",
  name: "My Game",
  icon: "🎯",
  description: "Description.",
  type: "quiz",          // or "matching"
  quizId: "some-quiz-id",
  xpReward: 15           // YOU control the reward
}
```

## Ad Spaces

Search for `ADSENSE_PLACEHOLDER` in the HTML files and replace the comments with your real AdSense code.

- After every **5 quizzes** completed inside a lesson
- Between rounds in games (can be disabled)
- General slots on most pages

## License

Free to use and modify for your own educational projects.

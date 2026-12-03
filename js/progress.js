// ============================================================
// LEARNIFY – PROGRESS & XP SYSTEM (localStorage only)
// ============================================================

const STORAGE_KEY = "learnify_progress_v1";

function defaultProgress() {
  return {
    xp: 0,
    completedLessons: {},
    completedQuizzes: {},
    courseProgress: {},
    streak: 0,
    lastStudyDate: null,
    gamesPlayed: 0
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return Object.assign(defaultProgress(), JSON.parse(raw));
  } catch (e) {
    return defaultProgress();
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

function getProgress() { return loadProgress(); }

function addXP(amount) {
  const p = loadProgress();
  p.xp += (amount || 0);
  updateStreak(p);
  saveProgress(p);
  return p.xp;
}

// Safely record a completed game and award XP without race conditions
function recordGamePlayed(xpReward) {
  const p = loadProgress();
  p.gamesPlayed = (p.gamesPlayed || 0) + 1;
  p.xp += (xpReward || 0);
  updateStreak(p);
  saveProgress(p);
  return p;
}

function markLessonComplete(lessonId, xpReward) {
  const p = loadProgress();
  if (!p.completedLessons[lessonId]) {
    p.completedLessons[lessonId] = true;
    p.xp += (xpReward || 0);
  }
  updateStreak(p);
  if (typeof DATA !== "undefined") {
    DATA.courses.forEach(course => {
      if (course.lessons && course.lessons.includes(lessonId)) {
        const total = course.lessons.length;
        const done = course.lessons.filter(id => p.completedLessons[id]).length;
        p.courseProgress[course.id] = Math.round((done / total) * 100);
      }
    });
  }
  saveProgress(p);
  return p;
}

function markQuizComplete(quizId, correct, total) {
  const p = loadProgress();
  p.completedQuizzes[quizId] = { correct, total, date: new Date().toISOString() };
  updateStreak(p);
  saveProgress(p);
  return p;
}

function updateStreak(p) {
  const today = new Date().toDateString();
  if (p.lastStudyDate === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (p.lastStudyDate === yesterday.toDateString()) {
    p.streak = (p.streak || 0) + 1;
  } else {
    p.streak = 1;
  }
  p.lastStudyDate = today;
}

function isLessonComplete(lessonId) {
  return !!loadProgress().completedLessons[lessonId];
}

function getCourseProgressPercent(courseId) {
  return loadProgress().courseProgress[courseId] || 0;
}

function resetAllProgress() {
  localStorage.removeItem(STORAGE_KEY);
}

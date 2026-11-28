const courses = [
    {
        id: "english",
        name: "English",
        icon: "🇬🇧",
        description: "Learn vocabulary, grammar and writing.",
        lessons: 12,
        color: "#dff3ff"
    },
    {
        id: "history",
        name: "History",
        icon: "🏛️",
        description: "Explore civilizations and historical events.",
        lessons: 15,
        color: "#fff0d9"
    },
    {
        id: "science",
        name: "Science",
        icon: "🔬",
        description: "Discover how our world works.",
        lessons: 10,
        color: "#e4f8e9"
    },
    {
        id: "mathematics",
        name: "Mathematics",
        icon: "📐",
        description: "Practice numbers and problem solving.",
        lessons: 20,
        color: "#f0e7ff"
    }
];

const courseList = document.getElementById("courseList");

courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.style.background = course.color;
    card.innerHTML = `
        <div class="course-icon">${course.icon}</div>
        <h2>${course.name}</h2>
        <p>${course.description}</p>
        <p>${course.lessons} lessons</p>
        <button onclick="openCourse('${course.id}')">
            View Course
        </button>
    `;
    courseList.appendChild(card);
});

function openCourse(courseId) {
    window.location.href = `lessons.html?course=${courseId}`;
}

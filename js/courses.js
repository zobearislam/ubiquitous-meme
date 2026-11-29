
const courses = [
    {
        id: "english",
        name: "English",
        icon: "🇬🇧",
        description: "Learn vocabulary and grammar.",
        lessons: [
            "Basic Vocabulary",
            "English Grammar",
            "Everyday Conversations"
        ]
    },

    {
        id: "history",
        name: "History",
        icon: "🏛️",
        description: "Explore civilizations and events.",
        lessons: [
            "Ancient Egypt",
            "The Roman Empire",
            "Medieval History"
        ]
    },

    {
        id: "science",
        name: "Science",
        icon: "🔬",
        description: "Discover how our world works.",
        lessons: [
            "The Solar System",
            "Introduction to Biology",
            "Forces and Motion"
        ]
    },

    {
        id: "mathematics",
        name: "Mathematics",
        icon: "📐",
        description: "Practice mathematical skills.",
        lessons: [
            "Basic Addition",
            "Multiplication",
            "Fractions"
        ]
    }
];

const courseList = document.getElementById("courseList");

courses.forEach(course => {
    const card = document.createElement("div");

    card.className = "course-card";

    card.innerHTML = `
        <div class="course-icon">${course.icon}</div>
        <h2>${course.name}</h2>
        <p>${course.description}</p>
        <p>${course.lessons.length} lessons</p>

        <button onclick="openCourse('${course.id}')">
            View Course
        </button>
    `;

    courseList.appendChild(card);
});

function openCourse(courseId) {
    window.location.href =
        `lessons.html?course=${courseId}`;
}

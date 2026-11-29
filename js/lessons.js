const courseLessons = {
    english: [
        "Basic Vocabulary",
        "English Grammar",
        "Everyday Conversations"
    ],

    history: [
        "Ancient Egypt",
        "The Roman Empire",
        "Medieval History"
    ],

    science: [
        "The Solar System",
        "Introduction to Biology",
        "Forces and Motion"
    ],

    mathematics: [
        "Basic Addition",
        "Multiplication",
        "Fractions"
    ]
};

// Find which course the user selected
const parameters = new URLSearchParams(
    window.location.search
);

const courseId = parameters.get("course");

// Find the lessons for that course
const lessons = courseLessons[courseId];

// Find the page elements
const title = document.getElementById("courseTitle");
const lessonList = document.getElementById("lessonList");

if (lessons) {
    title.textContent = courseId.toUpperCase();

    lessons.forEach((lesson, index) => {
        const button = document.createElement("button");

        button.textContent = `${index + 1}. ${lesson}`;

        button.onclick = function() {
            alert("You selected: " + lesson);
        };

        lessonList.appendChild(button);
    });

} else {
    title.textContent = "Course not found";
}

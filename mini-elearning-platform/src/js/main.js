// main.js

document.addEventListener('DOMContentLoaded', () => {
    fetchCourses();
});

function fetchCourses() {
    fetch('assets/courses.json')
        .then(response => response.json())
        .then(courses => renderCourses(courses))
        .catch(error => console.error('Error fetching courses:', error));
}

function renderCourses(courses) {
    const courseList = document.getElementById('course-list');
    courses.forEach(course => {
        const courseItem = document.createElement('div');
        courseItem.classList.add('course-item');
        courseItem.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <a href="course.html?id=${course.id}" class="btn">View Course</a>
        `;
        courseList.appendChild(courseItem);
    });
}
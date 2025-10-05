// This file manages the course detail page functionality, including displaying lessons and tracking progress. 
// It also includes the logic to mark the course as completed.

document.addEventListener('DOMContentLoaded', () => {
    const courseId = new URLSearchParams(window.location.search).get('id');
    const courseData = JSON.parse(localStorage.getItem('courses')) || [];
    const course = courseData.find(c => c.id === courseId);

    if (course) {
        document.getElementById('course-title').innerText = course.title;
        document.getElementById('course-description').innerText = course.description;

        const lessonsContainer = document.getElementById('lessons');
        course.lessons.forEach((lesson, index) => {
            const lessonItem = document.createElement('div');
            lessonItem.className = 'lesson';
            lessonItem.innerHTML = `
                <input type="checkbox" id="lesson-${index}" ${lesson.completed ? 'checked' : ''}>
                <label for="lesson-${index}">${lesson.title}</label>
            `;
            lessonItem.querySelector('input').addEventListener('change', (e) => {
                lesson.completed = e.target.checked;
                localStorage.setItem('courses', JSON.stringify(courseData));
            });
            lessonsContainer.appendChild(lessonItem);
        });

        const completeButton = document.getElementById('complete-course');
        completeButton.addEventListener('click', () => {
            course.completed = true;
            localStorage.setItem('courses', JSON.stringify(courseData));
            alert('Course marked as completed!');
        });
    } else {
        alert('Course not found!');
    }
});
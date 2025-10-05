# Mini E-Learning Platform

## Overview
The Mini E-Learning Platform is a simple and clean web application designed to provide users with access to various online courses. Users can view a list of courses, explore course details, and track their progress through lessons.

## Features
- **Home Page**: Displays a list of available courses fetched from a JSON file.
- **Course Detail Page**: Shows lessons for a selected course and allows users to mark the course as completed.
- **Progress Tracking**: Users can track their progress through lessons and mark courses as completed.
- **Responsive Design**: The platform is designed to be visually appealing and user-friendly.

## Project Structure
```
mini-elearning-platform
├── src
│   ├── index.html          # Home page displaying the list of courses
│   ├── course.html         # Course detail page showing lessons and progress
│   ├── css
│   │   └── styles.css      # Styles for the application
│   ├── js
│   │   ├── main.js         # Fetches course data and handles navigation
│   │   └── course.js       # Manages course detail functionality
│   └── assets
│       └── courses.json    # Contains course data
├── README.md               # Documentation for the project
```

## Setup Instructions
1. Clone the repository to your local machine.
2. Open the `index.html` file in your web browser to view the home page.
3. Navigate through the courses and explore the lessons available.

## Technologies Used
- HTML
- CSS
- JavaScript

## Future Enhancements
- User authentication to save progress across sessions.
- A backend service to manage courses and user data.
- Additional features such as quizzes and certificates upon completion.
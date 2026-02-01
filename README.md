# Vasundhara Geo - Frontend Intern Assignment

This project is a comprehensive React application developed as part of the Frontend Developer Internship assignment. It demonstrates proficiency in State Management, Form Validation, Side Effects (Persistence), and Dynamic UI updates using **React** and **Tailwind CSS**.

LIVE URL - https://vasundratest.netlify.app/

## 🚀 Tech Stack

- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (with `clsx` and `tailwind-merge` for modularity)
- **Icons:** Lucide React
- **State Management:** React Hooks (`useState`, `useEffect`, `useRef`)
- **Persistence:** LocalStorage API

## 🛠️ How to Run Locally

Follow these steps to set up the project on your machine:

1. **Prerequisites**
   - Ensure you have **Node.js** (Version 18.x or higher) installed.

2. **Installation**
   ```bash
   npm install
   Start the Development Server

Bash
npm run dev
The application will launch at http://localhost:5173.

🏗️ Design Decisions & Assumptions
1. Modularity & Structure
The project follows a Feature-based Folder Structure (src/components/Todo, src/components/Timer, etc.) rather than grouping by file type. This ensures better scalability and readability.

A custom utils.js helper (cn) is used to handle conditional Tailwind classes cleanly.

2. Persistence Strategy (Task 1 & 4)
Assumption: Data should persist even after a full browser refresh.

Implementation: A custom hook useLocalStorage was created to abstract the logic of syncing state with the browser's local storage, ensuring the Todo list and Timer state remain intact.

3. Timer Logic (Task 4)
Challenge: JavaScript timers often drift or reset on refresh.

Solution: Instead of relying solely on setInterval, the timer calculates the delta (difference) between the current timestamp and the start timestamp stored in LocalStorage. This ensures the timer resumes accurately even if the browser was closed.

4. Search Highlighting (Task 5)
Used Regex splitting to break the text into parts and wrap the matching query in a bold span dynamically. This handles case-insensitive matching efficiently.

✅ Completed Tasks
[x] Task 1: Advanced Todo App (CRUD, Filters, Priority, LocalStorage)

[x] Task 2: Form Handling (Validation, Password Toggle, UI Feedback)

[x] Task 3: Dynamic Progress Bar (Color shifting, Multiple inputs)

[x] Task 4: Advanced Countdown Timer (Persistence, Millisecond precision)

[x] Task 5: Live Search with Highlighting

Author: Candidate Submission

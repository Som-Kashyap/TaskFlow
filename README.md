# TaskFlow | Task & Board Management App

A lightweight, Trello-inspired task management application built with HTML, CSS, and Vanilla JavaScript.

TaskFlow allows users to organize work across multiple boards, manage tasks through workflow stages, and track progress using an interactive drag-and-drop interface.

**Live Demo:** [View TaskFlow] https://taskflow-eight-flax.vercel.app/

**Repository:** [GitHub] https://github.com/Som-Kashyap/TaskFlow

---

## Features

- **Multi-Board Management** — Create and switch between independent task boards.
- **Task CRUD Operations** — Create, edit, and delete tasks.
- **Drag & Drop Workflow** — Move tasks between To Do, In Progress, and Completed.
- **Persistent Data** — Preserve boards and tasks across browser refreshes using LocalStorage.
- **Board-Specific State** — Keep tasks isolated between different boards.
- **Dynamic Rendering** — Update the interface in response to application state changes.
- **Simple & Responsive UI** — Clean interface focused on usability and workflow management.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Layout, styling, and responsive UI |
| Vanilla JavaScript | Application logic and DOM manipulation |
| LocalStorage | Client-side data persistence |

## Application Architecture

TaskFlow uses a state-driven frontend architecture.

The application maintains a central data structure containing boards and their corresponding task lists.

```javascript
let boardData = {
  boards: [
    {
      id: 1,
      title: "My Board",
      lists: {
        todo: [],
        progress: [],
        done: []
      }
    }
  ]
};

let activeBoardId = 1;
```

### Workflow

1. User interacts with the interface.
2. Application logic updates the relevant board or task data.
3. The interface re-renders to reflect the updated state.
4. Updated application data is persisted in LocalStorage.

This approach keeps board-specific task data organized and allows the application to restore its state after a page reload.

## Getting Started

### Prerequisites

- A modern web browser
- Git
- VS Code or another code editor (optional)

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPO_URL
```

Navigate to the project directory:

```bash
cd TaskFlow
```

Open `index.html` in your browser or use the VS Code Live Server extension.

No additional dependencies or build tools are required.

## Current Limitations

- Data is stored locally in the browser.
- No user authentication or cloud synchronization.
- Boards are not shared across users or devices.
- No backend API or database integration.

## Future Improvements

- REST API and backend integration using Node.js and Express.
- User authentication and authorization.
- Database persistence using MongoDB.
- Task priorities, due dates, and filtering.
- Collaborative boards and multi-user access.
- AI-powered task summaries and productivity insights.

## What I Learned

- Managing application state in Vanilla JavaScript.
- Structuring data for multi-board task management.
- Implementing CRUD operations and dynamic rendering.
- Handling drag-and-drop interactions.
- Persisting application state with LocalStorage.
- Debugging and testing interactive frontend functionality.

## Author

**Som Kashyap**

[GitHub Profile](YOUR_GITHUB_PROFILE_URL)

const addButtons = document.querySelectorAll(".add-task");


addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const container = button.parentElement.querySelector(".task-container");

        createTask(container);
    });
});


function createTask(container) {
    const title = prompt("Enter task title:");

    if (!title || title.trim() === "") {
        return;
    }

    const task = document.createElement("div");
    task.classList.add("task-card");

    const taskTitle = document.createElement("p");
    taskTitle.textContent = title;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    editButton.addEventListener("click", () => {
        const newTitle = prompt("Edit task:", taskTitle.textContent);

        if (newTitle && newTitle.trim() !== "") {
            taskTitle.textContent = newTitle;
        }
    });

    deleteButton.addEventListener("click", () => {
        if (confirm("Delete this task?")) {
            task.remove();
        }
    });

    task.append(taskTitle, editButton, deleteButton);
    container.appendChild(task);
}


let boardData = {
    todo: [],
    progress: [],
    done: []
};

function saveTasks() {
    localStorage.setItem("boardData", JSON.stringify(boardData));
}

function loadTasks() {
    const savedData = localStorage.getItem("boardData");

    if (savedData) {
        boardData = JSON.parse(savedData);
    }
}

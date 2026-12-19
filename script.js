
const addButtons = document.querySelectorAll(".add-task");


addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const container = button.parentElement.querySelector(".task-container");

        createTask(container);
    });
});



function createTaskElement(taskData, container, listId) {
    const task = document.createElement("div");
    task.classList.add("task-card");

    const title = document.createElement("p");
    title.textContent = taskData.title;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    editButton.addEventListener("click", () => {
        const newTitle = prompt("Edit task:", taskData.title);

        if (newTitle && newTitle.trim()) {
            taskData.title = newTitle.trim();
            saveTasks();
            renderTasks();
        }
    });

    deleteButton.addEventListener("click", () => {
        if (confirm("Delete this task?")) {
            boardData[listId] = boardData[listId].filter(
                item => item.id !== taskData.id
            );

            saveTasks();
            renderTasks();
        }
    });

    task.append(title, editButton, deleteButton);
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


function renderTasks() {
    document.querySelectorAll(".task-list").forEach(list => {
        const listId = list.id;
        const container = list.querySelector(".task-container");

        container.innerHTML = "";

        boardData[listId].forEach(taskData => {
            createTaskElement(taskData, container, listId);
        });
    });
}

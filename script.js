
const addButtons = document.querySelectorAll(".add-task");


let boardData = {
    todo: [],
    progress: [],
    done: []
};

let draggedTask = null;

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const listId = button.closest(".task-list").id;

        createTask(listId);
    });
});



function createTask(listId) {
    const title = prompt("Enter task title:");

    if (!title || !title.trim()) {
        return;
    }

    boardData[listId].push({
        id: Date.now(),
        title: title.trim()
    });

    saveTasks();
    renderTasks();
}



function createTaskElement(taskData, container, listId) {
    const task = document.createElement("div");
    task.classList.add("task-card");

    task.draggable = true;

   task.addEventListener("dragstart", () => {
    draggedTask = {
        id: taskData.id,
        sourceList: listId
    };
});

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

        container.addEventListener("dragover", event => {
    event.preventDefault();
});

container.addEventListener("drop", () => {
    if (!draggedTask) return;

    const task = boardData[draggedTask.sourceList].find(
        item => item.id === draggedTask.id
    );

    if (!task) return;

    boardData[draggedTask.sourceList] =
        boardData[draggedTask.sourceList].filter(
            item => item.id !== draggedTask.id
        );

    boardData[listId].push(task);

    draggedTask = null;

    saveTasks();
    renderTasks();
});

        container.innerHTML = "";

        boardData[listId].forEach(taskData => {
            createTaskElement(taskData, container, listId);
        });
    });
}

loadTasks();
renderTasks();
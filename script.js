
const addButtons = document.querySelectorAll(".add-task");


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
let draggedTask = null;

const boardSelector = document.querySelector("#board-selector");
const addBoardButton = document.querySelector("#add-board");

function createBoard() {
    const title = prompt("Enter board name:");

    if (!title || !title.trim()) return;

    const newBoard = {
        id: Date.now(),
        title: title.trim(),
        lists: {
            todo: [],
            progress: [],
            done: []
        }
    };

    boardData.boards.push(newBoard);

    activeBoardId = newBoard.id;

    saveTasks();
    renderTasks();
}

addBoardButton.addEventListener("click", createBoard);

boardSelector.addEventListener("change", () => {
    activeBoardId = Number(boardSelector.value);
    renderTasks();
});

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const listId = button.closest(".task-list").id;

        createTask(listId);
    });
});

function createTask(listId) {
    const title = prompt("Enter task title:");

    if (!title || !title.trim()) return;

    const board = boardData.boards.find(
        board => board.id === activeBoardId
    );

    board.lists[listId].push({
        id: Date.now(),
        title: title.trim()
    });

    console.log(boardData);
console.log(activeBoardId);
console.log(boardData.boards.find(
    board => board.id === activeBoardId
));

    saveTasks();
    renderTasks();
}

function createTaskElement(taskData, container, listId, boardId) {
    const task = document.createElement("div");
    task.classList.add("task-card");

    task.draggable = true;

 task.addEventListener("dragstart", () => {
    draggedTask = {
        id: taskData.id,
        sourceList: listId,
        boardId: boardId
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
    if (!confirm("Delete this task?")) return;

    const board = boardData.boards.find(
        board => board.id === boardId
    );

    board.lists[listId] = board.lists[listId].filter(
        item => item.id !== taskData.id
    );

    saveTasks();
    renderTasks();
});

    task.append(title, editButton, deleteButton);
    container.appendChild(task);
}

function saveTasks() {
    localStorage.setItem("boardData", JSON.stringify(boardData));
}

function loadTasks() {
    const savedData = localStorage.getItem("boardData");

    if (!savedData) return;

    const parsedData = JSON.parse(savedData);

    if (parsedData.boards && Array.isArray(parsedData.boards)) {
        boardData = parsedData;
    }
}



function renderTasks() {
    const board = boardData.boards.find(
        board => board.id === activeBoardId
    );

    boardSelector.innerHTML = "";

    boardData.boards.forEach(boardItem => {
        const option = document.createElement("option");

        option.value = boardItem.id;
        option.textContent = boardItem.title;

        boardSelector.appendChild(option);
    });

    boardSelector.value = activeBoardId;

    document.querySelectorAll(".task-list").forEach(list => {
        const listId = list.id;
        const container = list.querySelector(".task-container");

        container.innerHTML = "";

        board.lists[listId].forEach(taskData => {
            createTaskElement(taskData, container, listId, board.id);
        });
    });
}

function setupDropZones() {
    document.querySelectorAll(".task-container").forEach(container => {
        container.addEventListener("dragover", event => {
            event.preventDefault();
        });

        container.addEventListener("drop", () => {
            if (!draggedTask) return;

            if (draggedTask.boardId !== activeBoardId) return;

            const listId = container.closest(".task-list").id;

            const board = boardData.boards.find(
                board => board.id === draggedTask.boardId
            );

            const task = board.lists[draggedTask.sourceList].find(
                item => item.id === draggedTask.id
            );

            if (!task) return;

            board.lists[draggedTask.sourceList] =
                board.lists[draggedTask.sourceList].filter(
                    item => item.id !== draggedTask.id
                );

            board.lists[listId].push(task);

            draggedTask = null;

            saveTasks();
            renderTasks();
        });
    });
}

loadTasks();
setupDropZones();
renderTasks();
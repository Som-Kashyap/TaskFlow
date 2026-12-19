const LIST_IDS = ["todo", "progress", "done"];
const STORAGE_KEY = "boardData";

function createEmptyBoard(id, title) {
    return {
        id,
        title,
        lists: {
            todo: [],
            progress: [],
            done: []
        }
    };
}

let boardData = {
    boards: [createEmptyBoard(1, "My Board")]
};
let activeBoardId = 1;
let draggedTask = null;

const boardSelector = document.querySelector("#board-selector");
const addBoardButton = document.querySelector("#add-board");
const currentBoardTitle = document.querySelector("#current-board-title");

addBoardButton.addEventListener("click", createBoard);

boardSelector.addEventListener("change", () => {
    activeBoardId = Number(boardSelector.value);
    renderTasks();
});

document.querySelectorAll(".add-task").forEach(button => {
    button.addEventListener("click", () => {
        const listId = button.closest(".task-list").id;
        createTask(listId);
    });
});

function getActiveBoard() {
    return boardData.boards.find(board => board.id === activeBoardId);
}

function createBoard() {
    const title = prompt("Enter board name:");
    if (!title || !title.trim()) return;

    const newBoard = createEmptyBoard(Date.now(), title.trim());
    boardData.boards.push(newBoard);
    activeBoardId = newBoard.id;

    saveTasks();
    renderTasks();
}

function createTask(listId) {
    const title = prompt("Enter task title:");
    if (!title || !title.trim()) return;

    const board = getActiveBoard();
    if (!board || !board.lists[listId]) return;

    board.lists[listId].push({
        id: Date.now(),
        title: title.trim()
    });

    saveTasks();
    renderTasks();
}

function createTaskElement(taskData, container, listId, boardId) {
    const task = document.createElement("article");
    task.classList.add("task-card");
    task.draggable = true;

    task.addEventListener("dragstart", event => {
        draggedTask = { id: taskData.id, sourceList: listId, boardId };
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", String(taskData.id));
        task.classList.add("is-dragging");
    });

    task.addEventListener("dragend", () => {
        draggedTask = null;
        task.classList.remove("is-dragging");
    });

    const title = document.createElement("p");
    title.className = "task-title";
    title.textContent = taskData.title;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.className = "button button-small";
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
        const newTitle = prompt("Edit task:", taskData.title);
        if (!newTitle || !newTitle.trim()) return;

        taskData.title = newTitle.trim();
        saveTasks();
        renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "button button-small button-danger";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
        if (!confirm("Delete this task?")) return;

        const board = boardData.boards.find(item => item.id === boardId);
        if (!board) return;

        board.lists[listId] = board.lists[listId].filter(
            item => item.id !== taskData.id
        );

        saveTasks();
        renderTasks();
    });

    actions.append(editButton, deleteButton);
    task.append(title, actions);
    container.appendChild(task);
}

function setupDropZones() {
    document.querySelectorAll(".task-container").forEach(container => {
        container.addEventListener("dragover", event => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
            container.classList.add("is-drop-target");
        });

        container.addEventListener("dragleave", event => {
            if (!container.contains(event.relatedTarget)) {
                container.classList.remove("is-drop-target");
            }
        });

        container.addEventListener("drop", event => {
            event.preventDefault();
            container.classList.remove("is-drop-target");
            if (!draggedTask || draggedTask.boardId !== activeBoardId) return;

            const destinationList = container.closest(".task-list").id;
            const board = boardData.boards.find(
                item => item.id === draggedTask.boardId
            );
            if (!board) return;

            const sourceTasks = board.lists[draggedTask.sourceList];
            const task = sourceTasks.find(item => item.id === draggedTask.id);
            if (!task) return;

            if (draggedTask.sourceList !== destinationList) {
                board.lists[draggedTask.sourceList] = sourceTasks.filter(
                    item => item.id !== draggedTask.id
                );
                board.lists[destinationList].push(task);
                saveTasks();
                renderTasks();
            }

            draggedTask = null;
        });
    });
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(boardData));
}

function loadTasks() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) return;

    try {
        const parsedData = JSON.parse(savedData);
        const validBoards = Array.isArray(parsedData.boards) &&
            parsedData.boards.length > 0 &&
            parsedData.boards.every(board =>
                board && typeof board.id === "number" &&
                typeof board.title === "string" &&
                board.lists && LIST_IDS.every(listId => Array.isArray(board.lists[listId]))
            );

        if (validBoards) {
            boardData = parsedData;
            if (!boardData.boards.some(board => board.id === activeBoardId)) {
                activeBoardId = boardData.boards[0].id;
            }
        }
    } catch (error) {
        console.warn("Saved TaskFlow data couldn't be parsed. Starting with a fresh board.", error);
    }
}

function renderTasks() {
    const board = getActiveBoard();
    if (!board) return;

    boardSelector.replaceChildren();
    boardData.boards.forEach(boardItem => {
        const option = document.createElement("option");
        option.value = boardItem.id;
        option.textContent = boardItem.title;
        boardSelector.appendChild(option);
    });
    boardSelector.value = String(activeBoardId);
    currentBoardTitle.textContent = board.title;

    document.querySelectorAll(".task-list").forEach(list => {
        const listId = list.id;
        const container = list.querySelector(".task-container");
        container.replaceChildren();

        board.lists[listId].forEach(taskData => {
            createTaskElement(taskData, container, listId, board.id);
        });
    });
}

loadTasks();
setupDropZones();
renderTasks();

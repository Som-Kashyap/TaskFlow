
const addButtons = document.querySelectorAll(".add-task");

function createTask(container) {
    const title = prompt("Enter task title:");

    if (!title || title.trim() === "") {
        return;
    }

    const task = document.createElement("div");
    task.classList.add("task-card");

    task.textContent = title;

    container.appendChild(task);
}

addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const container = button.parentElement.querySelector(".task-container");

        createTask(container);
    });
});

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

todoForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const value = todoInput.value.trim();

    if (value === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = value;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", function () {
        li.remove();
    });

    const updateBtn = document.createElement("button");
    updateBtn.textContent = "Update";

    updateBtn.addEventListener("click", function () {
        const newTask = prompt("Enter your task", span.textContent);

        if (newTask !== null && newTask.trim() !== "") {
            span.textContent = newTask;
        }
    });

    li.appendChild(span);
    li.appendChild(removeBtn);
    li.appendChild(updateBtn);

    todoList.appendChild(li);

    todoInput.value = "";
});
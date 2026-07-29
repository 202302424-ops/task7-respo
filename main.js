let todoForm = document.querySelector("#todoForm");
let todoInput = todoForm.querySelector("input");
let todoList = document.querySelector("#todoList");
let submitBtn = todoForm.querySelector("button");

let currentEditingLi = null;

let createLiElement = (text) => {
    const newLi = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;
    newLi.appendChild(span);
    return newLi;
};

let updateLiElement = (li) => {
    const updateLi = document.createElement("button");
    updateLi.textContent = "Update"; // تم التغيير من Edit إلى Update

    updateLi.addEventListener("click", () => {
        todoInput.value = li.querySelector("span").textContent;
        todoInput.focus();
        currentEditingLi = li;
        submitBtn.textContent = "Update";
    });

    return updateLi;
};

let deleteLiElement = (li) => {
    const delLi = document.createElement("button");
    delLi.textContent = "Remove"; // تم التغيير من Delete إلى Remove

    delLi.addEventListener("click", () => {
        if (currentEditingLi === li) {
            currentEditingLi = null;
            todoInput.value = "";
            submitBtn.textContent = "add";
        }
        li.remove();
    });

    return delLi;
};

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let value = todoInput.value.trim();

    if (!value) {
        return;
    }

    if (currentEditingLi) {
        currentEditingLi.querySelector("span").textContent = value;
        currentEditingLi = null;
        submitBtn.textContent = "add";
    } else {
        const newli = createLiElement(value);
        const updateLi = updateLiElement(newli);
        const delLi = deleteLiElement(newli);

        newli.appendChild(updateLi);
        newli.appendChild(delLi);
        todoList.appendChild(newli);
    }

    todoInput.value = "";
});
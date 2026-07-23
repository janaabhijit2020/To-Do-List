const inputBox = document.getElementById("input_box");
const listContainer = document.getElementById("list_container");

// Add Task
function addTask() {
    const task = inputBox.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        inputBox.focus();
        return;
    }

    // Create new list item
    const li = document.createElement("li");
    li.textContent = task;

    // Create delete button
    const span = document.createElement("span");
    span.innerHTML = "\u00D7";

    li.appendChild(span);
    listContainer.appendChild(li);

    // Clear input
    inputBox.value = "";
    inputBox.focus();

    saveData();
}

// Add task by pressing Enter
inputBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Handle task complete/delete
listContainer.addEventListener("click", function (event) {

    // Complete task
    if (event.target.tagName === "LI") {
        event.target.classList.toggle("checked");
        saveData();
    }

    // Delete task
    else if (event.target.tagName === "SPAN") {
        event.target.parentElement.remove();
        saveData();
    }

});

// Save tasks
function saveData() {
    localStorage.setItem("todo-data", listContainer.innerHTML);
}

// Show tasks after refresh
function showTask() {
    const savedData = localStorage.getItem("todo-data");

    if (savedData) {
        listContainer.innerHTML = savedData;
    }
}

showTask();
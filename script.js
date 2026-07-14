const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach((task) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <button class="completeBtn">✔</button>
            <button class="editBtn">Edit</button>
            <button class="deleteBtn">Delete</button>
        `;

        taskList.appendChild(li);

    });

}

addBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

    displayTasks();

});

taskList.addEventListener("click", function (e) {

    const li = e.target.closest("li");

    if (!li) return;

    const index = Array.from(taskList.children).indexOf(li);

    if (e.target.classList.contains("completeBtn")) {

        tasks[index].completed = !tasks[index].completed;

    }

    if (e.target.classList.contains("editBtn")) {

        const newTask = prompt("Edit Task", tasks[index].text);

        if (newTask && newTask.trim() !== "") {

            tasks[index].text = newTask.trim();

        }

    }

    if (e.target.classList.contains("deleteBtn")) {

        tasks.splice(index, 1);

    }

    saveTasks();

    displayTasks();

});

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        displayTasks();

    });

});

displayTasks();
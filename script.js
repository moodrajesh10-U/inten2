const taskInput =
    document.getElementById("taskInput");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const taskList =
    document.getElementById("taskList");

const filterButtons =
    document.querySelectorAll(".filter-btn");

let tasks =
    JSON.parse(localStorage.getItem("tasks")) ||
    [];

let currentFilter = "all";

/* -----------------------
   SAVE TO LOCAL STORAGE
----------------------- */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

/* -----------------------
   RENDER TASKS
----------------------- */

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks =
            tasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filteredTasks =
            tasks.filter(task => task.completed);

    }

    filteredTasks.forEach(task => {

        const li =
            document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="task-actions">

                <button class="complete-btn">
                    ✓
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

/* -----------------------
   CREATE TASK
----------------------- */

addTaskBtn.addEventListener(
    "click",
    () => {

        const text =
            taskInput.value.trim();

        if (text === "") return;

        tasks.push({
            id: Date.now(),
            text,
            completed: false
        });

        saveTasks();
        renderTasks();

        taskInput.value = "";

    });

/* -----------------------
   EVENT DELEGATION
----------------------- */

taskList.addEventListener(
    "click",
    (event) => {

        const li =
            event.target.closest("li");

        if (!li) return;

        const id =
            Number(li.dataset.id);

        /* DELETE */

        if (
            event.target.classList
            .contains("delete-btn")
        ) {

            tasks =
                tasks.filter(
                    task => task.id !== id
                );

        }

        /* COMPLETE */

        if (
            event.target.classList
            .contains("complete-btn")
        ) {

            tasks =
                tasks.map(task => {

                    if (task.id === id) {

                        task.completed = !task.completed;

                    }

                    return task;

                });

        }

        /* UPDATE */

        if (
            event.target.classList
            .contains("edit-btn")
        ) {

            const task =
                tasks.find(
                    task => task.id === id
                );

            const updatedText =
                prompt(
                    "Edit Task",
                    task.text
                );

            if (updatedText) {

                task.text =
                    updatedText.trim();

            }

        }

        saveTasks();
        renderTasks();

    });

/* -----------------------
   FILTERS
----------------------- */

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            currentFilter =
                button.dataset.filter;

            renderTasks();

        });

});

/* -----------------------
   INITIAL LOAD
----------------------- */

renderTasks();
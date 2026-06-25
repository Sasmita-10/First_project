const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

loadTasks();

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function addTask(){

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    createTask(taskText,false);

    saveTask(taskText,false);

    taskInput.value = "";
}

function createTask(text, completed){

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = text;

    if(completed){
        span.classList.add("completed");
    }

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.className = "complete-btn";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";

    completeBtn.onclick = function(){

        span.classList.toggle("completed");

        updateLocalStorage();
    };

    deleteBtn.onclick = function(){

        li.remove();

        updateLocalStorage();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
}

function saveTask(text, completed){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text:text,
        completed:completed
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateLocalStorage(){

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {

        tasks.push({
            text:li.querySelector(".task-text").textContent,
            completed:li.querySelector(".task-text").classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}
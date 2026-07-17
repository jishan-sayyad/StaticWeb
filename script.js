const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask(){

    const task = taskInput.value.trim();

    if(task === ""){
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    const actions = document.createElement("div");
    actions.className = "actions";

    const completeBtn = document.createElement("button");
    completeBtn.innerHTML = "✔";
    completeBtn.className = "complete-btn";

    completeBtn.onclick = function(){
        span.classList.toggle("completed");
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "🗑";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function(){
        li.remove();
    }

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);

    taskInput.value = "";
    taskInput.focus();
}

taskInput.addEventListener("keypress",function(event){
    if(event.key==="Enter"){
        addTask();
    }
});
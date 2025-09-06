let add_btn = document.getElementById("add_btn");
let ul = document.getElementById("ul");
let input = document.getElementById("input");
let check=document.getElementById("check");
let container2 = document.getElementById("container2");

document.addEventListener("DOMContentLoaded", function() {
    loadTasks();
});

add_btn.addEventListener("click", function() {
    if (input.value === "") {
        alert("Please add the task..");
    } else {
        let taskText = input.value;
        input.value = "";
        
        addTaskToUI(taskText);
        
        saveTaskToLocalStorage(taskText);

        container2.style.display = 'block';
    }
});
check.addEventListener("click",function(){
    container2.style.display = 'block';
})
function addTaskToUI(taskText) {
    let li = document.createElement("li");
    li.setAttribute("id", "li");

    let hr = document.createElement("hr");
    let remove = document.createElement("div");
    remove.setAttribute("id", "remove");
    let edit = document.createElement("div");
    edit.setAttribute("id", "edit");
    let del = document.createElement("checkbox");
    del.setAttribute("id","del");
    
    remove.innerText = "x";
    edit.innerText = "✎"; 
    li.innerText = taskText;

    remove.addEventListener("click", function() {
        removeTaskFromLocalStorage(taskText);
        
        ul.removeChild(li);
    });

    edit.addEventListener("click", function() {
        let newtsk = prompt("Enter your new task..");
        if (newtsk) {
            li.childNodes[0].textContent = newtsk;
            
            updateTaskInLocalStorage(taskText, newtsk);
        }
    });

    del.addEventListener("click",function(){
        del.style.textdecoration = "line-through";
        removeTaskFromLocalStorage(taskText);
    });

    li.appendChild(remove);
    li.appendChild(edit);
    li.appendChild(del);
    li.appendChild(hr);
    ul.appendChild(li);
}

function saveTaskToLocalStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function removeTaskFromLocalStorage(taskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.filter(task => task !== taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTaskInLocalStorage(oldTaskText, newTaskText) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.map(task => task === oldTaskText ? newTaskText : task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(taskText => addTaskToUI(taskText));
}



// let add_btn = document.getElementById("add_btn");
// let ul = document.getElementById("ul");
// let input = document.getElementById("input");
// let container2 = document.getElementById("container2");
// let container1 = document.getElementById("container1");
// let enter_task = document.getElementById("h2");
// let check=document.getElementById("check");
// let remove;
// let li;
// check.addEventListener("click",function(){
//     container2.style.display = 'block';
// })
// add_btn.addEventListener("click", function() {
//     if (input.value === "") {
//         alert("Please add the task..");
//     } else {
//         let li = document.createElement("li");
//         li.setAttribute("id", "li");
//         let hr = document.createElement("hr");
//         let remove = document.createElement("div");
//         remove.setAttribute("id", "remove");
//         let edit = document.createElement("div");
//         edit.setAttribute("id", "edit");
//         remove.innerText = "x";
//         edit.innerText = "✎"; 
//         li.innerText = input.value;
//         input.value = "";

//         remove.addEventListener("click", function() {
//             ul.removeChild(li);
//         });

//         edit.addEventListener("click", function() {
//             let newtsk = prompt("Enter your new task..");
//             if (newtsk) {
//                 li.childNodes[0].textContent = newtsk;
//             }
//         });

//         li.appendChild(remove);
//         li.appendChild(edit);
//         li.appendChild(hr);
//         ul.appendChild(li);

//         container2.style.display = 'block';
//     }

//     const xhr = new XMLHttpRequest();
//     xhr.open("POST", "/abc");
//     xhr.setRequestHeader("Content-Type", "application/json");

//     xhr.send(JSON.stringify({
        
//     }));
// });

let add_btn = document.getElementById("add_btn");
let ul = document.getElementById("ul");
let input = document.getElementById("input");
let container2 = document.getElementById("container2");
let container1 = document.getElementById("container1");
let enter_task = document.getElementById("h2");
let check = document.getElementById("check");

check.addEventListener("click", function() {
    container2.style.display = 'block';
});

add_btn.addEventListener("click", function() {
    if (input.value === "") {
        alert("Please add the task..");
    } else {
        let li = document.createElement("li");
        li.setAttribute("id", "li");
        let hr = document.createElement("hr");
        let remove = document.createElement("div");
        remove.setAttribute("id", "remove");
        let edit = document.createElement("div");
        edit.setAttribute("id", "edit");
        remove.innerText = "x";
        edit.innerText = "✎"; 
        li.innerText = input.value;
        input.value = "";

        remove.addEventListener("click", function() {
            ul.removeChild(li);
        });

        edit.addEventListener("click", function() {
            let newtsk = prompt("Enter your new task..");
            if (newtsk) {
                li.childNodes[0].textContent = newtsk;
                sendTaskToServer(newtsk);
            }
        });

        li.appendChild(remove);
        li.appendChild(edit);
        li.appendChild(hr);
        ul.appendChild(li);

        container2.style.display = 'block';

        sendTaskToServer(input.value);
    }
});

function sendTaskToServer(task) {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/abc");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function() {
        if (xhr.status === 200) {
            console.log("Task sent successfully:", xhr.responseText);
        } else {
            console.error("Error sending task:", xhr.statusText);
        }
    };

    xhr.send(JSON.stringify({
        task: task
    }));
}


let content = document.getElementById("signdiv");
let content2 = document.getElementById("logindiv");
let signin = document.getElementById("signIn");
let login = document.getElementById("login");
let sublog = document.getElementById("sublog");
let subsign = document.getElementById("subsign");
let nme = document.getElementById("name");
let mail = document.getElementById("mail");
let mail1 = document.getElementById("mail1");
let password = document.getElementById("password");
let password1 = document.getElementById("password1");

signin.addEventListener("click", function () {
    content.style.display = "block";
    content2.style.display = "none";
});

login.addEventListener("click", function () {
    content2.style.display = "block";
    content.style.display = "none";
});

sublog.addEventListener("click", function () {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/login");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onreadystatechange = () => {
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
                if(mail1.value=="" && password1.value=="")
                {
                    alert("Please fill the form");
                }
                else
                {
                  if (response.success==true) {
                     window.location.href='/route';
                  } else if(response.success==false) {
                     alert("Invalid email or password");
                 }
            }
        } 
    }
        
    xhr.send(JSON.stringify({
        email: mail1.value,
        password: password1.value})
    )}

);

subsign.addEventListener("click", function () {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/signin");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onreadystatechange = () => {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                if(nme.value=="" && mail.value=="" && password.value=="")
                {
                    alert("Please fill the form")
                }
                else
                {
                 console.log("Signed up successfully");
                 alert("Sign-up successful. You can now log in.");
                 content.style.display = "none"; 
                 content2.style.display = "block";
                }
            } else {
                alert("An error occurred during sign-up");
            }
        }
    };

    xhr.send(JSON.stringify({
        name: nme.value,
        email: mail.value,
        password: password.value
    }));
});
let xhr=new XMLHttpRequest();
xhr.open("GET","/toDo.html");
xhr.send();
xhr.onreadystatechange=()=>{
    if(readyState == 4)
    {
        window.location.href="/toDo.html";
    }
}



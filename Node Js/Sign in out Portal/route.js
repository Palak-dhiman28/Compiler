let started=document.getElementById("btn");

started.addEventListener("click",function(){
     const xhr=new XMLHttpRequest();
     xhr.open("GET","/extra.html");
     xhr.send();
     xhr.onreadystatechange=()=>{
        if(xhr.readyState == 4)
        {
            window.location.href="/toDo.html";
        }
     }
});


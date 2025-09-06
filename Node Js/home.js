let btn=document.getElementById("btn");
btn.addEventListener("click",function(){
    let xhr=new XMLHttpRequest();
    xhr.open("GET","./about.html");
    xhr.send();
    xhr.onreadystatechange
})
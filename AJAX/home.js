let home=document.getElementById("about");
let btn=document.getElementById("about_btn");
btn.addEventListener("click",function()
 {
      let xhr=new XMLHttpRequest();
      xhr.open("GET","about.html");
      xhr.send();

      xhr.onload=function(){
        home.innerHTML=xhr.responseText;
        console.log(responseText);
      }

});
const textEL = document.getElementById('text');
const speakEL = document.getElementById('speak');

speakEL.addEventListener('click', speakText);
function speakText() {
    
    if(text.value=="")
    {
        alert("Please Enter text.")
    }
    else{
    window.speechSynthesis.cancel();

    const text = textEL.value;
    const obj = new SpeechSynthesisUtterance(text);
   
    window.speechSynthesis.speak(obj);
    }
}



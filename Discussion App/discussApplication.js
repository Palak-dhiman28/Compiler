
let right = document.getElementById("ryt");
let left2 = document.getElementById("left2");
let ryt2 = document.getElementById("ryt2");
let ques = document.getElementById("ques");
let res = document.getElementById("res");
let resolve = document.getElementById("rytbtn1");
let response = document.getElementById("rytbtn2");
let txt1 = document.getElementById("tx");
let txt2 = document.getElementById("tx2");
let currentQuestionIndex = null;

const entries = JSON.parse(localStorage.getItem('entries')) || [];
let responses = JSON.parse(localStorage.getItem('responses')) || [];

const saveToLocalStorage = () => {
    localStorage.setItem('entries', JSON.stringify(entries));
    localStorage.setItem('responses', JSON.stringify(responses));
};

const loadFromLocalStorage = () => {
    left2.innerHTML = ""; 
    entries.forEach((entry, index) => {
        let div = document.createElement("div");
        div.setAttribute("id", "leftdiv1");
        let h1 = document.createElement("h1");
        h1.setAttribute("id", "lefthead");
        let p1 = document.createElement("p");
        p1.setAttribute("id", "leftpara");
        h1.innerHTML = entry.subject;
        p1.innerHTML = entry.question;
        div.appendChild(h1);
        div.appendChild(p1);
        left2.appendChild(div);

        div.addEventListener('click', () => {
            right.style.display = "none";
            ryt2.style.display = "block";

            ques.innerHTML = "";
            res.innerHTML = "";

            let head = document.createElement("h1");
            head.innerHTML = h1.innerHTML;
            let para = document.createElement("p");
            para.innerHTML = p1.innerHTML;
            ques.appendChild(head);
            ques.appendChild(para);

            currentQuestionIndex = index;

            const questionResponses = responses.filter(r => r.questionIndex === currentQuestionIndex);
            questionResponses.forEach(response => {
                if (response.type === "heading") {
                    let h1 = document.createElement("h1");
                    h1.innerText = response.text;
                    res.appendChild(h1);
                } else if (response.type === "paragraph") {
                    let p = document.createElement("p");
                    p.innerText = response.text;
                    res.appendChild(p);
                }
            });

            resolve.removeEventListener("click", resolveHandler);
            resolve.addEventListener("click", resolveHandler);
        });
    });
};

function resolveHandler() {
    if (currentQuestionIndex !== null) {
        let questionDiv = left2.querySelectorAll("#leftdiv1")[currentQuestionIndex];
        if (questionDiv) {
            left2.removeChild(questionDiv);
            entries.splice(currentQuestionIndex, 1);
            responses = responses.filter(r => r.questionIndex !== currentQuestionIndex);

            responses = responses.map(r => {
                if (r.questionIndex > currentQuestionIndex) {
                    return { ...r, questionIndex: r.questionIndex - 1 };
                }
                return r;
            });

            saveToLocalStorage();
            right.style.display = "block";
            ryt2.style.display = "none";
            ques.innerHTML = "";
            res.innerHTML = "";
            currentQuestionIndex = null;

            loadFromLocalStorage();
        }
    }
}

var fun1 = function() {
    right.innerHTML = "";
    let h = document.createElement("h1");
    let p = document.createElement("p");

    let enter = document.createElement("input");
    enter.setAttribute("placeholder", "Enter Subject.");
    enter.setAttribute("id", "enter");

    let text = document.createElement("textarea");
    text.setAttribute("placeholder", "Enter a Question...");
    text.setAttribute("id", "text");

    h.innerHTML = "Welcome to Discussion Portal!";
    p.innerHTML = "Enter a subject and question to get started";

    right.appendChild(h);
    right.appendChild(p);
    right.appendChild(enter);
    right.appendChild(text);

    let btnn = document.createElement("button");
    btnn.setAttribute("id", "btn3");
    btnn.innerHTML = "Submit";
    right.appendChild(btnn);

    btnn.addEventListener('click', function() {
        if (enter.value.trim() !== "" || text.value.trim() !== "") {
            
            let inpt = enter.value;
            let txt = text.value;
            let div = document.createElement("div");
            left2.appendChild(div);
            div.setAttribute("id", "leftdiv1");
            let h1 = document.createElement("h1");
            h1.setAttribute("id", "lefthead");
            let p1 = document.createElement("p");
            p1.setAttribute("id", "leftpara");
            div.appendChild(h1);
            div.appendChild(p1);

            h1.innerHTML = inpt;
            p1.innerHTML = txt;

            enter.value = "";
            text.value = "";

            div.addEventListener('click', () => {
                right.style.display = "none";
                ryt2.style.display = "block";

                ques.innerHTML = "";
                res.innerHTML = "";

                let head = document.createElement("h1");
                head.innerHTML = h1.innerHTML;
                let para = document.createElement("p");
                para.innerHTML = p1.innerHTML;
                ques.appendChild(head);
                ques.appendChild(para);

                currentQuestionIndex = entries.length;
            });
            entries.push({ subject: inpt, question: txt });
            saveToLocalStorage();
        } else {
            alert('Please enter information');
        }
    });

    ryt2.style.display = "none";
    right.style.display = "block";
};

let btn = document.getElementById("btn1");
btn.addEventListener("click", fun1);

left2.addEventListener("click", function(e) {
    right.style.display = "none";
    ryt2.style.display = "block";

    const div = e.target.closest("#leftdiv1");
    if (div) {
        ques.innerHTML = "";
        const lefthead = div.querySelector("#lefthead").innerText;
        const leftpara = div.querySelector("#leftpara").innerText;

        let head = document.createElement("h1");
        ques.appendChild(head);
        head.innerHTML = lefthead;

        let para = document.createElement("p");
        ques.appendChild(para);
        para.innerHTML = leftpara;

        currentQuestionIndex = Array.from(left2.querySelectorAll("#leftdiv1")).indexOf(div);

        res.innerHTML = "";
        const questionResponses = responses.filter(r => r.questionIndex === currentQuestionIndex);
        questionResponses.forEach(response => {
            if (response.type === "heading") {
                let h1 = document.createElement("h1");
                h1.innerText = response.text;

                // let like_div = document.createElement("div");
                // like_div.setAttribute("id", "like_div");

                // let like = document.createElement('div');
                // like.setAttribute("id", "lk");
                // like.innerHTML = '<i class="fa-solid fa-thumbs-up"></i>';

                // let count_like = document.createElement("div");
                // count_like.setAttribute("id", "count1");
                // count_like.innerHTML = 0;

                // let dis = document.createElement('div');
                // dis.setAttribute("id", "ds");
                // dis.innerHTML = '<i class="fa-solid fa-thumbs-down"></i>';

                // let count_dislike = document.createElement("div");
                // count_dislike.setAttribute("id", "count2");
                // count_dislike.innerHTML = 0;

                res.appendChild(h1);
                // h1.appendChild(like_div);
                // like_div.appendChild(like);
                // like_div.appendChild(count_like);
                // like_div.appendChild(dis);
                // like_div.appendChild(count_dislike);

            } else if (response.type === "paragraph") {
                let p = document.createElement("p");
                p.innerText = response.text;
                res.appendChild(p);
            }
        });
    }
});

response.addEventListener("click", function() {
    if (txt1.value === "" || txt2.value === "") {
        alert("Please Fill the form");
    } else {
        let tex1 = document.createElement("h1");
        res.appendChild(tex1);
        tex1.innerText = txt1.value;
        txt1.value = "";

        let tex2 = document.createElement("p");
        res.appendChild(tex2);
        tex2.innerText = txt2.value;
        txt2.value = "";

        if (currentQuestionIndex !== null) {
            responses.push({ questionIndex: currentQuestionIndex, type: "heading", text: tex1.innerText });
            responses.push({ questionIndex: currentQuestionIndex, type: "paragraph", text: tex2.innerText });
            saveToLocalStorage();
        }
    }
});

window.onload = function() {
    loadFromLocalStorage();
};

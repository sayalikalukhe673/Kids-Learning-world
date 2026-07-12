let name = localStorage.getItem("studentName") || "Student";

let score = localStorage.getItem("score") || 0;

document.getElementById("studentName").innerHTML = name;

document.getElementById("marks").innerHTML =
"Score : " + score + " / 10";

let today = new Date();

document.getElementById("date").innerHTML =
today.toLocaleDateString();

window.onload = function () {

    const duration = 5000;

    const end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount:4,
            angle:60,
            spread:70,
            origin:{x:0}
        });

        confetti({
            particleCount:4,
            angle:120,
            spread:70,
            origin:{x:1}
        });

        if (Date.now() < end) {

            requestAnimationFrame(frame);

        }

    })();

}
let studentName = localStorage.getItem("studentName");

document.getElementById("studentName").innerHTML = studentName;
let score = localStorage.getItem("score");

document.getElementById("marks").innerHTML =
"Your Score : " + score;
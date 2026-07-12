const quiz = [

{
question:"A for ?",
options:["Apple","Ball","Cat","Dog"],
answer:0
},

{
question:"2 + 2 = ?",
options:["2","3","4","5"],
answer:2
},

{
question:"Which animal says Meow?",
options:["Dog","Cat","Lion","Cow"],
answer:1
},

{
question:"Which color is Banana?",
options:["Blue","Yellow","Black","Pink"],
answer:1
},

{
question:"How many fingers are there in one hand?",
options:["3","4","5","6"],
answer:2
}

];

let current = 0;
let score = 0;

showQuestion();

function showQuestion(){

document.getElementById("question").innerHTML =
quiz[current].question;

document.getElementById("op1").innerHTML =
quiz[current].options[0];

document.getElementById("op2").innerHTML =
quiz[current].options[1];

document.getElementById("op3").innerHTML =
quiz[current].options[2];

document.getElementById("op4").innerHTML =
quiz[current].options[3];

}

function checkAnswer(option){

if(option==quiz[current].answer){

score++;

document.getElementById("score").innerHTML=
"Score : "+score;

alert("✅ Correct");

}
else{

alert("❌ Wrong");

}

}

function nextQuestion(){

    if(current < quiz.length - 1){

        current++;

        showQuestion();

    }
    else{

        // Score Save
        localStorage.setItem("score", score);

        // Result Popup
        alert("🎉 Quiz Finished!\n\nYour Score : " + score);

        // Certificate Page Open
        window.location.href = "certificate.html";

    }

}
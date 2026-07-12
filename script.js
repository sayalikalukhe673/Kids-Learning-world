const alphabets = [

{emoji:"🍎",letter:"A",word:"Apple"},
{emoji:"⚽",letter:"B",word:"Ball"},
{emoji:"🐱",letter:"C",word:"Cat"},
{emoji:"🐶",letter:"D",word:"Dog"},
{emoji:"🐘",letter:"E",word:"Elephant"},
{emoji:"🐟",letter:"F",word:"Fish"},
{emoji:"🦒",letter:"G",word:"Giraffe"},
{emoji:"🏠",letter:"H",word:"House"},
{emoji:"🍦",letter:"I",word:"Ice Cream"},
{emoji:"🫙",letter:"J",word:"Jug"},
{emoji:"🪁",letter:"K",word:"Kite"},
{emoji:"🦁",letter:"L",word:"Lion"},
{emoji:"🐵",letter:"M",word:"Monkey"},
{emoji:"🪺",letter:"N",word:"Nest"},
{emoji:"🍊",letter:"O",word:"Orange"},
{emoji:"🦜",letter:"P",word:"Parrot"},
{emoji:"👑",letter:"Q",word:"Queen"},
{emoji:"🐰",letter:"R",word:"Rabbit"},
{emoji:"☀️",letter:"S",word:"Sun"},
{emoji:"🐯",letter:"T",word:"Tiger"},
{emoji:"☂️",letter:"U",word:"Umbrella"},
{emoji:"🚐",letter:"V",word:"Van"},
{emoji:"⌚",letter:"W",word:"Watch"},
{emoji:"🎻",letter:"X",word:"Xylophone"},
{emoji:"🪀",letter:"Y",word:"Yo-Yo"},
{emoji:"🦓",letter:"Z",word:"Zebra"}

];

let index = 0;

showLetter();

function showLetter(){

document.getElementById("emoji").innerHTML = alphabets[index].emoji;

document.getElementById("letter").innerHTML = alphabets[index].letter;

document.getElementById("word").innerHTML = alphabets[index].word;

document.getElementById("sentence").innerHTML =
alphabets[index].letter + " for " + alphabets[index].word;

}

function nextLetter(){

if(index < alphabets.length-1){

index++;

showLetter();
speakWord();

}

}

function previousLetter(){

if(index > 0){

index--;

showLetter();
speakWord();

}

}
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 100;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});

function speakWord(){

    let messages = {

        "A":"A for Apple. Apple is a fruit.",
        "B":"B for Ball. Ball is used to play.",
        "C":"C for Cat. Cat is a pet animal.",
        "D":"D for Dog. Dog is a loyal animal.",
        "E":"E for Elephant. Elephant is the largest land animal.",
        "F":"F for Fish. Fish lives in water.",
        "G":"G for Giraffe. Giraffe has a long neck.",
        "H":"H for House. We live in a house.",
        "I":"I for Ice Cream. Ice cream is sweet.",
        "J":"J for Jug. A jug holds water.",
        "K":"K for Kite. Kite flies in the sky.",
        "L":"L for Lion. Lion is the king of the jungle.",
        "M":"M for Monkey. Monkey likes bananas.",
        "N":"N for Nest. Birds live in nests.",
        "O":"O for Orange. Orange is a juicy fruit.",
        "P":"P for Parrot. Parrot is a green bird.",
        "Q":"Q for Queen. Queen wears a crown.",
        "R":"R for Rabbit. Rabbit likes carrots.",
        "S":"S for Sun. The sun gives us light.",
        "T":"T for Tiger. Tiger is a wild animal.",
        "U":"U for Umbrella. Umbrella protects us from rain.",
        "V":"V for Van. Van is a vehicle.",
        "W":"W for Watch. A watch tells time.",
        "X":"X for Xylophone. Xylophone is a musical instrument.",
        "Y":"Y for Yo-Yo. Yo-Yo is a toy.",
        "Z":"Z for Zebra. Zebra has black and white stripes."

    };

    let speech = new SpeechSynthesisUtterance(messages[alphabets[index].letter]);

    speech.lang = "en-US";
    speech.rate = 0.8;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);

}
function startLearning(){

    let name = document.getElementById("studentName").value;

    localStorage.setItem("studentName", name);

    window.location.href = "alphabet.html";

}
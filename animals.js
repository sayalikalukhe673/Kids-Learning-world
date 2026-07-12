const animals = [

{emoji:"🦁",letter:"L",word:"Lion"},
{emoji:"🐘",letter:"E",word:"Elephant"},
{emoji:"🐯",letter:"T",word:"Tiger"},
{emoji:"🐵",letter:"M",word:"Monkey"},
{emoji:"🐶",letter:"D",word:"Dog"},
{emoji:"🐱",letter:"C",word:"Cat"},
{emoji:"🦒",letter:"G",word:"Giraffe"},
{emoji:"🦓",letter:"Z",word:"Zebra"},
{emoji:"🐼",letter:"P",word:"Panda"},
{emoji:"🦘",letter:"K",word:"Kangaroo"}

];

let index = 0;

showAnimal();

function showAnimal(){

    document.getElementById("emoji").innerHTML = animals[index].emoji;

    document.getElementById("letter").innerHTML = animals[index].letter;

    document.getElementById("word").innerHTML = animals[index].word;

    document.getElementById("sentence").innerHTML =
    "This is " + animals[index].word;

}

function nextLetter(){

    if(index < animals.length-1){

        index++;

        showAnimal();
        speakWord();

    }

}

function previousLetter(){

    if(index > 0){

        index--;

        showAnimal();
        speakWord();

    }

}
function speakWord(){

    let messages = {

        "Lion":"Lion. Lion is the king of the jungle.",
        "Tiger":"Tiger. Tiger is a wild animal.",
        "Elephant":"Elephant. Elephant is the largest land animal.",
        "Monkey":"Monkey. Monkey likes bananas.",
        "Rabbit":"Rabbit. Rabbit likes carrots.",
        "Dog":"Dog. Dog is a loyal animal.",
        "Cat":"Cat. Cat is a pet animal.",
        "Fish":"Fish. Fish lives in water.",
        "Parrot":"Parrot. Parrot is a colorful bird.",
        "Zebra":"Zebra. Zebra has black and white stripes."

    };

    let speech = new SpeechSynthesisUtterance(messages[animals[index].word]);

    speech.lang="en-US";

    speech.rate=0.8;

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(speech);

}
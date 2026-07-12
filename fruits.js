const fruits = [

{emoji:"🍎",letter:"A",word:"Apple"},
{emoji:"🍌",letter:"B",word:"Banana"},
{emoji:"🍒",letter:"C",word:"Cherry"},
{emoji:"🥭",letter:"D",word:"Mango"},
{emoji:"🍇",letter:"E",word:"Grapes"},
{emoji:"🍊",letter:"F",word:"Orange"},
{emoji:"🍉",letter:"G",word:"Watermelon"},
{emoji:"🍍",letter:"H",word:"Pineapple"},
{emoji:"🥝",letter:"I",word:"Kiwi"},
{emoji:"🍓",letter:"J",word:"Strawberry"}

];

let index = 0;

showFruit();

function showFruit(){

document.getElementById("emoji").innerHTML = fruits[index].emoji;

document.getElementById("letter").innerHTML = fruits[index].letter;

document.getElementById("word").innerHTML = fruits[index].word;

document.getElementById("sentence").innerHTML =
"This is " + fruits[index].word;

}

function nextLetter(){

if(index < fruits.length-1){

index++;

showFruit();
speakWord();

}

}

function previousLetter(){

if(index > 0){

index--;

showFruit();
speakWord();

}

}
function speakWord(){

    let messages = {

        "Apple":"Apple is a healthy fruit.",
        "Banana":"Banana is yellow.",
        "Cherry":"Cherry is small and red.",
        "Mango":"Mango is the king of fruits.",
        "Grapes":"Grapes grow in bunches.",
        "Orange":"Orange is rich in Vitamin C.",
        "Watermelon":"Watermelon is juicy.",
        "Pineapple":"Pineapple has a rough skin.",
        "Kiwi":"Kiwi is a green fruit.",
        "Strawberry":"Strawberry is sweet."

    };

    let speech = new SpeechSynthesisUtterance(messages[fruits[index].word]);

    speech.lang="en-US";

    speech.rate=0.8;

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(speech);

}
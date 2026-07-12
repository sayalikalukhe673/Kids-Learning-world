const colors = [

{emoji:"🔴",letter:"1",word:"Red",color:"#ff4d4d"},
{emoji:"🔵",letter:"2",word:"Blue",color:"#4d79ff"},
{emoji:"🟢",letter:"3",word:"Green",color:"#4CAF50"},
{emoji:"🟡",letter:"4",word:"Yellow",color:"#FFD700"},
{emoji:"🟣",letter:"5",word:"Purple",color:"#9C27B0"},
{emoji:"🟠",letter:"6",word:"Orange",color:"#FF9800"},
{emoji:"⚫",letter:"7",word:"Black",color:"#222"},
{emoji:"⚪",letter:"8",word:"White",color:"#ffffff"},
{emoji:"🟤",letter:"9",word:"Brown",color:"#8B4513"},
{emoji:"🌸",letter:"10",word:"Pink",color:"#FF69B4"}

];

let index = 0;

showColor();

function showColor(){

document.getElementById("emoji").innerHTML=colors[index].emoji;

document.getElementById("letter").innerHTML=colors[index].letter;

document.getElementById("word").innerHTML=colors[index].word;

document.getElementById("sentence").innerHTML="This is "+colors[index].word;

document.body.style.background=colors[index].color;

}

function nextLetter(){

if(index<colors.length-1){

index++;

showColor();
speakWord();

}

}

function previousLetter(){

if(index>0){

index--;

showColor();
speakWord();

}

}
function speakWord(){

    let messages = {

        "Red":"Red color.",
        "Blue":"Blue color.",
        "Green":"Green color.",
        "Yellow":"Yellow color.",
        "Purple":"Purple color.",
        "Orange":"Orange color.",
        "Black":"Black color.",
        "White":"White color.",
        "Brown":"Brown color.",
        "Pink":"Pink color."

    };

    let speech = new SpeechSynthesisUtterance(messages[colors[index].word]);

    speech.lang="en-US";

    speech.rate=0.8;

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(speech);

}
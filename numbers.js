const numbers = [

{emoji:"1️⃣",number:"1",word:"One"},
{emoji:"2️⃣",number:"2",word:"Two"},
{emoji:"3️⃣",number:"3",word:"Three"},
{emoji:"4️⃣",number:"4",word:"Four"},
{emoji:"5️⃣",number:"5",word:"Five"},
{emoji:"6️⃣",number:"6",word:"Six"},
{emoji:"7️⃣",number:"7",word:"Seven"},
{emoji:"8️⃣",number:"8",word:"Eight"},
{emoji:"9️⃣",number:"9",word:"Nine"},
{emoji:"🔟",number:"10",word:"Ten"}

];

let index = 0;

showNumber();

function showNumber(){

document.getElementById("emoji").innerHTML=numbers[index].emoji;

document.getElementById("letter").innerHTML=numbers[index].number;

document.getElementById("word").innerHTML=numbers[index].word;

document.getElementById("sentence").innerHTML="Number "+numbers[index].word;

}

function nextLetter(){

if(index<numbers.length-1){

index++;

showNumber();
speakWord();

}

}

function previousLetter(){

if(index>0){

index--;

showNumber();
speakWord();

}

}
function speakWord(){

    let speech = new SpeechSynthesisUtterance(numbers[index].word);

    speech.lang = "en-US";
    speech.rate = 0.8;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);

}
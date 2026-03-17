const quotes = [
"The quick brown fox jumps over the lazy dog",
"Practice makes a person perfect",
"Typing fast needs accuracy not just speed",
"JavaScript makes web apps interactive"
];

let time = 60;
let timer;
let currentQuote = "";
let startTime;

function loadQuote(){
currentQuote = quotes[Math.floor(Math.random()*quotes.length)];
document.getElementById("quote").innerHTML = currentQuote.split("").map(c=>`<span>${c}</span>`).join("");
}

function startTest(){
time = document.getElementById("timeSelect").value;
document.getElementById("time").innerText = time;

loadQuote();
startTime = new Date();

timer = setInterval(()=>{
time--;
document.getElementById("time").innerText = time;
updateProgress();

if(time <= 0){
clearInterval(timer);
calculateResult();
}
},1000);
}

document.getElementById("input").addEventListener("input", function(){

let input = this.value;
let quoteSpans = document.querySelectorAll("#quote span");

let correct = 0;

quoteSpans.forEach((span, index)=>{
let char = input[index];

if(char == null){
span.classList.remove("correct","wrong");
}
else if(char === span.innerText){
span.classList.add("correct");
span.classList.remove("wrong");
correct++;
}
else{
span.classList.add("wrong");
span.classList.remove("correct");
}
});

let accuracy = (correct / input.length) * 100;
document.getElementById("accuracy").innerText = accuracy.toFixed(0);

});

function calculateResult(){

let input = document.getElementById("input").value;
let words = input.trim().split(" ").length;

let wpm = words;

document.getElementById("wpm").innerText = wpm;

alert(`Test Completed!\nWPM: ${wpm}`);
}

function updateProgress(){
let total = document.getElementById("timeSelect").value;
let percent = (time / total) * 100;
document.getElementById("progressBar").style.width = percent + "%";
}

function restartTest(){
location.reload();
}
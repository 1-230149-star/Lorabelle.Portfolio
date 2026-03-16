// typing animation

const text = "Absalon, Lorabelle";
let index = 0;

function type(){

document.querySelector(".typing").textContent =
text.slice(0,index);

index++;

if(index <= text.length){
setTimeout(type,120);
}

}

type();


// dark mode toggle

const toggle = document.getElementById("themeToggle");

toggle.onclick = () =>{
document.body.classList.toggle("dark");
}
const container = document.querySelector(".hearts-container");

function createFloating(){

const element = document.createElement("div");

const symbols = ["💗","💖","💞","✨","💓","🌸"];

element.innerHTML = symbols[Math.floor(Math.random()*symbols.length)];

element.classList.add(
symbols.includes("✨") ? "sparkle" : "heart"
);

element.style.left = Math.random()*100 + "vw";
element.style.animationDuration = (4 + Math.random()*4) + "s";

container.appendChild(element);

setTimeout(()=>{
element.remove();
},7000);

}

setInterval(createFloating,500);
// Loading Animation

window.onload = function() {

document.getElementById("loader").style.display = "none";

};



// Typing Effect

let text = "Hello, I'm Gauri Sharma 🚀";

let i = 0;

function typing() {

if (i < text.length) {

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing, 80);

}

}

typing();



// Particle Background

particlesJS("particles-js", {

particles: {

number: { value: 80 },

size: { value: 3 },

move: { speed: 2 }

}

});



// Mini Game

let box = document.getElementById("box");

let score = 0;

box.onclick = function() {

score++;

document.getElementById("score").innerHTML =
"Score: " + score;

box.style.top =
Math.random() * 300 + "px";

box.style.left =
Math.random() * 300 + "px";

};
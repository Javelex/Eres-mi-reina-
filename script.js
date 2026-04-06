/* ===== MUSICA ===== */
let music=document.getElementById("music");

function toggleMusic(){
if(music.paused){
music.play();
}else{
music.pause();
}
}

/* ===== MENSAJES ===== */
const mensajes=[
"Espero haberte sacado una sonrisa 🌙",
"Sabes, a veces también mereces descansar, un poco no hace daño",
"El mundo nesecita una heroína, y el papel te queda good",
"A decir verdad, pasaba columpiándome y quise dejarte una cosita por aquí",
"Recuerda siempre sonreír, aunque sea un poquito"
];

function mensaje(){
let r=Math.floor(Math.random()*mensajes.length);
document.getElementById("mensaje").innerText=mensajes[r];
}

/* ===== PUNTOS ===== */
let puntos=0;
let recompensaActivada=false;

function sumar(){

if(puntos>=100) return;

puntos++;
document.getElementById("score").innerText=puntos;

if(puntos===100 && !recompensaActivada){
recompensaActivada=true;
animacionRecompensa();
}
}

/* ===== ANIMACION FINAL ===== */
function animacionRecompensa(){

for(let i=0;i<40;i++){

let emoji=document.createElement("div");
emoji.className="reward";
emoji.innerText="✨";

emoji.style.left=Math.random()*100+"vw";
emoji.style.top="80vh";

document.body.appendChild(emoji);

setTimeout(()=>emoji.remove(),2000);
}

alert("🎉 Has desbloqueado una sonrisa!");
}

/* ===== SECRETO ===== */
function secreto(){
document.getElementById("hidden").style.display="block";
}

/* ===== LLUVIA ===== */
for(let i=0;i<80;i++){
let drop=document.createElement("div");
drop.className="rain";
drop.style.left=Math.random()*100+"vw";
drop.style.animationDuration=(Math.random()*1+0.5)+"s";
document.body.appendChild(drop);
}

/* ===== ESTRELLAS ===== */
document.addEventListener("mousemove",e=>{
let star=document.createElement("div");
star.className="star";
star.style.left=e.pageX+"px";
star.style.top=e.pageY+"px";
document.body.appendChild(star);

setTimeout(()=>star.remove(),1000);
});
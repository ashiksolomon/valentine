let step=0,tries=0;
const question=document.getElementById("question");
const photo=document.getElementById("photo");
const chat=document.getElementById("chat");
const music=document.getElementById("music");
const typingSound=document.getElementById("typingSound");
const timer=document.getElementById("timer");

function vibrate(p=[20]){if(navigator.vibrate)navigator.vibrate(p);}
function addBubble(m){const d=document.createElement("div");d.className="bubble me";d.innerText=m;chat.appendChild(d);}
function showTyping(){const t=document.createElement("div");t.id="typing";t.className="typing";t.innerText="Anooty is typing…";chat.appendChild(t);}
function hideTyping(){const t=document.getElementById("typing");if(t)t.remove();}
function delayedMessage(m,d=900){showTyping();typingSound.play();setTimeout(()=>{hideTyping();addBubble(m);vibrate([15]);},d);}

function updateTimer(){
 const n=new Date(),t=new Date();
 t.setHours(23,11,0,0);if(n>t)t.setDate(t.getDate()+1);
 const d=t-n;timer.innerText=`Next 11:11 in ${Math.floor(d/3600000)}h ${Math.floor(d/60000%60)}m ${Math.floor(d/1000%60)}s ✨`;
}
setInterval(updateTimer,1000);updateTimer();

function nextStep(){
 step++;
 if(step===1){delayedMessage("Hey Anooty 😌");photo.classList.remove("hidden");}
 if(step===2){photo.src="photo2.jpg";delayedMessage("You smiled and I was done for 😏");}
 if(step===3){photo.classList.add("hidden");delayedMessage("11:11 is about wishes ✨");}
 if(step===4){
  delayedMessage("Will you be my Valentine? 💍");
  document.getElementById("card").innerHTML+=`<div class='buttons'><button onclick='yesClicked()'>YES ❤️</button><button id='no'>NO 🙃</button></div>`;
  const no=document.getElementById("no");
  no.addEventListener("touchstart",e=>{e.preventDefault();tries++;vibrate([30,20,30]);no.style.left=Math.random()*70+'vw';no.style.top=Math.random()*70+'vh';if(tries>=3){no.innerText='YES 😌';no.onclick=yesClicked;}});
 }
}
function yesClicked(){music.play();addBubble("She said YES 🥹❤️");}

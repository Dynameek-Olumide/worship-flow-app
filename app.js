/* ================= LOGIN ================= */
function enterApp(){
if(!churchName.value) return;
loginScreen.style.display="none";
app.style.display="block";
}

/* ================= STATE ================= */
let timerSeconds=0;
let timerInterval=null;

let playlist=[];
let currentIndex=0;

/* ================= TIMER ================= */
function startTimer(){
if(timerInterval) return;

timerInterval=setInterval(()=>{
if(timerSeconds>0){
timerSeconds--;
renderTimer();
}
},1000);
}

function pauseTimer(){
clearInterval(timerInterval);
timerInterval=null;
}

function resetTimer(){
pauseTimer();
timerSeconds=0;
renderTimer();
}

function renderTimer(){
let m=Math.floor(timerSeconds/60);
let s=timerSeconds%60;

timer.innerText=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
updateAudience();
}

/* ================= PLAYLIST ================= */
function addToPlaylist(){
let text=playlistText.value;
if(!text) return;

playlist.push({
type:"text",
value:text
});

playlistText.value="";
renderPlaylist();
}

function renderPlaylist(){
playlistDiv.innerHTML="";

playlist.forEach((item,i)=>{
let div=document.createElement("div");
div.className="play-item";
div.innerText=item.value;

div.onclick=()=>loadItem(i);

playlistDiv.appendChild(div);
});
}

function loadItem(i){
currentIndex=i;

let item=playlist[i];

display.innerText=item.value;
updateAudience();
}

function nextItem(){
if(currentIndex<playlist.length-1){
currentIndex++;
loadItem(currentIndex);
}
}

function clearPlaylist(){
playlist=[];
renderPlaylist();
display.innerText="";
updateAudience();
}

/* ================= SONGS ================= */
function saveSong(){
let songs=JSON.parse(localStorage.getItem("songs")||"[]");

songs.push({
title:songTitle.value,
lyrics:songLyrics.value
});

localStorage.setItem("songs",JSON.stringify(songs));
renderSongs();
}

function renderSongs(){
let songs=JSON.parse(localStorage.getItem("songs")||"[]");

songList.innerHTML="";

songs.forEach(s=>{
let div=document.createElement("div");
div.className="song-item";
div.innerText=s.title;

div.onclick=()=>{
playlist.push({
type:"text",
value:s.lyrics
});

renderPlaylist();
};

songList.appendChild(div);
});
}

/* ================= IMAGE ================= */
function showImage(file){
let reader=new FileReader();

reader.onload=function(e){
display.innerText="";
projectImage.src=e.target.result;
projectImage.style.display="block";

updateAudienceImage(e.target.result);
};

reader.readAsDataURL(file);
}

/* ================= AUDIENCE ================= */
let audience=null;

function openAudience(){
audience=window.open("","_blank");

audience.document.body.innerHTML=`
<style>
body{margin:0;background:black;color:white;
display:flex;justify-content:center;align-items:center;
height:100vh;text-align:center;flex-direction:column;}
#display{font-size:6vw;width:90%;}
img{max-width:100%;max-height:70vh;}
#timer{font-size:10vw;font-weight:bold;}
</style>

<div id="display"></div>
<img id="aImage">
<div id="timer"></div>
`;
}

/* ================= SYNC ================= */
function updateAudience(){
if(!audience||audience.closed) return;

audience.document.getElementById("display").innerText=display.innerText;
audience.document.getElementById("timer").innerText=timer.innerText;
}

function updateAudienceImage(src){
if(!audience||audience.closed) return;

let img=audience.document.getElementById("aImage");
img.src=src;
img.style.display="block";
}

/* ================= INIT ================= */
renderPlaylist();
renderTimer();
renderSongs();
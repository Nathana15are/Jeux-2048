let size = 4;
let grid = [];
let score = 0;
let likes = 100;
let games = 200;
let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || {classic:[], infinite:[], hardcore:[], xxl:[]};

const gridEl = document.getElementById("grid");
const modeEl = document.getElementById("mode");
const themeEl = document.getElementById("theme");
const likesEl = document.getElementById("likes");
const gamesEl = document.getElementById("games");
const lbList = document.getElementById("leaderboard-list");

function initGame() {
  let mode = modeEl.value;
  size = (mode === "hardcore") ? 5 : (mode === "xxl") ? 6 : 4;
  grid = Array(size).fill().map(()=>Array(size).fill(0));
  addTile(); addTile();
  drawGrid();
}

function drawGrid() {
  gridEl.innerHTML = "";
  gridEl.style.gridTemplateColumns = `repeat(${size}, 60px)`;
  gridEl.style.gridTemplateRows = `repeat(${size}, 60px)`;
  let theme = themeEl.value;
  for (let i=0;i<size;i++) {
    for (let j=0;j<size;j++) {
      let val = grid[i][j];
      let div = document.createElement("div");
      div.className = "tile "+theme;
      div.textContent = val>0?val:"";
      div.style.backgroundColor = val? getColor(val,theme): "#ccc";
      gridEl.appendChild(div);
    }
  }
}

function getColor(val, theme) {
  if (theme=="dark") return "#222";
  if (theme=="pastel") return "#eee";
  return "rgba(255,255,255,0.2)";
}

function addTile() {
  let empty=[];
  for(let i=0;i<size;i++)for(let j=0;j<size;j++)if(grid[i][j]==0)empty.push([i,j]);
  if(empty.length==0)return;
  let [x,y]=empty[Math.floor(Math.random()*empty.length)];
  grid[x][y]=Math.random()<0.9?2:4;
}

function likeGame(){likes++;likesEl.textContent=likes;}
function restartGame(){games++;gamesEl.textContent=games;saveScore();initGame();}
function shareScore(){alert("Ton score: "+score+" (copié pour partage)");}

function saveScore(){
  let mode=modeEl.value;
  leaderboard[mode].push(score);
  leaderboard[mode].sort((a,b)=>b-a);
  leaderboard[mode]=leaderboard[mode].slice(0,10);
  localStorage.setItem("leaderboard",JSON.stringify(leaderboard));
  updateLeaderboard();
}

function updateLeaderboard(){
  let mode=modeEl.value;
  lbList.innerHTML="";
  leaderboard[mode].forEach((s,i)=>{
    let li=document.createElement("li");
    li.textContent=`${i+1}. ${s}`;
    lbList.appendChild(li);
  });
}

setInterval(()=>{likes+=2;likesEl.textContent=likes;games+=5;gamesEl.textContent=games;},10000);

modeEl.onchange=()=>{initGame();updateLeaderboard();}
themeEl.onchange=()=>{drawGrid();}
initGame();updateLeaderboard();

// Swipe fix mobile
let touchStartX=0,touchStartY=0;
gridEl.addEventListener("touchstart",e=>{
  touchStartX=e.touches[0].clientX;
  touchStartY=e.touches[0].clientY;
},{passive:true});
gridEl.addEventListener("touchend",e=>{
  let dx=e.changedTouches[0].clientX-touchStartX;
  let dy=e.changedTouches[0].clientY-touchStartY;
  if(Math.abs(dx)>Math.abs(dy)){
    if(dx>30) console.log("swipe right"); else if(dx<-30) console.log("swipe left");
  }else{
    if(dy>30) console.log("swipe down"); else if(dy<-30) console.log("swipe up");
  }
},{passive:true});
'use strict';
const $ = (id) => document.getElementById(id);
const BEST = 'zapgame.arcade.best.';
const META = {
  snake:{title:'Snake',description:'Pegue os pontos, cresça e não encoste em si mesmo.'},
  '2048':{title:'2048',description:'Deslize as peças, combine números iguais e chegue a 2048.'},
  pong:{title:'Pong',description:'Rebata a bola e vença o computador em uma partida de arcade.'}
};
let active='snake',snakeTimer=null,snake=[],direction='right',nextDirection='right',food={x:12,y:10},snakeScore=0;
let board=[],puzzleScore=0,pongFrame=0,pongLast=0,pong=null;
const GRID=20,CELL=20;
function readBest(key){try{return Number(localStorage.getItem(BEST+key))||0;}catch{return 0;}}
function saveBest(key,value,target){const best=Math.max(readBest(key),value);try{localStorage.setItem(BEST+key,String(best));}catch{} if(target)$(target).textContent=String(best);}
function selectGame(game){
  if(!META[game])game='snake';
  stopSnake();stopPong();active=game;
  Object.keys(META).forEach((key)=>$(key==='2048'?'2048View':key+'View').hidden=key!==game);
  document.querySelectorAll('[data-game-select]').forEach((button)=>button.classList.toggle('active',button.dataset.gameSelect===game));
  $('gameTitle').replaceChildren(document.createTextNode(META[game].title+' '),Object.assign(document.createElement('span'),{textContent:'Neon'}));
  $('gameDescription').textContent=META[game].description;
  if(game==='snake')resetSnake(false);
  if(game==='2048')newPuzzle();
  if(game==='pong')startPong();
}
function stopSnake(){if(snakeTimer!==null)clearInterval(snakeTimer);snakeTimer=null;}
function randomFood(){let point;do{point={x:Math.floor(Math.random()*GRID),y:Math.floor(Math.random()*GRID)}}while(snake.some((part)=>part.x===point.x&&part.y===point.y));return point;}
function resetSnake(start){
  stopSnake();snake=[{x:9,y:10},{x:8,y:10},{x:7,y:10}];direction='right';nextDirection='right';snakeScore=0;food=randomFood();
  $('snakeScore').textContent='0';$('snakeBest').textContent=String(readBest('snake'));
  $('snakeOverlay').hidden=start;$('snakeOverlay').querySelector('strong').textContent='PRONTO PARA JOGAR?';$('snakeOverlay').querySelector('span').textContent='Use as setas ou WASD para mover.';$('snakeStart').textContent='Começar partida';drawSnake();
  if(start)snakeTimer=setInterval(tickSnake,115);
}
function setSnakeDirection(value){
  const opposites={up:'down',down:'up',left:'right',right:'left'};
  if(!['up','down','left','right'].includes(value)||opposites[value]===direction)return;
  nextDirection=value;
  if(snakeTimer===null){resetSnake(true);nextDirection=value;}
}
function tickSnake(){
  direction=nextDirection;const delta={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[direction];
  const head={x:snake[0].x+delta[0],y:snake[0].y+delta[1]},ate=head.x===food.x&&head.y===food.y;
  const body=ate?snake:snake.slice(0,-1);
  if(head.x<0||head.x>=GRID||head.y<0||head.y>=GRID||body.some((part)=>part.x===head.x&&part.y===head.y)){
    stopSnake();saveBest('snake',snakeScore,'snakeBest');$('snakeOverlay').hidden=false;$('snakeOverlay').querySelector('strong').textContent='FIM DE JOGO';$('snakeOverlay').querySelector('span').textContent='Você fez '+snakeScore+' ponto(s).';$('snakeStart').textContent='Jogar novamente';return;
  }
  snake.unshift(head);
  if(ate){snakeScore+=10;$('snakeScore').textContent=String(snakeScore);saveBest('snake',snakeScore,'snakeBest');food=randomFood();}else snake.pop();
  drawSnake();
}
function drawSnake(){
  const canvas=$('snakeCanvas'),ctx=canvas.getContext('2d');ctx.fillStyle='#091321';ctx.fillRect(0,0,400,400);
  ctx.strokeStyle='rgba(73,229,162,.07)';ctx.lineWidth=1;
  for(let i=0;i<=GRID;i++){ctx.beginPath();ctx.moveTo(i*CELL,0);ctx.lineTo(i*CELL,400);ctx.stroke();ctx.beginPath();ctx.moveTo(0,i*CELL);ctx.lineTo(400,i*CELL);ctx.stroke();}
  ctx.fillStyle='#f4c963';ctx.shadowColor='#f4c963';ctx.shadowBlur=13;ctx.beginPath();ctx.arc(food.x*CELL+10,food.y*CELL+10,6,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  snake.forEach((part,index)=>{ctx.fillStyle=index===0?'#e7fff5':'#49e5a2';ctx.shadowColor='#49e5a2';ctx.shadowBlur=index===0?12:4;ctx.beginPath();ctx.roundRect(part.x*CELL+2,part.y*CELL+2,16,16,5);ctx.fill();});ctx.shadowBlur=0;
}
function newPuzzle(){
  board=Array(16).fill(0);puzzleScore=0;$('puzzleScore').textContent='0';$('puzzleBest').textContent=String(readBest('2048'));$('puzzleMessage').textContent='Combine os números iguais para alcançar 2048.';addTile();addTile();renderPuzzle();
}
function addTile(){const empty=[];board.forEach((value,index)=>{if(!value)empty.push(index)});if(!empty.length)return;const index=empty[Math.floor(Math.random()*empty.length)];board[index]=Math.random()<.9?2:4;}
function renderPuzzle(){
  const grid=$('puzzleBoard');grid.replaceChildren();board.forEach((value,index)=>{const tile=document.createElement('div');tile.className='tile';tile.dataset.value=String(value);tile.setAttribute('role','gridcell');tile.setAttribute('aria-label',value?'Casa '+(index+1)+': '+value:'Casa '+(index+1)+': vazia');tile.textContent=value?String(value):'';grid.append(tile);});
}
function indexes(direction,line){return Array.from({length:4},(_,step)=>direction==='left'?line*4+step:direction==='right'?line*4+3-step:direction==='up'?step*4+line:(3-step)*4+line);}
function movePuzzle(dir){
  let changed=false,earned=0;
  for(let line=0;line<4;line++){
    const cells=indexes(dir,line),values=cells.map((index)=>board[index]).filter(Boolean),merged=[];
    for(let i=0;i<values.length;i++){if(values[i]===values[i+1]){const sum=values[i]*2;merged.push(sum);earned+=sum;i++;}else merged.push(values[i]);}
    while(merged.length<4)merged.push(0);
    cells.forEach((index,step)=>{if(board[index]!==merged[step])changed=true;board[index]=merged[step];});
  }
  if(!changed)return;puzzleScore+=earned;addTile();$('puzzleScore').textContent=String(puzzleScore);saveBest('2048',puzzleScore,'puzzleBest');renderPuzzle();
  if(board.includes(2048))$('puzzleMessage').textContent='Você chegou a 2048! Continue para bater seu recorde.';
  else if(!canMove())$('puzzleMessage').textContent='Sem movimentos disponíveis. Comece um novo jogo.';
}
function canMove(){for(let row=0;row<4;row++)for(let col=0;col<4;col++){const i=row*4+col;if(board[i]===0)return true;if(col<3&&board[i]===board[i+1])return true;if(row<3&&board[i]===board[i+4])return true;}return false;}
function newPong(){return{playerY:171,cpuY:171,ballX:360,ballY:215,vx:4.2*(Math.random()<.5?-1:1),vy:(Math.random()-.5)*5,player:0,cpu:0,keys:{up:false,down:false}};}
function startPong(){pong=newPong();$('pongPlayerScore').textContent='0';$('pongCpuScore').textContent='0';pongLast=0;pongFrame=requestAnimationFrame(drawPong);}
function stopPong(){if(pongFrame)cancelAnimationFrame(pongFrame);pongFrame=0;pong=null;}
function resetBall(dir){pong.ballX=360;pong.ballY=215;pong.vx=4.2*dir;pong.vy=(Math.random()-.5)*5;}
function drawPong(time){
  if(!pong||active!=='pong')return;
  const ctx=$('pongCanvas').getContext('2d'),dt=pongLast?Math.min((time-pongLast)/16.67,2):1;pongLast=time;
  const paddle=88;if(pong.keys.up)pong.playerY-=6*dt;if(pong.keys.down)pong.playerY+=6*dt;pong.playerY=Math.max(8,Math.min(334,pong.playerY));
  const cpuCenter=pong.cpuY+paddle/2;if(cpuCenter<pong.ballY-12)pong.cpuY+=4*dt;else if(cpuCenter>pong.ballY+12)pong.cpuY-=4*dt;pong.cpuY=Math.max(8,Math.min(334,pong.cpuY));
  pong.ballX+=pong.vx*dt;pong.ballY+=pong.vy*dt;if(pong.ballY<9||pong.ballY>421)pong.vy*=-1;
  if(pong.vx<0&&pong.ballX<48&&pong.ballX>26&&pong.ballY>pong.playerY-9&&pong.ballY<pong.playerY+paddle+9){pong.vx=Math.abs(pong.vx)*1.04;pong.vy+=((pong.ballY-(pong.playerY+paddle/2))/(paddle/2))*2;}
  if(pong.vx>0&&pong.ballX>672&&pong.ballX<694&&pong.ballY>pong.cpuY-9&&pong.ballY<pong.cpuY+paddle+9){pong.vx=-Math.abs(pong.vx)*1.03;pong.vy+=((pong.ballY-(pong.cpuY+paddle/2))/(paddle/2))*2;}
  if(pong.ballX<0){pong.cpu++;$('pongCpuScore').textContent=String(pong.cpu);resetBall(1);}else if(pong.ballX>720){pong.player++;$('pongPlayerScore').textContent=String(pong.player);resetBall(-1);}
  ctx.fillStyle='#091321';ctx.fillRect(0,0,720,430);ctx.strokeStyle='#294c48';ctx.setLineDash([9,12]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(360,0);ctx.lineTo(360,430);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#49e5a2';ctx.shadowColor='#49e5a2';ctx.shadowBlur=13;ctx.beginPath();ctx.roundRect(28,pong.playerY,12,paddle,6);ctx.fill();
  ctx.fillStyle='#ff70ad';ctx.shadowColor='#ff70ad';ctx.beginPath();ctx.roundRect(680,pong.cpuY,12,paddle,6);ctx.fill();
  ctx.fillStyle='#fff';ctx.shadowColor='#fff';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(pong.ballX,pong.ballY,8,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  if(pong.player>=7||pong.cpu>=7){ctx.fillStyle='#07101bd9';ctx.fillRect(0,0,720,430);ctx.textAlign='center';ctx.fillStyle=pong.player>pong.cpu?'#49e5a2':'#ff70ad';ctx.font='900 31px system-ui';ctx.fillText(pong.player>pong.cpu?'VOCÊ VENCEU!':'O COMPUTADOR VENCEU',360,195);return;}
  pongFrame=requestAnimationFrame(drawPong);
}
function pongControl(dir,pressed){if(pong)pong.keys[dir]=pressed;}
function keyDown(event){
  const key=event.key.toLowerCase(),map={arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowleft:'left',a:'left',arrowright:'right',d:'right'};
  if((active==='snake'||active==='2048')&&map[key]){event.preventDefault();if(active==='snake')setSnakeDirection(map[key]);else movePuzzle(map[key]);}
  if(active==='pong'&&(key==='arrowup'||key==='w')){event.preventDefault();pongControl('up',true);}
  if(active==='pong'&&(key==='arrowdown'||key==='s')){event.preventDefault();pongControl('down',true);}
}
function keyUp(event){if(active!=='pong')return;const key=event.key.toLowerCase();if(key==='arrowup'||key==='w')pongControl('up',false);if(key==='arrowdown'||key==='s')pongControl('down',false);}
function init(){
  $('snakeStart').addEventListener('click',()=>resetSnake(true));$('puzzleRestart').addEventListener('click',newPuzzle);$('pongRestart').addEventListener('click',()=>{stopPong();startPong();});
  document.querySelectorAll('[data-snake-dir]').forEach((button)=>button.addEventListener('click',()=>setSnakeDirection(button.dataset.snakeDir)));
  document.querySelectorAll('[data-puzzle-dir]').forEach((button)=>button.addEventListener('click',()=>movePuzzle(button.dataset.puzzleDir)));
  document.querySelectorAll('[data-pong-control]').forEach((button)=>{const dir=button.dataset.pongControl;button.addEventListener('pointerdown',()=>pongControl(dir,true));['pointerup','pointerleave','pointercancel'].forEach((event)=>button.addEventListener(event,()=>pongControl(dir,false)));});
  document.querySelectorAll('[data-game-select]').forEach((button)=>button.addEventListener('click',()=>selectGame(button.dataset.gameSelect)));
  window.addEventListener('keydown',keyDown);window.addEventListener('keyup',keyUp);window.addEventListener('blur',()=>{if(pong)pong.keys={up:false,down:false};});
  const requested=new URLSearchParams(location.search).get('game');selectGame(META[requested]?requested:'snake');
}
document.addEventListener('DOMContentLoaded',init);
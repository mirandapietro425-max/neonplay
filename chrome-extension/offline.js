'use strict';

const $ = (id) => document.getElementById(id);
const BEST = 'zapgame.arcade.best.';
const META = {
  snake: { title: 'Snake', description: 'Pegue os pontos, cresça e não encoste em si mesmo.' },
  '2048': { title: '2048', description: 'Deslize as peças, combine números iguais e chegue a 2048.' },
  pong: { title: 'Pong', description: 'Rebata a bola e vença o computador em uma partida de arcade.' },
  breakout: { title: 'Paredão', description: 'Mova a plataforma, quebre os blocos e mantenha a bola no jogo.' },
  memory: { title: 'Memória', description: 'Encontre os oito pares com o menor número de tentativas.' }
};
const VIEW_IDS = {
  snake: 'snakeView',
  '2048': '2048View',
  pong: 'pongView',
  breakout: 'breakoutView',
  memory: 'memoryView'
};
const GRID = 20;
const CELL = 20;
const MEMORY_SYMBOLS = ['◆', '●', '▲', '✦', '⬟', '✚', '◉', '⬢'];

let active = 'snake';
let snakeTimer = null;
let snake = [];
let direction = 'right';
let nextDirection = 'right';
let food = null;
let snakeScore = 0;
let board = [];
let puzzleScore = 0;
let pongFrame = 0;
let pongLast = 0;
let pong = null;
let breakoutFrame = 0;
let breakoutLast = 0;
let breakout = null;
let memoryCards = [];
let memoryOpen = [];
let memoryMatched = new Set();
let memoryMoves = 0;
let memoryLocked = false;
let memoryTimeout = null;

function readBest(key) {
  try {
    const value = Number(localStorage.getItem(BEST + key));
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

function saveBest(key, value, target) {
  const best = Math.max(readBest(key), value);
  try { localStorage.setItem(BEST + key, String(best)); } catch {}
  if (target) $(target).textContent = String(best);
}

function saveLowestBest(key, value, target) {
  const previous = readBest(key);
  const best = previous ? Math.min(previous, value) : value;
  try { localStorage.setItem(BEST + key, String(best)); } catch {}
  if (target) $(target).textContent = String(best);
}

function stopSnake() {
  if (snakeTimer !== null) clearInterval(snakeTimer);
  snakeTimer = null;
}

function selectGame(game) {
  if (!META[game]) game = 'snake';
  stopSnake();
  stopPong();
  stopBreakout();
  if (memoryTimeout !== null) clearTimeout(memoryTimeout);
  memoryTimeout = null;
  active = game;

  Object.entries(VIEW_IDS).forEach(([key, id]) => { $(id).hidden = key !== game; });
  document.querySelectorAll('[data-game-select]').forEach((button) => {
    button.classList.toggle('active', button.dataset.gameSelect === game);
  });
  $('gameTitle').replaceChildren(
    document.createTextNode(META[game].title + ' '),
    Object.assign(document.createElement('span'), { textContent: 'Neon' })
  );
  $('gameDescription').textContent = META[game].description;

  if (game === 'snake') resetSnake(false);
  if (game === '2048') newPuzzle();
  if (game === 'pong') startPong();
  if (game === 'breakout') resetBreakout(false);
  if (game === 'memory') newMemory();
}

// Select an unoccupied cell directly; this always terminates, even on a full board.
function randomFood() {
  if (snake.length >= GRID * GRID) return null;
  const occupied = new Set(snake.map((part) => part.y * GRID + part.x));
  const freeIndex = Math.floor(Math.random() * (GRID * GRID - occupied.size));
  let remaining = freeIndex;
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (occupied.has(y * GRID + x)) continue;
      if (remaining === 0) return { x, y };
      remaining--;
    }
  }
  return null;
}

function resetSnake(start) {
  stopSnake();
  snake = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
  direction = 'right';
  nextDirection = 'right';
  snakeScore = 0;
  food = randomFood();
  $('snakeScore').textContent = '0';
  $('snakeBest').textContent = String(readBest('snake'));
  $('snakeOverlay').hidden = start;
  $('snakeOverlay').querySelector('strong').textContent = 'PRONTO PARA JOGAR?';
  $('snakeOverlay').querySelector('span').textContent = 'Use as setas ou WASD para mover.';
  $('snakeStart').textContent = 'Começar partida';
  drawSnake();
  if (start) snakeTimer = setInterval(tickSnake, 115);
}

function setSnakeDirection(value) {
  const opposites = { up: 'down', down: 'up', left: 'right', right: 'left' };
  if (!Object.hasOwn(opposites, value) || opposites[value] === direction) return;
  nextDirection = value;
  if (snakeTimer === null) {
    resetSnake(true);
    nextDirection = value;
  }
}

function tickSnake() {
  direction = nextDirection;
  const delta = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[direction];
  const head = { x: snake[0].x + delta[0], y: snake[0].y + delta[1] };
  const ate = Boolean(food && head.x === food.x && head.y === food.y);
  const body = ate ? snake : snake.slice(0, -1);

  if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID || body.some((part) => part.x === head.x && part.y === head.y)) {
    stopSnake();
    saveBest('snake', snakeScore, 'snakeBest');
    $('snakeOverlay').hidden = false;
    $('snakeOverlay').querySelector('strong').textContent = 'FIM DE JOGO';
    $('snakeOverlay').querySelector('span').textContent = 'Você fez ' + snakeScore + ' ponto(s).';
    $('snakeStart').textContent = 'Jogar novamente';
    return;
  }

  snake.unshift(head);
  if (ate) {
    snakeScore += 10;
    $('snakeScore').textContent = String(snakeScore);
    saveBest('snake', snakeScore, 'snakeBest');
    food = randomFood();
    if (!food) {
      stopSnake();
      $('snakeOverlay').hidden = false;
      $('snakeOverlay').querySelector('strong').textContent = 'TABULEIRO COMPLETO!';
      $('snakeOverlay').querySelector('span').textContent = 'Você ocupou todas as casas.';
      $('snakeStart').textContent = 'Jogar novamente';
      drawSnake();
      return;
    }
  } else {
    snake.pop();
  }
  drawSnake();
}

function drawSnake() {
  const canvas = $('snakeCanvas');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#091321';
  ctx.fillRect(0, 0, 400, 400);
  ctx.strokeStyle = 'rgba(73,229,162,.07)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= GRID; i++) {
    ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, 400); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(400, i * CELL); ctx.stroke();
  }
  if (food) {
    ctx.fillStyle = '#f4c963'; ctx.shadowColor = '#f4c963'; ctx.shadowBlur = 13;
    ctx.beginPath(); ctx.arc(food.x * CELL + 10, food.y * CELL + 10, 6, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
  }
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? '#e7fff5' : '#49e5a2';
    ctx.shadowColor = '#49e5a2'; ctx.shadowBlur = index === 0 ? 12 : 4;
    ctx.beginPath(); ctx.roundRect(part.x * CELL + 2, part.y * CELL + 2, 16, 16, 5); ctx.fill();
  });
  ctx.shadowBlur = 0;
}

function newPuzzle() {
  board = Array(16).fill(0);
  puzzleScore = 0;
  $('puzzleScore').textContent = '0';
  $('puzzleBest').textContent = String(readBest('2048'));
  $('puzzleMessage').textContent = 'Combine os números iguais para alcançar 2048.';
  addTile(); addTile(); renderPuzzle();
}

function addTile() {
  const empty = [];
  board.forEach((value, index) => { if (!value) empty.push(index); });
  if (!empty.length) return;
  const index = empty[Math.floor(Math.random() * empty.length)];
  board[index] = Math.random() < 0.9 ? 2 : 4;
}

function renderPuzzle() {
  const grid = $('puzzleBoard');
  grid.replaceChildren();
  board.forEach((value, index) => {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.dataset.value = String(value);
    tile.setAttribute('role', 'gridcell');
    tile.setAttribute('aria-label', value ? 'Casa ' + (index + 1) + ': ' + value : 'Casa ' + (index + 1) + ': vazia');
    tile.textContent = value ? String(value) : '';
    grid.append(tile);
  });
}

function indexes(dir, line) {
  return Array.from({ length: 4 }, (_, step) => dir === 'left' ? line * 4 + step : dir === 'right' ? line * 4 + 3 - step : dir === 'up' ? step * 4 + line : (3 - step) * 4 + line);
}

function movePuzzle(dir) {
  let changed = false;
  let earned = 0;
  for (let line = 0; line < 4; line++) {
    const cells = indexes(dir, line);
    const values = cells.map((index) => board[index]).filter(Boolean);
    const merged = [];
    for (let i = 0; i < values.length; i++) {
      if (values[i] === values[i + 1]) {
        const sum = values[i] * 2;
        merged.push(sum); earned += sum; i++;
      } else {
        merged.push(values[i]);
      }
    }
    while (merged.length < 4) merged.push(0);
    cells.forEach((index, step) => {
      if (board[index] !== merged[step]) changed = true;
      board[index] = merged[step];
    });
  }
  if (!changed) return;
  puzzleScore += earned;
  addTile();
  $('puzzleScore').textContent = String(puzzleScore);
  saveBest('2048', puzzleScore, 'puzzleBest');
  renderPuzzle();
  if (board.includes(2048)) $('puzzleMessage').textContent = 'Você chegou a 2048! Continue para bater seu recorde.';
  else if (!canMove()) $('puzzleMessage').textContent = 'Sem movimentos disponíveis. Comece um novo jogo.';
}

function canMove() {
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const i = row * 4 + col;
      if (board[i] === 0) return true;
      if (col < 3 && board[i] === board[i + 1]) return true;
      if (row < 3 && board[i] === board[i + 4]) return true;
    }
  }
  return false;
}

function newPong() {
  return { playerY: 171, cpuY: 171, ballX: 360, ballY: 215, vx: 4.2 * (Math.random() < 0.5 ? -1 : 1), vy: (Math.random() - 0.5) * 5, player: 0, cpu: 0, keys: { up: false, down: false } };
}

function startPong() {
  pong = newPong();
  $('pongPlayerScore').textContent = '0';
  $('pongCpuScore').textContent = '0';
  $('pongBest').textContent = String(readBest('pong'));
  pongLast = 0;
  pongFrame = requestAnimationFrame(drawPong);
}

function stopPong() {
  if (pongFrame) cancelAnimationFrame(pongFrame);
  pongFrame = 0;
  pong = null;
}

function resetBall(dir) {
  pong.ballX = 360; pong.ballY = 215; pong.vx = 4.2 * dir; pong.vy = (Math.random() - 0.5) * 5;
}

function drawPong(time) {
  if (!pong || active !== 'pong') return;
  const ctx = $('pongCanvas').getContext('2d');
  const dt = pongLast ? Math.min((time - pongLast) / 16.67, 2) : 1;
  pongLast = time;
  const paddle = 88;
  if (pong.keys.up) pong.playerY -= 6 * dt;
  if (pong.keys.down) pong.playerY += 6 * dt;
  pong.playerY = Math.max(8, Math.min(334, pong.playerY));
  const cpuCenter = pong.cpuY + paddle / 2;
  if (cpuCenter < pong.ballY - 12) pong.cpuY += 4 * dt;
  else if (cpuCenter > pong.ballY + 12) pong.cpuY -= 4 * dt;
  pong.cpuY = Math.max(8, Math.min(334, pong.cpuY));
  pong.ballX += pong.vx * dt; pong.ballY += pong.vy * dt;
  if (pong.ballY < 9 || pong.ballY > 421) pong.vy *= -1;
  if (pong.vx < 0 && pong.ballX < 48 && pong.ballX > 26 && pong.ballY > pong.playerY - 9 && pong.ballY < pong.playerY + paddle + 9) {
    pong.vx = Math.abs(pong.vx) * 1.04;
    pong.vy += ((pong.ballY - (pong.playerY + paddle / 2)) / (paddle / 2)) * 2;
  }
  if (pong.vx > 0 && pong.ballX > 672 && pong.ballX < 694 && pong.ballY > pong.cpuY - 9 && pong.ballY < pong.cpuY + paddle + 9) {
    pong.vx = -Math.abs(pong.vx) * 1.03;
    pong.vy += ((pong.ballY - (pong.cpuY + paddle / 2)) / (paddle / 2)) * 2;
  }
  if (pong.ballX < 0) {
    pong.cpu++; $('pongCpuScore').textContent = String(pong.cpu); resetBall(1);
  } else if (pong.ballX > 720) {
    pong.player++; $('pongPlayerScore').textContent = String(pong.player);
    saveBest('pong', pong.player, 'pongBest'); resetBall(-1);
  }
  ctx.fillStyle = '#091321'; ctx.fillRect(0, 0, 720, 430);
  ctx.strokeStyle = '#294c48'; ctx.setLineDash([9, 12]); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(360, 0); ctx.lineTo(360, 430); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#49e5a2'; ctx.shadowColor = '#49e5a2'; ctx.shadowBlur = 13;
  ctx.beginPath(); ctx.roundRect(28, pong.playerY, 12, paddle, 6); ctx.fill();
  ctx.fillStyle = '#ff70ad'; ctx.shadowColor = '#ff70ad';
  ctx.beginPath(); ctx.roundRect(680, pong.cpuY, 12, paddle, 6); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(pong.ballX, pong.ballY, 8, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
  if (pong.player >= 7 || pong.cpu >= 7) {
    ctx.fillStyle = '#07101bd9'; ctx.fillRect(0, 0, 720, 430); ctx.textAlign = 'center';
    ctx.fillStyle = pong.player > pong.cpu ? '#49e5a2' : '#ff70ad'; ctx.font = '900 31px system-ui';
    ctx.fillText(pong.player > pong.cpu ? 'VOCÊ VENCEU!' : 'O COMPUTADOR VENCEU', 360, 195);
    pongFrame = 0;
    return;
  }
  pongFrame = requestAnimationFrame(drawPong);
}

function makeBricks() {
  const bricks = [];
  const colors = ['#49e5a2', '#68d5d9', '#9ab7ff', '#d79aff', '#ff70ad'];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      bricks.push({ x: 20 + col * 56, y: 46 + row * 25, width: 48, height: 16, color: colors[row], alive: true });
    }
  }
  return bricks;
}

function newBreakout() {
  return {
    score: 0, lives: 3, paddleX: 255, paddleWidth: 90, paddleHeight: 12, paddleY: 330,
    ballX: 300, ballY: 300, ballVX: 3.5, ballVY: -4, ballRadius: 7,
    keys: { left: false, right: false }, bricks: makeBricks(), running: false, finished: false
  };
}

function resetBreakout(start) {
  stopBreakout();
  breakout = newBreakout();
  $('breakoutScore').textContent = '0';
  $('breakoutLives').textContent = '3';
  $('breakoutBest').textContent = String(readBest('breakout'));
  $('breakoutOverlay').hidden = start;
  $('breakoutOverlay').querySelector('strong').textContent = 'PRONTO PARA JOGAR?';
  $('breakoutOverlay').querySelector('span').textContent = 'Quebre todos os blocos sem deixar a bola cair.';
  $('breakoutStart').textContent = 'Começar partida';
  drawBreakout(0);
  if (start) startBreakout();
}

function startBreakout() {
  if (!breakout) breakout = newBreakout();
  if (breakout.finished) { resetBreakout(true); return; }
  if (breakout.running) return;
  breakout.running = true;
  $('breakoutOverlay').hidden = true;
  breakoutLast = 0;
  breakoutFrame = requestAnimationFrame(drawBreakout);
}

function stopBreakout() {
  if (breakoutFrame) cancelAnimationFrame(breakoutFrame);
  breakoutFrame = 0;
  if (breakout) breakout.running = false;
}

function finishBreakout(won) {
  if (!breakout) return;
  breakout.running = false;
  breakout.finished = true;
  breakoutFrame = 0;
  if (won) {
    $('breakoutOverlay').querySelector('strong').textContent = 'VOCÊ VENCEU!';
    $('breakoutOverlay').querySelector('span').textContent = 'Todos os blocos quebrados. Pontuação: ' + breakout.score + '.';
    $('breakoutStart').textContent = 'Jogar novamente';
  } else {
    $('breakoutOverlay').querySelector('strong').textContent = 'FIM DE JOGO';
    $('breakoutOverlay').querySelector('span').textContent = 'Pontuação: ' + breakout.score + '. Tente outra vez.';
    $('breakoutStart').textContent = 'Jogar novamente';
  }
  $('breakoutOverlay').hidden = false;
}

function drawBreakout(time) {
  if (!breakout || active !== 'breakout') return;
  const canvas = $('breakoutCanvas');
  const ctx = canvas.getContext('2d');
  const dt = breakoutLast ? Math.min((time - breakoutLast) / 16.67, 2) : 1;
  breakoutLast = time;

  if (breakout.running) {
    const width = canvas.width;
    if (breakout.keys.left) breakout.paddleX -= 7 * dt;
    if (breakout.keys.right) breakout.paddleX += 7 * dt;
    breakout.paddleX = Math.max(8, Math.min(width - breakout.paddleWidth - 8, breakout.paddleX));

    const oldX = breakout.ballX;
    const oldY = breakout.ballY;
    breakout.ballX += breakout.ballVX * dt;
    breakout.ballY += breakout.ballVY * dt;
    if (breakout.ballX < breakout.ballRadius || breakout.ballX > width - breakout.ballRadius) breakout.ballVX *= -1;
    if (breakout.ballY < breakout.ballRadius) breakout.ballVY = Math.abs(breakout.ballVY);

    const paddleTop = breakout.paddleY;
    if (breakout.ballVY > 0 && breakout.ballY + breakout.ballRadius >= paddleTop && breakout.ballY - breakout.ballRadius <= paddleTop + breakout.paddleHeight && breakout.ballX >= breakout.paddleX - breakout.ballRadius && breakout.ballX <= breakout.paddleX + breakout.paddleWidth + breakout.ballRadius) {
      const hit = (breakout.ballX - (breakout.paddleX + breakout.paddleWidth / 2)) / (breakout.paddleWidth / 2);
      breakout.ballY = paddleTop - breakout.ballRadius;
      breakout.ballVY = -Math.abs(breakout.ballVY);
      breakout.ballVX += hit * 1.25;
    }

    for (const brick of breakout.bricks) {
      if (!brick.alive) continue;
      if (breakout.ballX + breakout.ballRadius > brick.x && breakout.ballX - breakout.ballRadius < brick.x + brick.width && breakout.ballY + breakout.ballRadius > brick.y && breakout.ballY - breakout.ballRadius < brick.y + brick.height) {
        brick.alive = false;
        breakout.score += 10;
        $('breakoutScore').textContent = String(breakout.score);
        saveBest('breakout', breakout.score, 'breakoutBest');
        if (oldY + breakout.ballRadius <= brick.y || oldY - breakout.ballRadius >= brick.y + brick.height) breakout.ballVY *= -1;
        else breakout.ballVX *= -1;
        break;
      }
    }

    if (breakout.ballY > canvas.height + breakout.ballRadius) {
      breakout.lives--;
      $('breakoutLives').textContent = String(breakout.lives);
      if (breakout.lives <= 0) finishBreakout(false);
      else {
        breakout.ballX = breakout.paddleX + breakout.paddleWidth / 2;
        breakout.ballY = breakout.paddleY - 18;
        breakout.ballVX = (Math.random() < 0.5 ? -1 : 1) * 3.5;
        breakout.ballVY = -4;
      }
    }
    if (breakout.bricks.every((brick) => !brick.alive)) finishBreakout(true);
  }

  ctx.fillStyle = '#091321'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(73,229,162,.1)'; ctx.lineWidth = 1;
  for (let x = 20; x < canvas.width; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
  for (const brick of breakout.bricks) {
    if (!brick.alive) continue;
    ctx.fillStyle = brick.color; ctx.shadowColor = brick.color; ctx.shadowBlur = 7;
    ctx.beginPath(); ctx.roundRect(brick.x, brick.y, brick.width, brick.height, 4); ctx.fill();
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#49e5a2'; ctx.shadowColor = '#49e5a2'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.roundRect(breakout.paddleX, breakout.paddleY, breakout.paddleWidth, breakout.paddleHeight, 6); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.arc(breakout.ballX, breakout.ballY, breakout.ballRadius, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;

  if (breakout.running) breakoutFrame = requestAnimationFrame(drawBreakout);
}

function newMemory() {
  if (memoryTimeout !== null) clearTimeout(memoryTimeout);
  memoryTimeout = null;
  memoryMoves = 0;
  memoryOpen = [];
  memoryMatched = new Set();
  memoryLocked = false;
  memoryCards = [...MEMORY_SYMBOLS, ...MEMORY_SYMBOLS].map((symbol, index) => ({ symbol, id: index }));
  for (let i = memoryCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [memoryCards[i], memoryCards[j]] = [memoryCards[j], memoryCards[i]];
  }
  $('memoryMoves').textContent = '0';
  $('memoryBest').textContent = readBest('memory') ? String(readBest('memory')) : '—';
  $('memoryPairs').textContent = '0/8';
  $('memoryMessage').textContent = 'Encontre os oito pares iguais.';
  const grid = $('memoryBoard');
  grid.replaceChildren();
  memoryCards.forEach((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'memory-card';
    button.dataset.index = String(index);
    button.setAttribute('role', 'gridcell');
    button.setAttribute('aria-label', 'Carta ' + (index + 1) + ', virada para baixo');
    button.setAttribute('aria-pressed', 'false');
    button.textContent = '?';
    button.addEventListener('click', () => flipMemory(index, button));
    grid.append(button);
  });
}

function flipMemory(index, button) {
  if (memoryLocked || memoryMatched.has(index) || memoryOpen.includes(index)) return;
  memoryOpen.push(index);
  button.classList.add('revealed');
  button.textContent = memoryCards[index].symbol;
  button.setAttribute('aria-label', 'Carta ' + (index + 1) + ': ' + memoryCards[index].symbol);
  button.setAttribute('aria-pressed', 'true');
  if (memoryOpen.length < 2) return;

  memoryMoves++;
  $('memoryMoves').textContent = String(memoryMoves);
  const [first, second] = memoryOpen;
  const firstButton = $('memoryBoard').querySelector('[data-index="' + first + '"]');
  const secondButton = $('memoryBoard').querySelector('[data-index="' + second + '"]');
  if (memoryCards[first].symbol === memoryCards[second].symbol) {
    memoryMatched.add(first); memoryMatched.add(second);
    [firstButton, secondButton].forEach((item) => { item.classList.add('matched'); item.disabled = true; });
    memoryOpen = [];
    const pairs = memoryMatched.size / 2;
    $('memoryPairs').textContent = pairs + '/8';
    if (pairs === MEMORY_SYMBOLS.length) {
      saveLowestBest('memory', memoryMoves, 'memoryBest');
      $('memoryMessage').textContent = 'Tudo combinado em ' + memoryMoves + ' tentativas!';
    } else {
      $('memoryMessage').textContent = 'Par encontrado! Continue procurando.';
    }
    return;
  }

  memoryLocked = true;
  $('memoryMessage').textContent = 'Ainda não formam um par.';
  memoryTimeout = setTimeout(() => {
    [firstButton, secondButton].forEach((item) => {
      item.classList.remove('revealed');
      item.textContent = '?';
      item.setAttribute('aria-label', 'Carta ' + (Number(item.dataset.index) + 1) + ', virada para baixo');
      item.setAttribute('aria-pressed', 'false');
    });
    memoryOpen = [];
    memoryLocked = false;
    memoryTimeout = null;
    $('memoryMessage').textContent = 'Encontre os oito pares iguais.';
  }, 700);
}

function keyDown(event) {
  const key = event.key.toLowerCase();
  const map = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' };
  if ((active === 'snake' || active === '2048') && map[key]) {
    event.preventDefault();
    if (active === 'snake') setSnakeDirection(map[key]);
    else movePuzzle(map[key]);
  }
  if (active === 'pong' && (key === 'arrowup' || key === 'w')) { event.preventDefault(); if (pong) pong.keys.up = true; }
  if (active === 'pong' && (key === 'arrowdown' || key === 's')) { event.preventDefault(); if (pong) pong.keys.down = true; }
  if (active === 'breakout' && (key === 'arrowleft' || key === 'a' || key === 'arrowright' || key === 'd')) {
    event.preventDefault();
    if (breakout) breakout.keys[key === 'arrowleft' || key === 'a' ? 'left' : 'right'] = true;
  }
}

function keyUp(event) {
  const key = event.key.toLowerCase();
  if (pong) {
    if (key === 'arrowup' || key === 'w') pong.keys.up = false;
    if (key === 'arrowdown' || key === 's') pong.keys.down = false;
  }
  if (breakout) {
    if (key === 'arrowleft' || key === 'a') breakout.keys.left = false;
    if (key === 'arrowright' || key === 'd') breakout.keys.right = false;
  }
}

function init() {
  $('snakeStart').addEventListener('click', () => resetSnake(true));
  $('puzzleRestart').addEventListener('click', newPuzzle);
  $('pongRestart').addEventListener('click', () => { stopPong(); startPong(); });
  $('breakoutStart').addEventListener('click', startBreakout);
  $('breakoutRestart').addEventListener('click', () => resetBreakout(false));
  $('memoryRestart').addEventListener('click', newMemory);

  document.querySelectorAll('[data-snake-dir]').forEach((button) => button.addEventListener('click', () => setSnakeDirection(button.dataset.snakeDir)));
  document.querySelectorAll('[data-puzzle-dir]').forEach((button) => button.addEventListener('click', () => movePuzzle(button.dataset.puzzleDir)));
  document.querySelectorAll('[data-pong-control]').forEach((button) => {
    const dir = button.dataset.pongControl;
    button.addEventListener('pointerdown', (event) => { event.preventDefault(); if (pong) pong.keys[dir] = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((name) => button.addEventListener(name, () => { if (pong) pong.keys[dir] = false; }));
  });
  document.querySelectorAll('[data-breakout-control]').forEach((button) => {
    const dir = button.dataset.breakoutControl;
    button.addEventListener('pointerdown', (event) => { event.preventDefault(); if (breakout) breakout.keys[dir] = true; });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((name) => button.addEventListener(name, () => { if (breakout) breakout.keys[dir] = false; }));
  });
  $('breakoutCanvas').addEventListener('pointermove', (event) => {
    if (!breakout || active !== 'breakout') return;
    const rect = event.currentTarget.getBoundingClientRect();
    breakout.paddleX = Math.max(8, Math.min(600 - breakout.paddleWidth - 8, (event.clientX - rect.left) * 600 / rect.width - breakout.paddleWidth / 2));
  });
  document.querySelectorAll('[data-game-select]').forEach((button) => button.addEventListener('click', () => selectGame(button.dataset.gameSelect)));
  window.addEventListener('keydown', keyDown);
  window.addEventListener('keyup', keyUp);
  window.addEventListener('blur', () => {
    if (pong) pong.keys = { up: false, down: false };
    if (breakout) breakout.keys = { left: false, right: false };
  });

  const requested = new URLSearchParams(location.search).get('game');
  selectGame(META[requested] ? requested : 'snake');
}

document.addEventListener('DOMContentLoaded', init);

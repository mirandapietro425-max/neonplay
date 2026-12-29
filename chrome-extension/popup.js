'use strict';

const SITE = 'https://www.zapgame.com.br';
const CACHE_KEY = 'zapgame.arcade.catalog.v1';
const LABELS = { acao: 'Ação', arcade: 'Arcade', aventura: 'Aventura', casual: 'Casual', corrida: 'Corrida', esporte: 'Esporte', estrategia: 'Estratégia', plataforma: 'Plataforma', puzzle: 'Puzzle', quiz: 'Quiz', outros: 'Outros' };
const SOURCES = { gamepix: 'GamePix', gamemonetize: 'GameMonetize', gamezop: 'Gamezop', 'internet-archive': 'Acervo', 'browser-games': 'Zap Game' };
const state = { games: [], filtered: [], visible: 8, category: 'todos', query: '' };
const $ = (id) => document.getElementById(id);

function showTab(tab) {
  const online = tab === 'online';
  $('onlinePanel').hidden = !online;
  $('offlinePanel').hidden = online;
  document.querySelectorAll('[data-tab]').forEach((button) => {
    const active = button.dataset.tab === tab;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
}

function connection() {
  const online = navigator.onLine;
  $('connectionStatus').classList.toggle('offline', !online);
  $('connectionLabel').textContent = online ? 'Rede ativa' : 'Sem rede';
}

function setCatalogStatus(mode, label, savedAt = null) {
  const status = $('catalogStatus');
  status.className = 'live-label is-' + mode;
  status.replaceChildren(document.createElement('i'), document.createTextNode(' ' + label));
  status.title = savedAt ? 'Cache salvo em ' + new Date(savedAt).toLocaleString('pt-BR') : label;
}

function openTab(url) {
  chrome.tabs.create({ url });
}

function normalize(item) {
  if (!item || typeof item !== 'object') return null;
  const title = typeof item.title === 'string' ? item.title.trim().slice(0, 120) : '';
  const slug = typeof item.slug === 'string' ? item.slug : '';
  if (!title || !/^[a-z0-9][a-z0-9-]*$/i.test(slug)) return null;
  const category = Object.hasOwn(LABELS, item.category) ? item.category : 'outros';
  return { title, slug, category, source: String(item.source || 'zapgame').slice(0, 60) };
}

function cache(games) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), games: games.slice(0, 60) }));
  } catch {}
}

function readCache() {
  try {
    const value = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (!Array.isArray(value?.games)) return { games: [], savedAt: null };
    return {
      games: value.games.map(normalize).filter(Boolean).slice(0, 60),
      savedAt: Number.isFinite(Number(value.savedAt)) ? Number(value.savedAt) : null
    };
  } catch {
    return { games: [], savedAt: null };
  }
}

function categories() {
  const select = $('categoryFilter');
  const chosen = state.category;
  const values = [...new Set(state.games.map((game) => game.category))]
    .sort((a, b) => (LABELS[a] || a).localeCompare(LABELS[b] || b, 'pt-BR'));
  select.replaceChildren(new Option('Todas as categorias', 'todos'));
  values.forEach((value) => select.add(new Option(LABELS[value] || value, value)));
  select.value = values.includes(chosen) ? chosen : 'todos';
  state.category = select.value;
}

function render() {
  const list = $('onlineGames');
  list.replaceChildren();
  const visible = state.filtered.slice(0, state.visible);
  $('catalogCount').textContent = state.filtered.length.toLocaleString('pt-BR') + ' jogos';
  $('onlineEmpty').hidden = state.filtered.length > 0;
  $('loadMore').hidden = state.filtered.length <= state.visible;
  if (!state.filtered.length) {
    $('emptyTitle').textContent = navigator.onLine ? 'Não encontramos esse jogo.' : 'Você está sem conexão.';
    $('emptyMessage').textContent = navigator.onLine ? 'Tente outro termo ou escolha outra categoria.' : 'Abra a aba Offline para continuar jogando.';
    return;
  }

  visible.forEach((game) => {
    const card = document.createElement('article');
    card.className = 'game-card';
    const thumb = document.createElement('div');
    thumb.className = 'game-thumb';
    thumb.dataset.category = game.category;
    thumb.textContent = game.title.slice(0, 1).toLocaleUpperCase('pt-BR');
    thumb.setAttribute('aria-hidden', 'true');
    const info = document.createElement('div');
    info.className = 'game-info';
    const title = document.createElement('strong');
    title.textContent = game.title;
    const detail = document.createElement('small');
    detail.textContent = (LABELS[game.category] || 'Jogo') + ' · ' + (SOURCES[game.source] || 'Zap Game');
    info.append(title, detail);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'game-open';
    button.textContent = 'Ver jogo ↗';
    button.setAttribute('aria-label', 'Abrir a ficha de ' + game.title + ' no Zap Game');
    button.addEventListener('click', () => openTab(SITE + '/jogos/' + encodeURIComponent(game.slug)));
    card.append(thumb, info, button);
    list.append(card);
  });
}

function filter() {
  const query = state.query.toLocaleLowerCase('pt-BR');
  state.filtered = state.games.filter((game) =>
    (state.category === 'todos' || game.category === state.category) &&
    (!query || game.title.toLocaleLowerCase('pt-BR').includes(query))
  );
  state.visible = 8;
  render();
}

async function loadCatalog() {
  connection();
  const cached = readCache();
  if (!navigator.onLine) {
    state.games = cached.games;
    categories();
    filter();
    setCatalogStatus(cached.games.length ? 'cached' : 'error', cached.games.length ? 'CACHE LOCAL' : 'SEM CATÁLOGO', cached.savedAt);
    $('catalogCount').textContent = cached.games.length ? cached.games.length.toLocaleString('pt-BR') + ' em cache' : 'Sem conexão';
    showTab('offline');
    return;
  }

  if (cached.games.length) {
    state.games = cached.games;
    categories();
    filter();
  }
  setCatalogStatus('loading', 'ATUALIZANDO');

  try {
    const response = await fetch(SITE + '/api/games?source=todos', {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const payload = await response.json();
    const games = Array.isArray(payload.games) ? payload.games.map(normalize).filter(Boolean) : [];
    if (!games.length) throw new Error('Catálogo vazio ou inválido');
    state.games = games;
    cache(games);
    categories();
    filter();
    setCatalogStatus('live', 'CATÁLOGO ATUAL');
  } catch (error) {
    if (state.games.length) {
      setCatalogStatus('cached', 'CACHE LOCAL', cached.savedAt);
      $('catalogCount').textContent = state.filtered.length.toLocaleString('pt-BR') + ' jogos · cache';
    } else {
      setCatalogStatus('error', 'INDISPONÍVEL');
      $('catalogCount').textContent = 'Indisponível';
      $('onlineGames').replaceChildren();
      $('onlineEmpty').hidden = false;
      $('emptyTitle').textContent = 'Não foi possível carregar o catálogo.';
      $('emptyMessage').textContent = 'Confira a conexão ou abra o Zap Game pelo navegador.';
    }
    console.warn('Falha ao consultar o catálogo Zap Game:', error);
  }
}

function init() {
  document.querySelectorAll('[data-tab]').forEach((button) => button.addEventListener('click', () => showTab(button.dataset.tab)));
  document.querySelectorAll('[data-open-game]').forEach((button) => {
    button.addEventListener('click', () => openTab(chrome.runtime.getURL('offline.html?game=' + encodeURIComponent(button.dataset.openGame))));
  });
  $('searchInput').addEventListener('input', (event) => { state.query = event.target.value.trim(); filter(); });
  $('categoryFilter').addEventListener('change', (event) => { state.category = event.target.value; filter(); });
  $('loadMore').addEventListener('click', () => { state.visible += 8; render(); });
  $('openSite').addEventListener('click', () => openTab(SITE + '/'));
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement !== $('searchInput') && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault(); $('searchInput').focus();
    }
  });
  window.addEventListener('online', () => { connection(); loadCatalog(); });
  window.addEventListener('offline', () => { connection(); loadCatalog(); });
  loadCatalog();
}

document.addEventListener('DOMContentLoaded', init);

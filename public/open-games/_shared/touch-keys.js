/*
 * Zap Game touch controls (MIT, (c) 2026 Equipe zapgame.com.br).
 * Adds an on-screen D-pad (and optional start button) for keyboard-only games.
 * Buttons dispatch real keydown/keyup events with keyCode/which, so the
 * original game code keeps working unchanged.
 *
 * Usage: <script src="/open-games/_shared/touch-keys.js" data-start="1" defer></script>
 * Options: data-keys="left,right" limits the pad to some directions;
 *          data-codes="up:81,down:65" maps a direction to another keyCode (letters use A-Z).
 */
(function () {
  if (window.__zgTouchKeys) return
  window.__zgTouchKeys = true

  var touchCapable = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0)
  if (!touchCapable) return

  var current = document.currentScript
  var withStart = current && current.getAttribute('data-start') === '1'
  var wanted = ((current && current.getAttribute('data-keys')) || 'left,up,right,down').split(',').map(function (k) { return k.trim() }).filter(Boolean)
  var overrides = {}
  ;(((current && current.getAttribute('data-codes')) || '').split(',')).forEach(function (pair) {
    var parts = pair.split(':')
    if (parts.length === 2) overrides[parts[0].trim()] = parseInt(parts[1], 10)
  })
  function keyNameFor(code) {
    if (code >= 65 && code <= 90) return String.fromCharCode(code + 32)
    return null
  }

  var CODES = {
    left: { code: 37, key: 'ArrowLeft', label: '\u2190', area: 'left' },
    up: { code: 38, key: 'ArrowUp', label: '\u2191', area: 'up' },
    right: { code: 39, key: 'ArrowRight', label: '\u2192', area: 'right' },
    down: { code: 40, key: 'ArrowDown', label: '\u2193', area: 'down' },
    start: { code: 32, key: ' ', label: 'Iniciar', area: 'start' }
  }

  var style = document.createElement('style')
  style.textContent = [
    '#zg-touch{position:fixed;left:0;right:0;bottom:0;height:0;z-index:2147483647;pointer-events:none;font-family:system-ui,sans-serif}',
    '#zg-touch .pad{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,56px);grid-template-rows:repeat(2,56px);gap:6px;pointer-events:none}',
    '#zg-touch button{pointer-events:auto;border:0;border-radius:14px;background:rgba(12,17,38,.55);color:#fff;font-size:22px;font-weight:700;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none;box-shadow:0 2px 10px rgba(0,0,0,.35)}',
    '#zg-touch button:active,#zg-touch button.pressed{background:rgba(0,229,255,.75);color:#04061a}',
    '#zg-touch .left{grid-area:2/1}#zg-touch .up{grid-area:1/2}#zg-touch .right{grid-area:2/3}#zg-touch .down{grid-area:2/2}',
    '#zg-touch .start{position:fixed;right:12px;bottom:calc(24px + env(safe-area-inset-bottom));width:96px;height:64px;border-radius:32px;font-size:16px}',
    '#zg-touch.vertical .pad{left:auto;right:12px;grid-template-columns:56px;grid-template-rows:repeat(2,56px)}',
    '#zg-touch.vertical .up{grid-area:1/1}#zg-touch.vertical .down{grid-area:2/1}',
    '@media (min-width:900px){#zg-touch{display:none}}'
  ].join('')
  document.head.appendChild(style)

  function fire(type, spec) {
    var event
    try {
      event = new KeyboardEvent(type, { bubbles: true, cancelable: true, key: spec.key, code: spec.codeName || (spec.key === ' ' ? 'Space' : spec.key) })
      Object.defineProperty(event, 'keyCode', { get: function () { return spec.code } })
      Object.defineProperty(event, 'which', { get: function () { return spec.code } })
    } catch (error) {
      event = document.createEvent('Event')
      event.initEvent(type, true, true)
      event.keyCode = spec.code
      event.which = spec.code
    }
    document.dispatchEvent(event)
  }

  function bind(button, spec) {
    function down(event) {
      event.preventDefault()
      button.classList.add('pressed')
      fire('keydown', spec)
      if (spec.area === 'start') window.setTimeout(function () { up() }, 120)
    }
    function up(event) {
      if (event) event.preventDefault()
      button.classList.remove('pressed')
      fire('keyup', spec)
    }
    button.addEventListener('pointerdown', down)
    button.addEventListener('pointerup', up)
    button.addEventListener('pointercancel', up)
    button.addEventListener('pointerleave', function (event) { if (button.classList.contains('pressed')) up(event) })
    button.addEventListener('contextmenu', function (event) { event.preventDefault() })
  }

  function build() {
    var root = document.createElement('div')
    root.id = 'zg-touch'
    root.setAttribute('aria-hidden', 'true')
    var pad = document.createElement('div')
    pad.className = 'pad'
    if (wanted.length === 2 && wanted.indexOf('left') < 0 && wanted.indexOf('right') < 0) root.className = 'vertical'
    wanted.forEach(function (name) {
      var spec = Object.assign({}, CODES[name])
      if (overrides[name]) {
        spec.code = overrides[name]
        spec.key = keyNameFor(spec.code) || 'Unidentified'
        spec.codeName = 'Key' + spec.key.toUpperCase()
      }
      var button = document.createElement('button')
      button.type = 'button'
      button.className = name
      button.textContent = spec.label
      bind(button, spec)
      pad.appendChild(button)
    })
    root.appendChild(pad)
    if (withStart) {
      var start = document.createElement('button')
      start.type = 'button'
      start.className = 'start'
      start.textContent = CODES.start.label
      bind(start, CODES.start)
      root.appendChild(start)
    }
    document.body.appendChild(root)
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build)
  else build()
})()

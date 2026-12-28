import { cache } from 'react'
import { gameMonetizePtBrDescriptions } from '@/lib/gamemonetize-translations'

const GAMEMONETIZE_CATALOG_LIMIT = 300

export type GameMonetizeCatalogGame = {
  id: string
  providerId: string
  title: string
  category: string
  kind: 'game'
  launchUrl: string
  sourceUrl: string
  imageUrl: string
  slug: string
  summary: string
  summaryLocale: 'pt-BR' | 'en'
  source: 'gamemonetize'
  status: 'online'
  providerRank: number
}

type RawRecord = Record<string, unknown>

function text(value: unknown) {
  if (typeof value !== 'string') return ''
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

function firstText(record: RawRecord, keys: string[]) {
  for (const key of keys) {
    const value = text(record[key])
    if (value) return value
  }
  return ''
}

function validHttpUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : ''
  } catch {
    return ''
  }
}

function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('en-US')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function gameSlug(title: string, providerId: string) {
  return `gamemonetize-${slugify(title)}-${slugify(providerId)}`
}

function normalizeCategory(value: string): string | null {
  const category = value.toLocaleLowerCase('pt-BR').replace(/[_-]+/g, ' ').trim()
  if (/puzz|logic|mahjong|match|sudoku|word/.test(category)) return 'puzzle'
  if (/adventure|aventura|rpg/.test(category)) return 'aventura'
  if (/racing|race|corrida|driv/.test(category)) return 'corrida'
  if (/sport|esporte|football|soccer|basketball|tennis/.test(category)) return 'esporte'
  if (/strategy|estrategia|tower defense/.test(category)) return 'estrategia'
  if (/action|acao|shoot|fight|brawl|stickman/.test(category)) return 'acao'
  if (/platform|plataforma|obby/.test(category)) return 'plataforma'
  if (/\b(?:arcade|io|clicker)\b/.test(category)) return 'arcade'
  if (/casual|hypercasual|hyper casual/.test(category)) return 'casual'
  if (/quiz|trivia|wordle/.test(category)) return 'quiz'
  return null
}

function categoryParts(value: unknown) {
  const values = Array.isArray(value) ? value : [value]
  return values
    .filter((item): item is string => typeof item === 'string')
    .flatMap((item) => text(item).split(/[,;|]/))
    .map((item) => item.trim())
    .filter(Boolean)
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

function parseXml(xml: string): RawRecord[] {
  const records: RawRecord[] = []
  const itemPattern = /<(?:game|item|entry)\b[^>]*>([\s\S]*?)<\/(?:game|item|entry)>/gi
  const tagPattern = /<([a-z][\w:.-]*)\b[^>]*>([\s\S]*?)<\/\1>/gi
  for (const match of xml.matchAll(itemPattern)) {
    const record: RawRecord = {}
    for (const tag of match[1].matchAll(tagPattern)) record[tag[1].split(':').pop()!.toLocaleLowerCase()] = decodeXml(tag[2].replace(/<[^>]*>/g, ' ').trim())
    if (Object.keys(record).length) records.push(record)
  }
  return records
}

function recordsFromJson(payload: unknown): RawRecord[] {
  if (Array.isArray(payload)) return payload.filter((item): item is RawRecord => Boolean(item && typeof item === 'object'))
  if (!payload || typeof payload !== 'object') return []
  const object = payload as RawRecord
  for (const key of ['games', 'data', 'items', 'results']) {
    if (Array.isArray(object[key])) return recordsFromJson(object[key])
  }
  return [object]
}

function normalizeRecord(record: RawRecord, index: number): GameMonetizeCatalogGame | null {
  const providerId = firstText(record, ['id', 'gameid', 'game_id', 'slug', 'guid']) || `record-${index + 1}`
  const title = firstText(record, ['title', 'name', 'game_title'])
  const launchUrl = validHttpUrl(firstText(record, ['url', 'game_url', 'gameurl', 'play_url', 'playurl', 'link']))
  const imageUrl = validHttpUrl(firstText(record, ['image', 'image_url', 'thumbnail', 'thumbnail_url', 'thumb', 'icon', 'banner']))
  if (!title || !launchUrl || !imageUrl) return null
  const categoryValues = ['category', 'genre', 'type', 'tags']
    .flatMap((key) => categoryParts(record[key]))
  const category = categoryValues.map(normalizeCategory).find((value): value is string => Boolean(value)) ?? 'casual'
  const slug = gameSlug(title, providerId)
  return {
    id: `gamemonetize-${providerId}`,
    providerId,
    title,
    category,
    kind: 'game',
    launchUrl,
    sourceUrl: launchUrl,
    imageUrl,
    slug,
    summary: gameMonetizePtBrDescriptions[providerId] ?? text(firstText(record, ['description', 'summary', 'short_description', 'shortdescription'])).slice(0, 1000),
    summaryLocale: gameMonetizePtBrDescriptions[providerId] ? 'pt-BR' : 'en',
    source: 'gamemonetize',
    status: 'online',
    providerRank: index + 1,
  }
}

// Jogos novos anunciados nas newsletters da GameMonetize (dez/2026) e ainda
// fora do feed da conta publisher. Os dados abaixo vêm do feed público
// oficial da GameMonetize (rssfeed.php, popularity=newest) — mesmo formato
// do feed da conta: id, título, URL html5, miniatura, categoria e tags.
// As descrições PT-BR ficam em lib/gamemonetize-translations.ts.
const CURATED_GAME_IDS = new Set([
  "35560",
  "33508",
  "32984",
  "25447",
  "32798",
  "30199",
  "25873",
  "2035",
  "2037",
  "7159t7yly2mi03sz0gfm1cujzf9k05u0",
  "6073k80ya5svssdthbz603z9pdub2mdw",
  "lmoi8kgjgm19lfty7t02zvpla35mfq7p",
  "2r5t7acmt23zym33s4ud6j8efbrg37o5",
  "jclwacxti8oe3hv56ou48kyfx15ncv01",
  "45ky39ewv28v4kpplfc9zh4qrv7xajee",
  "39136",
  "39134",
  "39137",
  "39135",
  "39133",
  "38827",
  "39118",
  "38769",
  "38775",
  "38704",
  "38771",
  "38701",
  "38699",
  "38838",
  "38694",
  "38729",
  "38707",
  "38728",
  "38691",
  "38666",
  "38684",
  "38768",
  "38653",
  "38650",
  "38574",
  "38571",
  "38485",
  "38482",
  "38497",
  "38491",
])

const curatedGameMonetizeRecords: RawRecord[] = [
  { id: "35560", title: "New Year Puzzles", url: "https://html5.gamemonetize.co/tyrkeqjz7vbu5b36u4jsov6jei0qaf12/", thumb: "https://img.gamemonetize.com/tyrkeqjz7vbu5b36u4jsov6jei0qaf12/512x384.jpg", category: "Puzzles", tags: "Casual, Christmas, HTML5, Kids, Logic, Puzzle, Snow, Winter" },
  { id: "33508", title: "Dice puzzles: New year", url: "https://html5.gamemonetize.co/3ua6f0f7ybvab5uerapmwvmnk6zq3hst/", thumb: "https://img.gamemonetize.com/3ua6f0f7ybvab5uerapmwvmnk6zq3hst/512x384.jpg", category: "Puzzles", tags: "1 Player, 2048, 2D, Ball, New Year" },
  { id: "32984", title: "New Years Balls 2048 in 3D", url: "https://html5.gamemonetize.co/1ea9qy0eyb6qo8tt6v1aj5rub735vfbo/", thumb: "https://img.gamemonetize.com/1ea9qy0eyb6qo8tt6v1aj5rub735vfbo/512x384.jpg", category: "Puzzles", tags: "2048, 3D, Ball, Brain, Bubble, Logical, New Year" },
  { id: "25447", title: "Fashion New Year New Hairstyles", url: "https://html5.gamemonetize.co/y6nvagzpq5vb7iyul2v382nuzz9bz6hq/", thumb: "https://img.gamemonetize.com/y6nvagzpq5vb7iyul2v382nuzz9bz6hq/512x384.jpg", category: "Girls", tags: "Design, Dress Up, Fashion, Girl, Girls, Hair, Kids, Makeover, Simulation" },
  { id: "32798", title: "Nutcracker New Years Adventures", url: "https://html5.gamemonetize.co/dh1hgwbe6zn2m30w34n9n131yj7jcgvr/", thumb: "https://img.gamemonetize.com/dh1hgwbe6zn2m30w34n9n131yj7jcgvr/512x384.jpg", category: "Girls", tags: "Christmas, Dress Up, Fashion, Holiday, Princess" },
  { id: "30199", title: "K pop New Years Concert 2", url: "https://html5.gamemonetize.co/6jcoziqrlyqiu46fc9ifgao1avb8asta/", thumb: "https://img.gamemonetize.com/6jcoziqrlyqiu46fc9ifgao1avb8asta/512x384.jpg", category: "Girls", tags: "1 Player, Dress Up, Fashion, Girl, Holiday, Princess, Winter" },
  { id: "25873", title: "My New Years Sparkling Outfits", url: "https://html5.gamemonetize.co/wdlzkp4s2booyceupph9uidni6bkxtj9/", thumb: "https://img.gamemonetize.com/wdlzkp4s2booyceupph9uidni6bkxtj9/512x384.jpg", category: "Girls", tags: "Cute, Dress Up, Fashion, Girls" },
  { id: "2035", title: "Baby Hazel New Year Party", url: "https://html5.gamemonetize.co/wums1kgrja5ij536g84lq0cex3sutj3q/", thumb: "https://img.gamemonetize.com/wums1kgrja5ij536g84lq0cex3sutj3q/512x384.jpg", category: "Girls", tags: "Baby Hazel, Girls, Kids" },
  { id: "2037", title: "Baby Hazel New Year Bash", url: "https://html5.gamemonetize.co/756qcfcsoy8xi8tfz2fjr3q34fdw2qd9/", thumb: "https://img.gamemonetize.com/756qcfcsoy8xi8tfz2fjr3q34fdw2qd9/512x384.jpg", category: "Girls", tags: "Baby Hazel, Girls, Kids" },
  { id: "7159t7yly2mi03sz0gfm1cujzf9k05u0", title: "Sort New Year!", url: "https://html5.gamemonetize.co/7159t7yly2mi03sz0gfm1cujzf9k05u0/", thumb: "https://img.gamemonetize.com/7159t7yly2mi03sz0gfm1cujzf9k05u0/512x384.jpg", category: "Arcade", tags: "Arcade, Girls, New Year, Sorting" },
  { id: "6073k80ya5svssdthbz603z9pdub2mdw", title: "New Year Party Challenge Dress", url: "https://html5.gamemonetize.co/6073k80ya5svssdthbz603z9pdub2mdw/", thumb: "https://img.gamemonetize.com/6073k80ya5svssdthbz603z9pdub2mdw/512x384.jpg", category: "Girls", tags: "Dress Up, Fashion, Girls, New Year" },
  { id: "lmoi8kgjgm19lfty7t02zvpla35mfq7p", title: "Merge the New Year: New Year Balls!", url: "https://html5.gamemonetize.co/lmoi8kgjgm19lfty7t02zvpla35mfq7p/", thumb: "https://img.gamemonetize.com/lmoi8kgjgm19lfty7t02zvpla35mfq7p/512x384.jpg", category: "Arcade", tags: "Arcade, Balls, Hypercasual, Merge, New Year" },
  { id: "2r5t7acmt23zym33s4ud6j8efbrg37o5", title: "New Year Puddings Match", url: "https://html5.gamemonetize.co/2r5t7acmt23zym33s4ud6j8efbrg37o5/", thumb: "https://img.gamemonetize.com/2r5t7acmt23zym33s4ud6j8efbrg37o5/512x384.jpg", category: "Puzzle", tags: "Girls, Match-3, Matching, New Year, Puzzle" },
  { id: "jclwacxti8oe3hv56ou48kyfx15ncv01", title: "New Year Santa Claus outside the window", url: "https://html5.gamemonetize.co/jclwacxti8oe3hv56ou48kyfx15ncv01/", thumb: "https://img.gamemonetize.com/jclwacxti8oe3hv56ou48kyfx15ncv01/512x384.jpg", category: "Action", tags: "Action, Arcade, Casual, Hypercasual, New Year" },
  { id: "45ky39ewv28v4kpplfc9zh4qrv7xajee", title: "New Year Celebration Episode2", url: "https://html5.gamemonetize.co/45ky39ewv28v4kpplfc9zh4qrv7xajee/", thumb: "https://img.gamemonetize.com/45ky39ewv28v4kpplfc9zh4qrv7xajee/512x384.jpg", category: "Puzzle", tags: "Clicker, New Year, Point and Click, Puzzle" },
  { id: "39136", title: "Steal an Egg: Pet Run", url: "https://html5.gamemonetize.co/yh3l3edknzrfm1dib2f8e56q8g08xhwb/", thumb: "https://img.gamemonetize.com/yh3l3edknzrfm1dib2f8e56q8g08xhwb/512x384.jpg", category: "Arcade", tags: "egg, eggs, run, running, Simulator" },
  { id: "39134", title: "Formula Velocity: Grand Rush 3D", url: "https://html5.gamemonetize.co/7gle5v2ptjyfabrfgsissm6dvdklaocu/", thumb: "https://img.gamemonetize.com/7gle5v2ptjyfabrfgsissm6dvdklaocu/512x384.jpg", category: "Racing", tags: "3D, 3D Games, Car, Race, Racing, Simulator, Traffic, unity" },
  { id: "39137", title: "Steal a Dino Egg: Survival", url: "https://html5.gamemonetize.co/4r47sl6aykxjpno4lj0j8acz8d3waa7v/", thumb: "https://img.gamemonetize.com/4r47sl6aykxjpno4lj0j8acz8d3waa7v/512x384.jpg", category: "Adventure", tags: "dino, Dinosaur, egg, run, Simulator" },
  { id: "39135", title: "SiteForge: Heavy Construction", url: "https://html5.gamemonetize.co/111upfeof72yuj1l46afmesrh58wiv2c/", thumb: "https://img.gamemonetize.com/111upfeof72yuj1l46afmesrh58wiv2c/512x384.jpg", category: "3D", tags: "3D Games, construction, unity games, WebGL" },
  { id: "39133", title: "Pixel Spies", url: "https://html5.gamemonetize.co/htwi581wi7iu5gnpzf2mh9cromdutr7k/", thumb: "https://img.gamemonetize.com/htwi581wi7iu5gnpzf2mh9cromdutr7k/512x384.jpg", category: "Shooting", tags: "1 Player, 2D, Action, Arena, Battle, Gun, Pixel, Shooter, Shooting, Top Down" },
  { id: "38827", title: "Table Tennis Rivals", url: "https://html5.gamemonetize.co/l9dcpax6kjhn1qirnucqrbsarau40zru/", thumb: "https://img.gamemonetize.com/l9dcpax6kjhn1qirnucqrbsarau40zru/512x384.jpg", category: "Sports", tags: "3D, Ball, Mouse, Skill, Sports" },
  { id: "39118", title: "City Taxi Rush", url: "https://html5.gamemonetize.co/4mce31oso56bx8ubr0icczlk24wy57c7/", thumb: "https://img.gamemonetize.com/4mce31oso56bx8ubr0icczlk24wy57c7/512x384.jpg", category: "3D", tags: "3D Games, Taxi, unity games" },
  { id: "38769", title: "Trail Clash", url: "https://html5.gamemonetize.co/wdj6epax3nrax6e1fyznysqe9hzpt4i0/", thumb: "https://img.gamemonetize.com/wdj6epax3nrax6e1fyznysqe9hzpt4i0/512x384.jpg", category: "Racing", tags: ".io, .io Games, 3D, 3D Games, Action, Arcade, Arena, Battle, Bike, Boys, Casual, Driving, HTML5, Mobile, Motorcycle, Racing, Skill, Snake" },
  { id: "38775", title: "Escape from Zombies Game", url: "https://html5.gamemonetize.co/tfutx4uws4sq5z9k6x2w5uoomda2mhia/", thumb: "https://img.gamemonetize.com/tfutx4uws4sq5z9k6x2w5uoomda2mhia/512x384.jpg", category: "Shooting", tags: "3D, Defense, Helicopter, Shooting, survival, Zombie" },
  { id: "38704", title: "Blocky Hoops", url: "https://html5.gamemonetize.co/grr0z08q5tljndw6zhl633oh71lz78c9/", thumb: "https://img.gamemonetize.com/grr0z08q5tljndw6zhl633oh71lz78c9/512x384.jpg", category: "Sports", tags: "2 Player, 2026 games, 3D, Action, Sport, Sports" },
  { id: "38771", title: "Army Road Assault", url: "https://html5.gamemonetize.co/c83osuovccp8pz2g7xjk0hr436euxd0i/", thumb: "https://img.gamemonetize.com/c83osuovccp8pz2g7xjk0hr436euxd0i/512x384.jpg", category: "Racing", tags: "Adventure, Best, Best Games, Driving, Fun, Race, Racing" },
  { id: "38701", title: "Drone Simulator: FPV Racing", url: "https://html5.gamemonetize.co/sx06abbrorgpu2z895okdbipj3ycng3l/", thumb: "https://img.gamemonetize.com/sx06abbrorgpu2z895okdbipj3ycng3l/512x384.jpg", category: "Racing", tags: "3D, Driving, Flight, fly, Physics, Race, Racing, Simulation, Simulator, Skill, sky, WebGL" },
  { id: "38699", title: "Moto Rush Highway Rider", url: "https://html5.gamemonetize.co/d5v567i3xufnqrv640acsew6cn94jfd3/", thumb: "https://img.gamemonetize.com/d5v567i3xufnqrv640acsew6cn94jfd3/512x384.jpg", category: "Sports", tags: "3D, Bike, endless, HTML, Mobile, Moto, Motorcycle, Race, Racing, Traffic, unity games, WebGL" },
  { id: "38838", title: "Clear Snow Town Simulator", url: "https://html5.gamemonetize.co/sg890lkxnhvim6flxcsslw8wlgx8f01p/", thumb: "https://img.gamemonetize.com/sg890lkxnhvim6flxcsslw8wlgx8f01p/512x384.jpg", category: "Arcade", tags: "1 Player, 3D, Casual, Christmas, Cleaning, Collecting, Relaxation, Simulation, Simulator, Snow, Winter" },
  { id: "38694", title: "Penguin Slugger", url: "https://html5.gamemonetize.co/855v1trk3goof2kxa7r9o8s8utz67656/", thumb: "https://img.gamemonetize.com/855v1trk3goof2kxa7r9o8s8utz67656/512x384.jpg", category: "Hypercasual", tags: "Casual, Cute, Launch, Penguin, Physics, Snow" },
  { id: "38729", title: "Vice Coast Overdrive", url: "https://html5.gamemonetize.co/cyfps6kgotlko1u9pi9nw8ts4a2q0lu9/", thumb: "https://img.gamemonetize.com/cyfps6kgotlko1u9pi9nw8ts4a2q0lu9/512x384.jpg", category: "Racing", tags: "3D, Driving, Racing" },
  { id: "38707", title: "Throttle Kings: Dirt Bike", url: "https://html5.gamemonetize.co/yzaomh6alm1t2d53al2gywf8wv1ar9z3/", thumb: "https://img.gamemonetize.com/yzaomh6alm1t2d53al2gywf8wv1ar9z3/512x384.jpg", category: "Racing", tags: "3D, Bike, Boys, Moto, Motocross, Motorcycle, offroad, Race, Racing, Stunts" },
  { id: "38728", title: "Drift Avenue", url: "https://html5.gamemonetize.co/rb29hurbiv0j9piozr3jt2ixzwvqdid3/", thumb: "https://img.gamemonetize.com/rb29hurbiv0j9piozr3jt2ixzwvqdid3/512x384.jpg", category: "Racing", tags: "3D, Arcade, Car, Cars, city, drift, drifting, Driving, Race, Racing" },
  { id: "38691", title: "Jelly Fruit", url: "https://html5.gamemonetize.co/jbf32ft76d8gl85pk2rehocu2etqmqk0/", thumb: "https://img.gamemonetize.com/jbf32ft76d8gl85pk2rehocu2etqmqk0/512x384.jpg", category: "Puzzles", tags: "Family, Fruit, Girls, Halloween, html5 games, Jelly, mapi games, Physics, Puzzle, Slicing" },
  { id: "38666", title: "Last Shift: Bot Battle", url: "https://html5.gamemonetize.co/ckppbwh5105f2n7cwzo0vlx86kh7xq4f/", thumb: "https://img.gamemonetize.com/ckppbwh5105f2n7cwzo0vlx86kh7xq4f/512x384.jpg", category: "Shooting", tags: "1 Player, 3D Games, Action, First Person Shooter, Gun, HTML5, military, survival, weapons, WebGL" },
  { id: "38684", title: "Car GT Apex Touring", url: "https://html5.gamemonetize.co/16q8gke3ae76etnft5icr6sdi2yx5myy/", thumb: "https://img.gamemonetize.com/16q8gke3ae76etnft5icr6sdi2yx5myy/512x384.jpg", category: "Racing", tags: "Car, car tuning, Driving" },
  { id: "38768", title: "Sky Pedal", url: "https://html5.gamemonetize.co/anmvkw7019rwbvxvpznjdg3e9wx0j8f7/", thumb: "https://img.gamemonetize.com/anmvkw7019rwbvxvpznjdg3e9wx0j8f7/512x384.jpg", category: "Adventure", tags: "1 Player, 3D, Action, Adventure, Bike" },
  { id: "38653", title: "Splash Guard", url: "https://html5.gamemonetize.co/0qmxfwbvv8nh5vqic9h2yhghut69ulv6/", thumb: "https://img.gamemonetize.com/0qmxfwbvv8nh5vqic9h2yhghut69ulv6/512x384.jpg", category: "Puzzles", tags: "3D, Brain, Level, Puzzle, water" },
  { id: "38650", title: "Hop Hero: A Lollipop Adventure", url: "https://html5.gamemonetize.co/9icyur8ear15tzxctxe95icx6h9tovlf/", thumb: "https://img.gamemonetize.com/9icyur8ear15tzxctxe95icx6h9tovlf/512x384.jpg", category: "Arcade", tags: "2D, Candy, Cartoon, Casual, Collecting, Cute, jump, Jumping, Kids, Levels, Platform, run, Side Scrolling" },
  { id: "38574", title: "Animals Go Kart 2", url: "https://html5.gamemonetize.co/5lvm7dgodoay2myw73rbj3bb882qn9pr/", thumb: "https://img.gamemonetize.com/5lvm7dgodoay2myw73rbj3bb882qn9pr/512x384.jpg", category: "Racing", tags: "Animal, Arcade, Cartoon, Kart, mapi games, Mario, Race, Racing" },
  { id: "38571", title: "Fire Rescue", url: "https://html5.gamemonetize.co/w4s6nlmo1xiz7467pat4bm7qfw8b1s7a/", thumb: "https://img.gamemonetize.com/w4s6nlmo1xiz7467pat4bm7qfw8b1s7a/512x384.jpg", category: "Boys", tags: "3D, 3D Games, Action, Driving, Fire, Rescue, Simulation, Simulator" },
  { id: "38485", title: "Survive Zombie Arena", url: "https://html5.gamemonetize.co/ofusrk8bwra359c2k6ny7nm3po7db31f/", thumb: "https://img.gamemonetize.com/ofusrk8bwra359c2k6ny7nm3po7db31f/512x384.jpg", category: "Shooting", tags: "Action, Defense, Strategy, survival" },
  { id: "38482", title: "Sky Fling", url: "https://html5.gamemonetize.co/w7t3lwlxq46987rzrmmgdmt6mzgsgwl8/", thumb: "https://img.gamemonetize.com/w7t3lwlxq46987rzrmmgdmt6mzgsgwl8/512x384.jpg", category: "Adventure", tags: "airplane, Flight, fly" },
  { id: "38497", title: "Obby Sail for Egg", url: "https://html5.gamemonetize.co/qpe5ipzu617h0zb7cr6mytacz2ar0dvj/", thumb: "https://img.gamemonetize.com/qpe5ipzu617h0zb7cr6mytacz2ar0dvj/512x384.jpg", category: "Multiplayer", tags: "3D, Adventure, Boat, egg, Multiplayer, water" },
  { id: "38491", title: "Freestyle ASMR Makeup Artist", url: "https://html5.gamemonetize.co/x8klw6glkewdzjljql01wdnfhw2bh48k/", thumb: "https://img.gamemonetize.com/x8klw6glkewdzjljql01wdnfhw2bh48k/512x384.jpg", category: "Girls", tags: "3D, beauty, Fashion, Makeover, Mobile, Relaxation, Simulation" },
]

function curatedGameMonetizeGames(): GameMonetizeCatalogGame[] {
  return curatedGameMonetizeRecords
    .map((record, index) => normalizeRecord(record, index))
    .filter((game): game is GameMonetizeCatalogGame => Boolean(game))
    .map((game, index) => ({ ...game, providerRank: index + 1 }))
}

export const getGameMonetizeGames = cache(async function getGameMonetizeGames(): Promise<GameMonetizeCatalogGame[]> {
  const feedUrl = process.env.GAMEMONETIZE_FEED_URL?.trim()
  if (!feedUrl || !validHttpUrl(feedUrl)) return curatedGameMonetizeGames()

  try {
    const response = await fetch(feedUrl, { next: { revalidate: 3600 } })
    if (!response.ok) return curatedGameMonetizeGames()
    const body = await response.text()
    const contentType = response.headers.get('content-type')?.toLocaleLowerCase() ?? ''
    const records = contentType.includes('json') || body.trim().startsWith('{') || body.trim().startsWith('[')
      ? recordsFromJson(JSON.parse(body))
      : parseXml(body)
    const seenProviderIds = new Set<string>()
    const seenSlugs = new Set<string>()
    const feedGames = records
      .map(normalizeRecord)
      .filter((game): game is GameMonetizeCatalogGame => Boolean(game))
      .filter((game) => {
        if (seenProviderIds.has(game.providerId) || seenSlugs.has(game.slug)) return false
        seenProviderIds.add(game.providerId)
        seenSlugs.add(game.slug)
        return true
      })
    // Jogos curados entram primeiro (cards/fichas novas) e o feed completa o
    // catálogo. Deduplicação por ID evita duplicar se o feed da conta passar
    // a incluir algum deles no futuro.
    const curatedGames = curatedGameMonetizeGames()
    const curatedLaunchUrls = new Set(curatedGames.map((game) => game.launchUrl))
    const merged = [
      ...curatedGames,
      ...feedGames.filter((game) => !CURATED_GAME_IDS.has(game.providerId) && !curatedLaunchUrls.has(game.launchUrl)),
    ]
    return merged
      .slice(0, GAMEMONETIZE_CATALOG_LIMIT)
      .map((game, index) => ({ ...game, providerRank: index + 1 }))
  } catch {
    return curatedGameMonetizeGames()
  }
})

export const getGameMonetizeGameBySlug = cache(async function getGameMonetizeGameBySlug(slug: string) {
  return (await getGameMonetizeGames()).find((game) => game.slug === slug) ?? null
})

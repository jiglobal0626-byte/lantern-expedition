/* 구름밭 — 공용 픽셀 아트 라이브러리
   모든 그림은 코드로 생성한다(외부 이미지 없음). 좌표는 논리 픽셀. */
(function (G) {
  const C = {
    k: '#2a1f2d', k2: '#4b3a4f',
    soilD: '#4a2e25', soil: '#6e4430', soilL: '#8f5c3d', soilW: '#3a241e', soilWL: '#57382b', soilWS: '#7a5a52',
    dirt1: '#a06f47', dirt2: '#80543a', dirt3: '#62402e', dirt4: '#472c22',
    g0: '#2d5a35', g1: '#3c7a3c', g2: '#58a147', g3: '#82c25a', g4: '#bde27c',
    leafD: '#2c6532', leaf: '#4a9640', leafL: '#86c950', leafX: '#c3e886',
    cloud: '#ffffff', cloudS: '#dcecf7', cloudD: '#b5d3e8',
    wood: '#b07a4a', woodD: '#7a4e33', woodL: '#dba66b', woodX: '#5a3826',
    roof: '#c8483e', roofD: '#923036', roofL: '#e9775f',
    wall: '#f3e2bd', wallD: '#d4b685', wallL: '#fff5dd',
    stone: '#a3a1b2', stoneD: '#6e6c80', stoneL: '#d2d1dc',
    water: '#3f8fd0', waterL: '#80c9f0', waterD: '#2b5f9e', foam: '#e9f8ff',
    purple: '#8c4a9c', purpleL: '#c27dce', purpleD: '#5e2f72', white: '#f7f2e8', W: '#ffffff',
    orange: '#e8772e', orangeL: '#f7a84d', orangeD: '#b0501f',
    red: '#da4339', redL: '#f47c63', redD: '#9a2a30',
    yellow: '#f7cf4c', yellowL: '#fff1a2', yellowD: '#c48f2a',
    cream: '#fff5dd', paper: '#f6e4bf', paperD: '#d6b783', paperX: '#b38e5b',
    pink: '#f39cb2', pinkD: '#d76a8c',
    blue: '#4a6fd2', blueD: '#33479a', blueL: '#7f9ff2',
    skin: '#f6c59b', skinD: '#d8936b', hair: '#6b3d2a',
    bear: '#a8703f', bearD: '#7a4c2b', bearL: '#d29c62',
    green: '#5bb04a', greenD: '#3b7f36', greenL: '#9ad866',
  };

  const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  function hash(x, y, s) {
    let h = (x * 374761393 + y * 668265263 + (s | 0) * 1442695041) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function cv(w, h) {
    const e = document.createElement('canvas'); e.width = w; e.height = h;
    const c = e.getContext('2d'); c.imageSmoothingEnabled = false; return [e, c];
  }
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); }
  function hex(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function mix(a, b, t) {
    const A = hex(a), B = hex(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
  }
  function disc(c, cx, cy, r, col) {
    c.fillStyle = col;
    for (let dy = -Math.floor(r); dy <= Math.floor(r); dy++) {
      const dx = Math.floor(Math.sqrt(r * r - dy * dy) + 0.35);
      c.fillRect(Math.round(cx - dx), Math.round(cy + dy), dx * 2 + 1, 1);
    }
  }
  function ellipse(c, cx, cy, rx, ry, col) {
    c.fillStyle = col;
    for (let dy = -ry; dy <= ry; dy++) {
      const dx = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry + 0.01))) + 0.3);
      c.fillRect(Math.round(cx - dx), Math.round(cy + dy), dx * 2 + 1, 1);
    }
  }
  /* 투명 영역 테두리에 외곽선을 두르고 1px 패딩된 새 캔버스를 돌려준다 */
  function outline(src, col = C.k) {
    const w = src.width + 2, h = src.height + 2;
    const [e, c] = cv(w, h); c.drawImage(src, 1, 1);
    const d = c.getImageData(0, 0, w, h), a = d.data, o = new Uint8ClampedArray(a);
    const [r, g, b] = hex(col);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4; if (a[i + 3] > 0) continue;
      const n = (x > 0 && a[i - 1] > 0) || (x < w - 1 && a[i + 7] > 0) || (y > 0 && a[i - w * 4 + 3] > 0) || (y < h - 1 && a[i + w * 4 + 3] > 0);
      if (n) { o[i] = r; o[i + 1] = g; o[i + 2] = b; o[i + 3] = 255; }
    }
    c.putImageData(new ImageData(o, w, h), 0, 0); return e;
  }

  /* 문자열 스프라이트 */
  const BASE = {
    k: C.k, K: C.k2, d: C.leafD, l: C.leaf, L: C.leafL, x: C.leafX, p: C.purple, P: C.purpleL, q: C.purpleD,
    w: C.white, W: C.W, o: C.orange, O: C.orangeL, n: C.orangeD, r: C.red, R: C.redL, e: C.redD,
    y: C.yellow, Y: C.yellowL, D: C.yellowD, f: C.skin, F: C.skinD, h: C.hair, b: C.blue, B: C.blueL, v: C.blueD,
    s: C.cloudS, S: C.cloudD, i: C.pink, I: C.pinkD, u: C.wood, U: C.woodL, t: C.woodD,
    m: C.bear, M: C.bearL, j: C.bearD, c: C.cream, a: C.stone, A: C.stoneD, z: C.water, Z: C.waterL,
  };
  function sprite(rows, extra) {
    const map = Object.assign({}, BASE, extra || {});
    const h = rows.length, w = Math.max(...rows.map(r => r.length));
    const [e, c] = cv(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < rows[y].length; x++) {
      const ch = rows[y][x]; if (ch === '.' || ch === ' ') continue;
      c.fillStyle = map[ch] || '#ff00ff'; c.fillRect(x, y, 1, 1);
    }
    return e;
  }
  function flip(src) { const [e, c] = cv(src.width, src.height); c.scale(-1, 1); c.drawImage(src, -src.width, 0); return e; }

  const SPR = {};
  function buildSprites() {
    // ── 작물 공통 단계 ──
    SPR.seed = sprite([
      '................', '................', '................', '................', '................', '................', '................', '................', '................', '................',
      '................',
      '.....kk...kk....',
      '....kccK.kccK...',
      '.....KK...KK....',
      '................', '................']);
    SPR.sprout = sprite([
      '................', '................', '................', '................', '................', '................', '................', '................', '................',
      '................',
      '....kk....kk....',
      '...kLLk..kLLk...',
      '...kLlLkkLlLk...',
      '....kkldlkkk....',
      '.......kdk......',
      '................']);
    SPR.young = sprite([
      '................', '................', '................', '................', '................',
      '.......kk.......',
      '..kk..kLLk..kk..',
      '.kLLk.kLlk.kLLk.',
      '.kLllkkLlkkllLk.',
      '..kllLkllkLllk..',
      '...kklldlllkk...',
      '.....kkddkk.....',
      '......kddk......',
      '.......kk.......',
      '................', '................']);
    SPR.turnip = sprite([
      '................',
      '.....k....k.....',
      '....kLk..kLk....',
      '...kLlk..kLlk...',
      '...kLlLkkLllk...',
      '....klLkkLlk....',
      '.....kdlldk.....',
      '......kddk......',
      '.....kPPPPk.....',
      '....kPPppppk....',
      '...kPPpppppqk...',
      '...kWwppppwqk...',
      '...kWwwwwwwck...',
      '....kwwwwwck....',
      '.....kkcckk.....',
      '.......kk.......']);
    SPR.carrot = sprite([
      '..k...k...k.....',
      '.kLk.kLk.kLk....',
      '.kLlkkLlkkLk....',
      '..klLkLlLlk..k..',
      '.k.kllLllk..kLk.',
      'kLk.kkdlldkkLlk.',
      'kLlkk.kddk.kllk.',
      '.klLlk.kk.kLlk..',
      '..kkldkkkkdkk...',
      '....kkOOOOkk....',
      '....kOOoooonk...',
      '....kOoooooonk..',
      '.....kooooonk...',
      '......kooonk....',
      '.......kkkk.....',
      '................']);
    SPR.tomato = sprite([
      '.......kk.......',
      '......kUtk......',
      '...kk.kUtk.kk...',
      '..kLLkkUtkkLLk..',
      '..kLlLkUtkLllk..',
      '...kkrrkUtkkk...',
      '..kRrrrkUtk.....',
      '..krRrrekUtkkk..',
      '..krrrrekUtkrrk.',
      '...keeekkUtRrrek',
      '..kk.kLkkUtkrrek',
      '.kLLkkLlkUtkkeek',
      '.kLlLkllkUtkkkk.',
      '..kkllldkUtkLk..',
      '....kkddkUtkk...',
      '.......kkkkk....']);
    SPR.pumpkin = sprite([
      '................',
      '.........kk.....',
      '..kk....kldk....',
      '.kLLk..kkdk.....',
      '.kLllk.kddkk....',
      '..kkdkkkdkLLk...',
      '...kkOOkOOkllk..',
      '..kOOooOoooOkk..',
      '.kOooonOonooook.',
      '.kOooonOonooonk.',
      'kOOooonOoonoonnk',
      'kOoooonoooonoonk',
      'kOoooonoooonoonk',
      '.knooonooonnonk.',
      '..knnnnknnnnnk..',
      '...kkkk.kkkkk...']);
    SPR.strawberry = sprite([
      '................', '................', '................',
      '....kk....kk....',
      '...kLLk..kLLk...',
      '..kLllLkkLllLk..',
      '..kkllkddkllkk..',
      '.kLLkkddddkkLLk.',
      '.kLlLkkrrkkLllk.',
      '..kkkrRrrrkkkk..',
      '....krrYrrek....',
      '....kRrrYrek....',
      '.....krYree.....',
      '.....kkeekk.....',
      '.......kk.......',
      '................']);
    // ── 농부 ──
    const farmerTop = [
      '...kkkkkk...',
      '..kYYYYYyk..',
      '.kYYYYYYyyk.',
      '.kyrrrrrrDk.',
      'kyyyyyyyyyDk',
      'kkkkkkkkkkkk',
      '.khhffffhhk.',
      '.khkffffkhk.',
      '.kfiffffifk.',
      '..kffkkffk..'];
    SPR.farmer = [
      sprite(farmerTop.concat([
        '.kkwbbbbwkk.',
        'kfkwvbbvwkfk',
        'kfkbbBBbbkfk',
        '.kkbbbbbbkk.',
        '..kbbkkbbk..',
        '..ktuk.ktuk.',
        '..kkkk.kkkk.'])),
      sprite(farmerTop.concat([
        '.kkwbbbbwkk.',
        'kfkwvbbvwkfk',
        '.kfbbBBbbkfk',
        '.kkbbbbbbkk.',
        '..kbbkkbbk..',
        '...ktukktuk.',
        '...kkkkkkkk.']))];
    // 물주기/괭이질 포즈(팔을 앞으로)
    SPR.farmerWork = sprite(farmerTop.concat([
      '.kkwbbbbwkkk',
      'kfkwvbbvwkfk',
      'kkkbbBBbbkkk',
      '.kkbbbbbbkk.',
      '..kbbkkbbk..',
      '..ktuk.ktuk.',
      '..kkkk.kkkk.']));
    // ── 동물/캐릭터 ──
    SPR.chicken = [sprite([
      '...kk.....',
      '..krrk....',
      '.kwWwk....',
      'kokwWwk...',
      '.kwwwwwkk.',
      '.kwwWwwwsk',
      '..kwwwwsk.',
      '...kkkkk..',
      '....o.o...']), sprite([
      '..........',
      '...kk.....',
      '..krrk....',
      '.kwWwk....',
      'kokwWwwkk.',
      '.kwwwwWwsk',
      '..kwwwwsk.',
      '...kkkkk..',
      '...o...o..'])];
    SPR.spirit = sprite([
      '.....kkkk.....',
      '...kkWWWWkk...',
      '..kWWWWWWWWkk.',
      '.kWWWWWWWWWWWk',
      'kWWWkWWWWkWWWk',
      'kWWWkWWWWkWWWk',
      'kWiWWWkkWWWiWk',
      'kWWWWWWWWWWWsk',
      '.ksWWWWWWWWssk',
      '..kkssssssskk.',
      '....kkkkkkk...']);
    SPR.bunny = sprite([
      '...kk....kk.....',
      '..kwik..kwik....',
      '..kwik..kwik....',
      '..kwik..kwik....',
      '..kwwkkkkwwk....',
      '.kwwwwwwwwwwk...',
      'kwwwwwwwwwwwwk..',
      'kwwkkwwwwkkwwk..',
      'kwwkWwwwwkWwwk..',
      'kwiwwwkkwwwiwk..',
      'kwwwwwkkwwwwsk..',
      '.kswwwwwwwwssk..',
      '..kkkkkkkkkkk...']);
    SPR.bear = sprite([
      '.kkk......kkk...',
      'kmMmk....kmMmk..',
      'kmjmkkkkkkmjmk..',
      '.kmmmmmmmmmmk...',
      'kmmmmmmmmmmmmk..',
      'kmmkkmmmmkkmmk..',
      'kmmkWmmmmkWmmk..',
      'kmmmmMMMMmmmmk..',
      'kmimMMkkMMmimk..',
      'kmmmMMMMMMmmjk..',
      '.kjmmmmmmmmjjk..',
      '..kkkkkkkkkkk...']);
    // ── 아이콘 ──
    SPR.coin = sprite([
      '..kkkkk..',
      '.kYYYyyk.',
      'kYYyyyyDk',
      'kYyDDDyDk',
      'kYyDyyyDk',
      'kYyDDDyDk',
      'kyyyyyyDk',
      '.kyyyDDk.',
      '..kkkkk..']);
    SPR.star = sprite([
      '....k....',
      '...kYk...',
      'kkkkYykkk',
      'kYYYyyyDk',
      '.kYyyyDk.',
      '..kyyyDk.',
      '.kyyDkyDk',
      '.kyDk.kDk',
      '.kkk...kk']);
    SPR.drop = sprite([
      '..k..',
      '.kZk.',
      'kZzzk',
      'kWzzk',
      '.kkk.']);
    SPR.heart = sprite([
      '.kk.kk.',
      'kRrkrrk',
      'kRrrrek',
      '.krrek.',
      '..kek..',
      '...k...']);
    SPR.turnipI = sprite([
      '..k..k...',
      '.kLkkLk..',
      '..kllk...',
      '.kPPppk..',
      'kPpppppk.',
      'kWwppwqk.',
      'kWwwwwck.',
      '.kwwwck..',
      '..kkkk...',
      '....k....']);
    SPR.carrotI = sprite([
      '.k.k.k...',
      'kLkLkLk..',
      '.klLlk...',
      '.kOOOok..',
      '.kOoook..',
      '..kooonk.',
      '..kooonk.',
      '...konk..',
      '...kok...',
      '....k....']);
    SPR.tomatoI = sprite([
      '...kk....',
      '.kkLlkk..',
      'kRrkdkrk.',
      'kRrrrrrek',
      'krRrrrrek',
      'krrrrrrek',
      '.kreeeek.',
      '..kkkkk..']);
    SPR.pumpkinI = sprite([
      '....kk...',
      '..kkdkk..',
      '.kOOkOOk.',
      'kOonOonok',
      'kOonOonnk',
      'kooonoonk',
      '.knnnnnk.',
      '..kkkkk..']);
    SPR.can = sprite([
      '...kkkk.....',
      '..k....k....',
      '.kkkkkkkk.k.',
      '.kBbbbbbkkbk',
      '.kBbbbbbbbk.',
      '.kbbbbbbkk..',
      '.kbvvvvbk...',
      '..kkkkkk....']);
    SPR.hoe = sprite([
      '.kkkk.....',
      'kaaAAk....',
      'kkkkUtk...',
      '....kUtk..',
      '.....kUtk.',
      '......kUtk',
      '.......kUk',
      '........k.']);
    SPR.basket = sprite([
      '...kkkk...',
      '..k....k..',
      '.kkkkkkkk.',
      'kUuUuUuUtk',
      'kuUuUuUutk',
      '.kUuUuUtk.',
      '.ktttttk..',
      '..kkkkk...']);
    SPR.bag = sprite([
      '...kkk...',
      '..kUuUk..',
      '...kkk...',
      '.kUUuuuk.',
      'kUuuuuutk',
      'kUuyyuutk',
      'kUuyyuutk',
      'kuuuuuttk',
      '.kkkkkkk.']);
    SPR.clock = sprite([
      '..kkkkk..',
      '.kWWWWWk.',
      'kWWWkWWsk',
      'kWWWkWWsk',
      'kWWWkkWsk',
      'kWWWWWWsk',
      'kWWWWWssk',
      '.kssssskk',
      '..kkkkk..']);
    SPR.mail = sprite([
      'kkkkkkkkkk',
      'kWkWWWWkWk',
      'kWWkWWkWWk',
      'kWWWkkWWWk',
      'kWWWWWWWsk',
      'kssssssssk',
      'kkkkkkkkkk']);
    SPR.lock = sprite([
      '..kkk..',
      '.kAAAk.',
      '.kk.kk.',
      'kyyyyyk',
      'kyDkDyk',
      'kyyDyyk',
      'kDDDDDk',
      '.kkkkk.']);
    SPR.sparkle = sprite(['..W..', '..W..', 'WWWWW', '..W..', '..W..'], {});
    SPR.tuft = sprite(['k.k.k', 'gkgkg'], { g: C.g3 });
    SPR.flowerY = sprite(['.y.', 'yDy', '.l.'], {});
    SPR.flowerP = sprite(['.i.', 'iWi', '.l.'], {});
    SPR.flowerW = sprite(['.W.', 'WyW', '.l.'], {});
    SPR.cropIcon = { turnip: SPR.turnipI, carrot: SPR.carrotI, tomato: SPR.tomatoI, pumpkin: SPR.pumpkinI };
  }

  /* ── 하늘 ── */
  const SKY = [
    [0.00, ['#7f8fd8', '#f0b3a6', '#ffe0b6']],
    [0.22, ['#5aa3e3', '#93cff0', '#d9f1f4']],
    [0.70, ['#4f98dd', '#8ccaf0', '#d6f0f6']],
    [0.88, ['#5c63bb', '#ec937c', '#ffd08e']],
    [1.00, ['#303a78', '#8a5c9c', '#ef9278']]];
  function skyStops(p) {
    for (let i = 0; i < SKY.length - 1; i++) {
      const [a, A] = SKY[i], [b, B] = SKY[i + 1];
      if (p <= b) { const t = (p - a) / (b - a); return A.map((c, j) => mix(c, B[j], Math.max(0, Math.min(1, t)))); }
    }
    return SKY[SKY.length - 1][1];
  }
  function drawSky(c, w, h, p, bands = 12) {
    const [top, mid, bot] = skyStops(p);
    const cols = []; for (let i = 0; i <= bands; i++) {
      const t = i / bands; cols.push(hex(t < 0.55 ? mix(top, mid, t / 0.55) : mix(mid, bot, (t - 0.55) / 0.45)));
    }
    const img = c.createImageData(w, h), d = img.data;
    for (let y = 0; y < h; y++) {
      const v = (y / h) * bands, b = Math.floor(v), f = v - b;
      for (let x = 0; x < w; x++) {
        const col = cols[Math.min(bands, f * 16 > BAYER[y & 3][x & 3] ? b + 1 : b)];
        const i = (y * w + x) * 4; d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
  }
  function drawSun(c, x, y, p) {
    const warm = p > 0.8 || p < 0.1;
    disc(c, x, y, 11, warm ? 'rgba(255,190,120,.25)' : 'rgba(255,255,220,.25)');
    disc(c, x, y, 8, warm ? 'rgba(255,200,130,.4)' : 'rgba(255,250,210,.45)');
    disc(c, x, y, 6, warm ? '#ffb25e' : '#fff3a8');
    disc(c, x - 1, y - 1, 4, warm ? '#ffd28a' : '#fffbe0');
  }
  function makeCloud(w, seed, tint) {
    const h = Math.ceil(w * 0.5); const [e, c] = cv(w + 4, h + 4);
    const base = tint ? mix(C.cloud, tint, 0.25) : C.cloud, sh = tint ? mix(C.cloudS, tint, 0.35) : C.cloudS, sd = tint ? mix(C.cloudD, tint, 0.35) : C.cloudD;
    const n = 3 + Math.floor(hash(seed, 1) * 3), blobs = [];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, r = w * (0.16 + 0.14 * Math.sin(t * Math.PI)) * (0.8 + hash(seed, i) * 0.4);
      blobs.push([2 + w * (0.1 + t * 0.8), h - r * 0.6, r]);
    }
    blobs.forEach(([x, y, r]) => disc(c, x, y + 1, r, sd));
    blobs.forEach(([x, y, r]) => disc(c, x, y, r, sh));
    blobs.forEach(([x, y, r]) => disc(c, x - 1, y - 1.5, r - 1, base));
    c.clearRect(0, h + 1, w + 4, 4);
    R(c, 2 + w * 0.08, h, w * 0.84, 1, sd);
    return e;
  }

  /* ── 공중 섬 ── */
  function makeIsland(w, surfH, depth, seed, opt = {}) {
    const H = surfH + depth + 14;
    const [e, c] = cv(w, H);
    const r = 6;
    for (let y = 0; y < surfH; y++) {
      const ins = y < r ? Math.ceil(r - Math.sqrt(r * r - (r - y) * (r - y))) : 0;
      for (let x = ins; x < w - ins; x++) {
        const hv = hash(x, y, seed);
        let col = C.g2;
        if (hv > 0.94) col = C.g3; else if (hv < 0.05) col = C.g1;
        if (y <= 1 || (x - ins) < 1) col = C.g3;
        if (y === 0 && hv > 0.6) col = C.g4;
        R(c, x, y, 1, 1, col);
      }
    }
    const bottoms = [];
    for (let x = 0; x < w; x++) {
      const dx = (x - w / 2) / (w / 2);
      const prof = depth * Math.pow(Math.max(0, 1 - dx * dx), 0.65);
      const jag = Math.floor(hash(x >> 2, 7, seed) * 4) + Math.floor(hash(x, 9, seed) * 2);
      const bottom = Math.round(surfH + 2 + prof + jag - 3);
      bottoms.push(bottom);
      for (let y = surfH; y <= bottom; y++) {
        const yy = y - surfH, wave = Math.sin(x * 0.27 + seed) * 1.6 + Math.sin(x * 0.11 + seed * 2) * 1.2;
        const dd = yy + wave;
        let band = dd < 5 ? 0 : dd < 11 ? 1 : dd < 19 ? 2 : 3;
        if (dx > 0.5) band = Math.min(3, band + 1);
        if (dx < -0.62 && band > 0) band--;
        if (bottom - y < 2) band = 3;
        let col = [C.dirt1, C.dirt2, C.dirt3, C.dirt4][band];
        const hv = hash(x, y, seed + 3);
        if (hv > 0.975 && yy > 3) col = C.stone; else if (hv > 0.955 && yy > 3) col = C.stoneD;
        if (hv < 0.03) col = mix(col, '#000000', 0.15);
        R(c, x, y, 1, 1, col);
      }
      // 잔디 처마 + 흘러내림
      const drip = hash(x >> 1, 11, seed) > 0.6 ? 1 + Math.floor(hash(x, 12, seed) * 3) : 0;
      R(c, x, surfH, 1, 2 + drip, C.g1);
      R(c, x, surfH + 1 + drip, 1, 1, C.g0);
    }
    const out = outline(e);
    const oc = out.getContext('2d');
    // 뿌리/덩굴
    for (let i = 0; i < Math.floor(w / 9); i++) {
      let x = 4 + Math.floor(hash(i, 21, seed) * (w - 8));
      const b = bottoms[x] + 2; const len = 3 + Math.floor(hash(i, 22, seed) * 9);
      const vine = hash(i, 23, seed) > 0.55;
      for (let j = 0; j < len; j++) {
        if (hash(i, j, seed + 5) > 0.75) x += hash(i, j, seed + 6) > 0.5 ? 1 : -1;
        R(oc, x + 1, b + j, 1, 1, vine ? C.leaf : C.woodX);
        if (vine && j % 3 === 2) R(oc, x + 2, b + j, 1, 1, C.leafL);
      }
    }
    return { canvas: out, surfH, w, bottoms };
  }

  /* ── 오브젝트 ── */
  function makeTree(r, seed, fruit) {
    const W = r * 2 + 8, H = r * 2 + 14; const [e, c] = cv(W, H);
    const cx = W / 2, cy = r + 2;
    R(c, cx - 2, cy + r - 3, 4, 12, C.woodD); R(c, cx - 2, cy + r - 3, 2, 12, C.wood); R(c, cx - 4, H - 2, 8, 2, C.woodD);
    const blobs = [[0, 0, r], [-r * 0.55, r * 0.25, r * 0.65], [r * 0.55, r * 0.3, r * 0.62], [0, -r * 0.45, r * 0.62]];
    blobs.forEach(([x, y, rr]) => disc(c, cx + x, cy + y + 1, rr, C.leafD));
    blobs.forEach(([x, y, rr]) => disc(c, cx + x - 1, cy + y - 1, rr - 1.2, C.leaf));
    blobs.forEach(([x, y, rr]) => disc(c, cx + x - rr * 0.35, cy + y - rr * 0.4, rr * 0.4, C.leafL));
    for (let i = 0; i < r * 2; i++) {
      const a = hash(i, 1, seed) * 6.28, d = hash(i, 2, seed) * r * 0.9;
      R(c, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1, 1, hash(i, 3, seed) > 0.5 ? C.leafX : C.leafD);
    }
    if (fruit) for (let i = 0; i < 5; i++) {
      const a = hash(i, 4, seed) * 6.28, d = 2 + hash(i, 5, seed) * (r - 3);
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.8;
      R(c, x, y, 2, 2, C.red); R(c, x, y, 1, 1, C.redL);
    }
    return outline(e);
  }
  function makeHouse(w = 34) {
    const H = Math.round(w * 1.05); const [e, c] = cv(w, H);
    const roofH = Math.round(H * 0.48), wallY = roofH - 2, wallH = H - wallY;
    // 굴뚝
    R(c, w - 11, 1, 5, 9, C.stoneD); R(c, w - 11, 1, 4, 8, C.stone); R(c, w - 12, 0, 7, 2, C.stoneL);
    // 벽
    R(c, 3, wallY, w - 6, wallH, C.wall);
    for (let y = wallY + 3; y < H; y += 4) R(c, 3, y, w - 6, 1, C.wallD);
    R(c, 3, wallY, 1, wallH, C.wallL); R(c, w - 4, wallY, 1, wallH, C.wallD);
    // 지붕(사다리꼴)
    for (let y = 0; y < roofH; y++) {
      const ins = Math.max(0, Math.round((roofH - y) * 0.55) - 2);
      const x0 = Math.max(0, ins - 1), x1 = w - x0;
      if (y < 3) continue;
      R(c, x0, y, x1 - x0, 1, (y % 4 === 0) ? C.roofD : C.roof);
      R(c, x0, y, 2, 1, C.roofL);
      for (let x = x0 + ((y >> 2) % 2) * 2; x < x1; x += 5) if (y % 4 === 1) R(c, x, y, 1, 1, C.roofL);
    }
    R(c, 0, roofH - 2, w, 2, C.roofD);
    // 문
    const dx = Math.round(w * 0.5) - 4; R(c, dx, H - 12, 8, 12, C.woodD); R(c, dx + 1, H - 11, 6, 11, C.wood);
    R(c, dx + 1, H - 11, 6, 1, C.woodL); R(c, dx + 5, H - 6, 1, 1, C.yellow); R(c, dx + 3, H - 9, 1, 6, C.woodD);
    // 창문
    const wx = 6; R(c, wx, wallY + 4, 8, 7, C.woodD); R(c, wx + 1, wallY + 5, 6, 5, '#ffe9a0'); R(c, wx + 1, wallY + 5, 3, 2, '#fff8d8');
    R(c, wx + 3, wallY + 5, 1, 5, C.woodD); R(c, wx + 1, wallY + 7, 6, 1, C.woodD);
    R(c, wx - 1, wallY + 11, 10, 2, C.woodD); R(c, wx, wallY + 10, 2, 1, C.red); R(c, wx + 4, wallY + 10, 2, 1, C.pink); R(c, wx + 7, wallY + 10, 1, 1, C.yellow);
    // 지붕창
    R(c, Math.round(w / 2) - 3, roofH - 10, 6, 5, C.woodD); R(c, Math.round(w / 2) - 2, roofH - 9, 4, 3, '#ffe9a0');
    return outline(e);
  }
  function makeFence(n) {
    const w = n * 6 + 1; const [e, c] = cv(w, 9);
    R(c, 0, 3, w, 2, C.woodL); R(c, 0, 4, w, 1, C.wood); R(c, 0, 6, w, 1, C.wood);
    for (let i = 0; i <= n; i++) { R(c, i * 6, 0, 2, 9, C.woodL); R(c, i * 6 + 1, 1, 1, 8, C.wood); }
    return outline(e);
  }
  function makeSign(w, h) {
    const [e, c] = cv(w, h + 6); R(c, w / 2 - 1, h - 1, 2, 7, C.woodD);
    R(c, 0, 0, w, h, C.wood); R(c, 0, 0, w, 1, C.woodL); R(c, 0, h - 1, w, 1, C.woodD);
    return outline(e);
  }
  function makeBox() {
    const [e, c] = cv(14, 11);
    R(c, 0, 2, 14, 9, C.wood); R(c, 0, 2, 14, 1, C.woodL); R(c, 0, 6, 14, 1, C.woodD); R(c, 6, 2, 2, 9, C.woodD);
    R(c, 1, 0, 3, 2, C.purple); R(c, 4, 0, 3, 2, C.orange); R(c, 8, 0, 4, 2, C.purpleL); R(c, 2, 0, 1, 1, C.leafL); R(c, 9, 0, 1, 1, C.leafL);
    return outline(e);
  }

  /* ── 밭 타일 ── */
  function drawPlot(c, x, y, wet, t) {
    const s = wet ? [C.soilW, C.soilWL, C.soilWS] : [C.soilD, C.soil, C.soilL];
    R(c, x + 1, y + 1, 14, 14, s[1]); R(c, x + 2, y, 12, 1, s[1]); R(c, x + 2, y + 15, 12, 1, s[0]);
    R(c, x, y + 2, 1, 12, s[1]); R(c, x + 15, y + 2, 1, 12, s[0]);
    R(c, x + 1, y + 14, 14, 1, s[0]);
    for (const fy of [4, 9]) { R(c, x + 2, y + fy, 12, 1, s[0]); R(c, x + 2, y + fy + 1, 12, 1, s[2]); }
    R(c, x + 2, y + 1, 12, 1, s[2]);
    if (wet) { R(c, x + 4, y + 7, 1, 1, '#8aa9c9'); R(c, x + 10, y + 12, 1, 1, '#8aa9c9'); R(c, x + 12, y + 3, 1, 1, '#8aa9c9'); }
  }
  function drawGrassPatch(c, x, y, w, h, seed) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const v = hash(x + i, y + j, seed); R(c, x + i, y + j, 1, 1, v > 0.93 ? C.g3 : v < 0.06 ? C.g1 : C.g2);
    }
  }
  function shadow(c, x, y, w) { c.fillStyle = 'rgba(30,40,20,.28)'; c.fillRect(Math.round(x - w / 2) + 1, Math.round(y), w - 2, 1); c.fillRect(Math.round(x - w / 2), Math.round(y) + 1, w, 1); c.fillRect(Math.round(x - w / 2) + 1, Math.round(y) + 2, w - 2, 1); }

  /* ── 픽셀 텍스트(캔버스용, 알파 임계 처리로 또렷하게) ── */
  const TXT = new Map();
  function textSprite(str, font, col) {
    const key = str + '|' + font + '|' + col; if (TXT.has(key)) return TXT.get(key);
    const [m, mc] = cv(4, 4); mc.font = font; const w = Math.ceil(mc.measureText(str).width) + 2, h = parseInt(font.match(/(\d+)px/)[1], 10) + 4;
    const [e, c] = cv(w, h); c.font = font; c.textBaseline = 'top'; c.fillStyle = '#000'; c.fillText(str, 1, 1);
    const d = c.getImageData(0, 0, w, h), a = d.data, [r, g, b] = hex(col);
    for (let i = 0; i < a.length; i += 4) { const on = a[i + 3] > 110; a[i] = r; a[i + 1] = g; a[i + 2] = b; a[i + 3] = on ? 255 : 0; }
    c.putImageData(d, 0, 0); TXT.set(key, e); return e;
  }
  function text(c, str, x, y, o = {}) {
    const font = o.font || '12px Galmuri11', col = o.col || C.k;
    const s = textSprite(str, font, col); let dx = x;
    if (o.align === 'center') dx = x - s.width / 2; else if (o.align === 'right') dx = x - s.width;
    if (o.shadow) c.drawImage(textSprite(str, font, o.shadow), Math.round(dx), Math.round(y + 1));
    if (o.stroke) { const st = textSprite(str, font, o.stroke); for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1]]) c.drawImage(st, Math.round(dx + a), Math.round(y + b)); }
    c.drawImage(s, Math.round(dx), Math.round(y)); return s.width;
  }
  /* 픽셀 패널(9-slice 느낌) */
  function panel(c, x, y, w, h, style = 'paper') {
    const P = {
      paper: [C.paper, C.paperD, C.cream, C.paperX], green: [C.green, C.greenD, C.greenL, '#2a5d2a'], wood: [C.wood, C.woodD, C.woodL, C.woodX],
      dark: ['#3b2f45', '#2a2133', '#57476a', '#1c1624'], blue: [C.blue, C.blueD, C.blueL, '#26346f'], cream: [C.cream, C.paper, C.W, C.paperD], red: [C.red, C.redD, C.redL, '#6e1e26'],
      yellow: [C.yellow, C.yellowD, C.yellowL, '#8e6420'],
    }[style];
    R(c, x + 1, y, w - 2, h, C.k); R(c, x, y + 1, w, h - 2, C.k);
    R(c, x + 1, y + 1, w - 2, h - 2, P[0]);
    R(c, x + 1, y + h - 3, w - 2, 2, P[1]); R(c, x + 1, y + h - 2, w - 2, 1, P[3]);
    R(c, x + 2, y + 1, w - 4, 1, P[2]); R(c, x + 1, y + 2, 1, h - 6, P[2]);
  }

  G.PX = { C, hash, cv, R, mix, disc, ellipse, outline, sprite, flip, SPR, buildSprites, drawSky, skyStops, drawSun, makeCloud, makeIsland, makeTree, makeHouse, makeFence, makeSign, makeBox, drawPlot, drawGrassPatch, shadow, text, textSprite, panel };
})(window);

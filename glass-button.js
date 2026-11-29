/*
  Tombol masuk "liquid glass" untuk ArungPalakka Apparel.
  Dasar kode: "The liquid glass button" dari Animorio · https://animorio.com
  License: free on your own sites and your clients’ sites, paid work included.
  Not for resale, redistribution, templates or code collections · https://animorio.com/en/license/
*/
/* Sebuah pil kaca tebal yang melayang bebas di atas halaman, tanpa kartu di belakangnya. Isi kaca adalah gambar kecilnya
   sendiri (emas, penuh tulisan kecil "arungpalakka.com" berjejer berbaris dan bergeser pelan), digambar ke tekstur tersembunyi lalu dibengkokkan
   oleh kaca di kanvas WebGL yang bening di luar pil (di tengah sedikit
   memperbesar, di tepi melengkung membiaskan warna jadi pelangi tipis). Logo kecil terpasang di tengah kaca.
   Ukuran pil digantung pada pegas: membesar sedikit di bawah penunjuk, pipih saat ditekan, bergoyang saat dilepas.
   Diklik: pil melebar 50%, lalu halaman intro berganti ke halaman utama (window.enterStore, di script.js). */
(() => {
  const intro = document.getElementById('intro');
  const root = document.querySelector('[data-glass]');
  if (!intro || !root) return;
  const btn = root.querySelector('[data-btn]');
  const slot = root.querySelector('[data-slot]');
  const canvas = root.querySelector('[data-canvas]');

  /* ---- nilai yang boleh diubah ---- */
  const TEXT = 'arungpalakka.com';     /* tulisan kecil yang berjejer berbaris memenuhi isi kaca */
  const FONT_PX = 11;                  /* ukuran tulisan, dalam piksel CSS */
  const ROW_H = 17;                    /* tinggi satu baris tulisan, dalam piksel CSS */
  const PANEL_H = 200;                 /* tinggi area gambar kaca (memuat pil, bayangan, dan lebarnya saat diklik) */
  const DRIFT = 14;                    /* kecepatan baris tulisan bergeser, piksel per detik (baris bergantian arah) */
  const BEND = 38;                     /* seberapa jauh tepi kaca menarik gambar di luarnya, dalam piksel */
  const BEVEL = 26;                    /* lebar tepi kaca yang melengkung, dalam piksel */
  const ZOOM = 0.07;                   /* seberapa besar bagian tengah kaca memperbesar */
  const PRISM = 0.16;                  /* jarak bias merah dan biru di tepi: pelanginya */
  const FROST = 0.9;                   /* keburaman di dalam kaca, dalam piksel (kecil, supaya tulisan kecil tetap tajam) */
  const SPRING = [420, 13];            /* pegas kaca: kekakuan, dan redaman (makin kecil, makin bergoyang) */
  const SQUISH = 0.16;                 /* seberapa pipih kaca saat ditekan */
  const WIDEN = 1.5;                   /* saat diklik, pil melebar sebesar ini: 1.5 = 50% lebih lebar */
  const ENTER_AFTER = 0.75;            /* detik antara klik dan pergantian ke halaman utama */

  /* logo kecil di tengah tombol, disematkan langsung supaya tetap jalan saat index.html dibuka dari file */
  const LOGO_SRC = 'data:image/webp;base64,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';

  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rootStyle = getComputedStyle(root);

  /* ---------------------------------------------------------------- warna, dari CSS */
  const probe = document.createElement('canvas').getContext('2d');
  const css = (name) => rootStyle.getPropertyValue(name).trim();
  function rgb(name, fallback) {
    probe.fillStyle = '#000';
    probe.fillStyle = css(name) || fallback;
    const n = parseInt(probe.fillStyle.slice(1), 16);
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  let colours = {};
  function readColours() {
    colours = { ground: rgb('--glass-ground', '#6e1b2b'), gold: rgb('--glass-gold', '#e6bc6a') };
  }

  /* ---------------------------------------------------------------- keadaan kaca */
  /* tiap angka digantung pada pegas: di mana ia berada, seberapa cepat bergerak, ke mana ia ingin pergi */
  const spring = (x) => ({ x, v: 0, to: x });
  const g = { w: spring(0), h: spring(0), ox: spring(0), oy: spring(0), thick: spring(1) };
  const look = { show: 0, rows: 0, tint: 0 };
  let entering = false;
  let hover = false;
  let pressed = false;
  let ready = false;
  let started = false;
  let pointer = null;               /* posisi penunjuk terakhir, atau null: cahaya pelan tanpa siapa-siapa */
  const light = { x: -0.6, y: -0.8 };
  let H = 76;                       /* tinggi pil */
  let REST_W = 150;                 /* lebar pil saat diam */
  let LOGO = 52;                    /* garis tengah logo */
  let PW = 0;                       /* panel, dalam piksel CSS */
  let PH = 0;
  let DPR = 1;
  const centre = { x: 0, y: 0 };    /* tengah panel di layar: penunjuk diukur dari sini */
  let time = REDUCED ? 7.3 : 0;
  let enterAt = 0;

  /* ---------------------------------------------------------------- WebGL */
  /* dua lapis, supaya gambar dibaca hanya beberapa kali per piksel:
     1. gambar (emas + tulisan kecil berbaris) ke sebuah tekstur seukuran area kaca; tekstur ini tidak pernah ditampilkan;
     2. kaca, hanya di dalam persegi panjangnya sendiri: ia membaca tekstur gambar itu, dibengkokkan, tiga kali.
        Di luar pil dan bayangannya kanvas tetap bening, jadi halaman di belakangnya terlihat. */
  let gl = null;
  try {
    gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true })
      || canvas.getContext('experimental-webgl');
  } catch (err) {
    gl = null;
  }

  const VERTEX = `
    attribute vec2 position;
    void main() { gl_Position = vec4(position, 0., 1.); }`;

  /* lapis 1: gambar, emas penuh tulisan kecil berbaris; baris bergantian bergeser ke kiri dan ke kanan,
     tiap baris sedikit tergeser dari baris di atasnya supaya tulisan tidak berjejer lurus ke bawah */
  const PICTURE = `
    precision highp float;
    uniform vec2 res;
    uniform float dpr;
    uniform float time;
    uniform vec3 ground;
    uniform sampler2D tile;
    uniform vec2 tileSize;
    uniform float drift;
    uniform float rowsIn;
    void main() {
      vec2 uv = gl_FragCoord.xy / (res * dpr);
      vec2 p = vec2(uv.x, 1. - uv.y) * res;
      float ri = floor(p.y / tileSize.y);
      float v = fract(p.y / tileSize.y);
      float dir = mod(ri, 2.) < 1. ? 1. : -1.;
      float shift = time * drift * dir + ri * tileSize.x * 0.37;
      /* teksturnya premultiplied: over adalah ground * (1 - a) + rgb */
      vec4 t = texture2D(tile, vec2(fract((p.x + shift) / tileSize.x), v)) * rowsIn;
      gl_FragColor = vec4(ground * (1. - t.a) + t.rgb, 1.);
    }`;

  /* lapis 2: kaca */
  const GLASS = `
    precision highp float;
    uniform vec2 res;
    uniform float dpr;
    uniform sampler2D picture;
    uniform vec2 centre;
    uniform vec2 size;
    uniform float bend;
    uniform float bevel;
    uniform float zoom;
    uniform float prism;
    uniform float frost;
    uniform vec2 light;
    uniform float show;
    uniform sampler2D logo;
    uniform vec2 logoSize;
    uniform float logoAlpha;
    uniform vec3 tint;
    uniform float tintK;

    /* tekstur gambar, dibaca di posisi dalam piksel CSS dari kiri atas panel */
    vec3 under(vec2 p) {
      vec2 uv = clamp(vec2(p.x, res.y - p.y) / res, vec2(0.001), vec2(0.999));
      return texture2D(picture, uv).rgb;
    }
    float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

    void main() {
      vec2 p = vec2(gl_FragCoord.x, res.y * dpr - gl_FragCoord.y) / dpr;
      vec2 q = p - centre;
      float aa = 0.75 / dpr;

      /* pil sebagai jarak: ruas garis dengan jari-jari, jadi bisa sepanjang apa pun */
      float r = min(size.x, size.y);
      vec2 seg = size - r;
      vec2 k = q - clamp(q, -seg, seg);
      float len = length(k);
      float sd = len - r;
      vec2 n = len > 0.0001 ? k / len : vec2(0., -1.);

      /* bayangan lembut yang dijatuhkan kaca, sedikit di bawahnya */
      vec2 qs = q - vec2(0., 10.);
      float ds = length(qs - clamp(qs, -seg, seg)) - r;
      float shadow = (1. - smoothstep(-r * 0.4, r * 0.85, ds)) * show;
      float inside = (1. - smoothstep(-aa, aa, sd)) * show;
      vec3 glass = vec3(0.);

      if (inside > 0.) {
        float d = max(-sd, 0.);
        float B = min(bevel, r);
        float s = 1. - clamp(d / B, 0., 1.);
        /* lengkung tepi: 0 di tempat bagian tengah datar mulai, 1 di tepi, makin curam ke arah tepi */
        float m = 1. - sqrt(max(1. - s * s, 0.));
        vec2 reach = n * m * bend;
        vec2 base = centre + q * (1. - zoom);
        /* tiga bacaan, satu per kanal: merah paling sedikit membelok, biru paling banyak */
        vec3 g = vec3(
          under(base + reach * (1. - prism)).r,
          under(base + reach).g,
          under(base + reach * (1. + prism)).b);
        vec3 f = under(base + reach + vec2(frost, frost)) + under(base + reach - vec2(frost, frost));
        g = mix(g, f * 0.5, 0.4);
        /* kaca mengangkat warna sedikit, dan membuatnya lebih hidup */
        float y = luma(g);
        g = mix(vec3(y), g, 1.18);
        g = mix(g, vec3(1.), 0.07);
        g = mix(g, tint * (0.38 + y * 0.8), tintK * 0.34);
        /* tepi: garis tipis terang di sekelilingnya, sorot di sisi yang menghadap cahaya, lebih lemah di seberangnya */
        float rim = pow(s, 1.5);
        float facing = max(dot(n, light), 0.);
        float away = max(dot(n, -light), 0.);
        g += vec3(1.) * (pow(facing, 4.) * rim * 0.55 + pow(away, 6.) * rim * 0.2);
        /* garis kilap: rambut terang tepat di dalam tepi, terkuat di sisi yang menghadap cahaya */
        float hair = smoothstep(0.4, 1.3, d) * (1. - smoothstep(1.3, 3.2, d));
        g += vec3(1.) * hair * (0.12 + 0.85 * pow(facing, 3.) + 0.3 * pow(away, 4.));
        g += vec3(1.) * (1. - smoothstep(0., 0.9, d)) * 0.18;
        g *= 1. - 0.07 * smoothstep(0.35, 0.9, s) * (1. - facing);

        /* logo, dalam warna aslinya, terpasang di tengah kaca (tekstur premultiplied) */
        vec2 lu = q / logoSize + 0.5;
        vec4 l = texture2D(logo, clamp(lu, 0., 1.)) * step(0., lu.x) * step(lu.x, 1.) * step(0., lu.y) * step(lu.y, 1.);
        g = g * (1. - l.a * logoAlpha) + l.rgb * logoAlpha;

        glass = g;
      }
      /* keluaran premultiplied: kaca di atas bayangan cokelat tipis; di luar keduanya, bening */
      float sa = shadow * 0.30;
      gl_FragColor = vec4(glass * inside + vec3(0.35, 0.22, 0.12) * sa * (1. - inside), inside + sa * (1. - inside));
    }`;

  function compile(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function link(fragment) {
    const pr = gl.createProgram();
    gl.attachShader(pr, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, fragment));
    gl.bindAttribLocation(pr, 0, 'position');
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const name = gl.getActiveUniform(pr, i).name;
      u[name] = gl.getUniformLocation(pr, name);
    }
    return { pr, u };
  }
  function texture() {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function upload(t, source) {
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  }
  /* sebuah tekstur untuk digambari */
  function target(w, h) {
    const t = texture();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    const fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return { t, fb, w, h };
  }
  function free(x) {
    if (!x) return;
    gl.deleteTexture(x.t);
    gl.deleteFramebuffer(x.fb);
  }

  let P = {};
  let tex = {};
  let pictureFb = null;
  if (gl) {
    try {
      P = { picture: link(PICTURE), glass: link(GLASS) };
      /* satu segitiga yang lebih besar dari layar menutupi semuanya */
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      /* semua yang dilukis di kanvas naik dalam bentuk premultiplied */
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      tex = { tile: texture(), logo: texture() };
    } catch (err) {
      /* shader gagal dibuat: pakai tombol cadangan tanpa WebGL */
      console.warn('glass-button: WebGL tidak bisa dipakai, memakai tampilan cadangan.', err);
      gl = null;
    }
  }
  if (!gl) document.documentElement.classList.add('no-gl');

  /* ---------------------------------------------------------------- tulisan pada gambar, dilukis sekali */
  const tile = { w: 100 };
  /* satu baris tulisan yang bisa diulang tanpa sambungan: tulisan, lalu sebuah titik kecil, lalu tulisan lagi.
     Dilukis seukuran tampilnya, supaya tetap tajam tanpa mipmap. */
  function paintTile() {
    if (!gl) return;
    const family = '"DM Sans", system-ui, sans-serif';
    const font = `700 ${FONT_PX}px ${family}`;
    const m = document.createElement('canvas').getContext('2d');
    m.font = font;
    const tw = m.measureText(TEXT).width;
    const pad = 2;                       /* tepi tekstur dibiarkan bening */
    const gap = FONT_PX * 1.2;
    const dot = FONT_PX * 0.16;
    const w = pad + tw + gap + dot * 2 + gap - pad;
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * DPR));
    c.height = Math.max(1, Math.round(ROW_H * DPR));
    const x = c.getContext('2d');
    x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.font = font;
    x.fillStyle = css('--glass-type') || '#4b1120';
    x.textBaseline = 'middle';
    x.fillText(TEXT, pad, ROW_H / 2 + 0.5);
    x.beginPath();
    x.arc(pad + tw + gap + dot, ROW_H / 2 + 0.5, dot, 0, Math.PI * 2);
    x.fill();
    upload(tex.tile, c);
    /* periode sesuai piksel yang sungguh dilukis, supaya sambungannya tepat */
    tile.w = c.width / DPR;
  }

  /* ---------------------------------------------------------------- logo, dilukis seukuran tampilnya */
  const logoImg = new Image();
  let logoOK = false;
  const logoCanvas = document.createElement('canvas');
  const lc = logoCanvas.getContext('2d');
  function paintLogo() {
    if (!gl || !logoOK) return;
    /* dua piksel ruang kosong di tiap sisi, supaya tepi tekstur tak pernah menyeret warna logo */
    const s = Math.round((LOGO + 4) * DPR);
    const pad = Math.round(2 * DPR);
    logoCanvas.width = s;
    logoCanvas.height = s;
    lc.clearRect(0, 0, s, s);
    lc.imageSmoothingEnabled = true;
    lc.imageSmoothingQuality = 'high';
    lc.drawImage(logoImg, pad, pad, s - pad * 2, s - pad * 2);
    upload(tex.logo, logoCanvas);
  }
  logoImg.onload = () => {
    logoOK = true;
    paintLogo();
  };
  logoImg.src = LOGO_SRC;

  /* ---------------------------------------------------------------- ukuran */
  /* di mana tengah panel di layar */
  function where() {
    const r = slot.getBoundingClientRect();
    centre.x = r.left + r.width / 2;
    centre.y = r.top + r.height / 2;
  }
  function measure() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    const small = innerWidth < 640;
    H = small ? 68 : 76;
    REST_W = small ? 132 : 150;
    LOGO = Math.round(H * 0.7);
    /* area gambar selebar yang dikatakan CSS, setinggi PANEL_H */
    PW = slot.offsetWidth;
    PH = PANEL_H;
    slot.style.height = `${PH}px`;
    if (gl) {
      canvas.width = Math.round(PW * DPR);
      canvas.height = Math.round(PH * DPR);
      free(pictureFb);
      pictureFb = target(canvas.width, canvas.height);
    }
    where();
    paintLogo();
  }

  /* ---------------------------------------------------------------- pegas, tiap bingkai */
  function targets() {
    const lift = hover && !pressed && !entering && !REDUCED ? 1.04 : 1;
    const squash = pressed && !REDUCED;
    /* diklik: pil melebar sebesar WIDEN (50%) dan tetap lebar sampai halaman berganti */
    const w = entering ? REST_W * WIDEN : REST_W;
    g.w.to = w * lift * (squash ? 1 + SQUISH * 0.5 : 1);
    g.h.to = H * lift * (squash ? 1 - SQUISH : 1);
    /* di bawah penunjuk, kaca sedikit condong ke arahnya, sedikit lebih banyak saat ditekan */
    if ((hover || pressed) && pointer && !REDUCED) {
      const k = pressed ? 0.16 : 0.08;
      g.ox.to = Math.max(-10, Math.min(10, (pointer.x - centre.x) * k));
      g.oy.to = Math.max(-6, Math.min(6, (pointer.y - centre.y) * k));
    } else {
      g.ox.to = 0;
      g.oy.to = 0;
    }
    g.thick.to = squash ? 1.35 : 1;
  }
  function step(dt) {
    const [K, D] = SPRING;
    Object.values(g).forEach((s) => {
      if (REDUCED) {
        s.x = s.to;
        s.v = 0;
        return;
      }
      s.v += (K * (s.to - s.x) - D * s.v) * dt;
      s.x += s.v * dt;
    });
  }

  /* cahaya: ke arah penunjuk bila ada, kalau tidak berayun pelan di kiri atas */
  function aimLight(dt) {
    let tx;
    let ty;
    if (pointer) {
      tx = pointer.x - (centre.x + g.ox.x) - 50;
      ty = pointer.y - (centre.y + g.oy.x) - 60;
    } else {
      const a = -2.2 + (REDUCED ? 0 : Math.sin(time * 0.4) * 0.7);
      tx = Math.cos(a);
      ty = Math.sin(a);
    }
    const l = Math.hypot(tx, ty) || 1;
    const k = REDUCED ? 1 : 1 - Math.pow(0.001, dt);
    light.x += (tx / l - light.x) * k;
    light.y += (ty / l - light.y) * k;
    const m = Math.hypot(light.x, light.y) || 1;
    light.x /= m;
    light.y /= m;
  }

  function render() {
    if (!gl || !pictureFb) return;
    const use = (prog) => {
      gl.useProgram(prog.pr);
      return {
        f: (n, a) => prog.u[n] && gl.uniform1f(prog.u[n], a),
        v2: (n, a, b) => prog.u[n] && gl.uniform2f(prog.u[n], a, b),
        v3: (n, c) => prog.u[n] && gl.uniform3f(prog.u[n], c[0], c[1], c[2]),
        t: (n, unit, t) => {
          if (!prog.u[n]) return;
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.uniform1i(prog.u[n], unit);
        },
      };
    };
    const cw = canvas.width;
    const ch = canvas.height;
    /* 1. gambar, seukuran panel */
    gl.bindFramebuffer(gl.FRAMEBUFFER, pictureFb.fb);
    gl.viewport(0, 0, cw, ch);
    let s = use(P.picture);
    s.v2('res', PW, PH);
    s.f('dpr', DPR);
    s.f('time', time);
    s.v3('ground', colours.ground);
    s.t('tile', 0, tex.tile);
    s.v2('tileSize', tile.w, ROW_H);
    s.f('drift', DRIFT);
    s.f('rowsIn', look.rows);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    /* kanvas dibersihkan jadi bening: gambar tadi hanya dibaca kaca, tidak ditampilkan */
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cw, ch);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    /* 2. kaca, di dalam persegi panjangnya (dengan ruang untuk bayangan dan condongnya); saat diam ia ada di tengah */
    const cx = PW / 2 + g.ox.x;
    const cy = PH / 2 + g.oy.x;
    const hw = Math.max(1, g.w.x / 2);
    const hh = Math.max(1, g.h.x / 2);
    /* bayangan menjangkau 0,85 jari-jari melewati tepi, 10 piksel lebih rendah: persegi panjang harus memuat semuanya */
    const m = Math.min(hw, hh) * 0.9 + 4;
    const x0 = Math.max(0, Math.floor((cx - hw - m) * DPR));
    const x1 = Math.min(cw, Math.ceil((cx + hw + m) * DPR));
    const y0 = Math.max(0, Math.floor((PH - (cy + hh + m + 12)) * DPR));
    const y1 = Math.min(ch, Math.ceil((PH - (cy - hh - m)) * DPR));
    if (x1 <= x0 || y1 <= y0 || look.show <= 0) return;
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(x0, y0, x1 - x0, y1 - y0);
    s = use(P.glass);
    s.v2('res', PW, PH);
    s.f('dpr', DPR);
    s.t('picture', 0, pictureFb.t);
    s.t('logo', 1, tex.logo);
    s.v2('centre', cx, cy);
    s.v2('size', hw, hh);
    s.f('bend', BEND * g.thick.x);
    s.f('bevel', BEVEL);
    s.f('zoom', ZOOM);
    s.f('prism', PRISM);
    s.f('frost', FROST);
    s.v2('light', light.x, light.y);
    s.f('show', look.show);
    /* logo ikut sedikit mengecil saat kaca pipih ditekan */
    const ls = (LOGO + 4) * Math.max(0.2, g.h.x / H);
    s.v2('logoSize', ls, ls);
    s.f('logoAlpha', look.show);
    s.v3('tint', colours.gold);
    s.f('tintK', look.tint * 0.6);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.SCISSOR_TEST);
  }

  /* tombol sungguhan mengikuti kaca: ukuran dan tempat yang sama, supaya cincin fokus dan sentuhan cocok dengannya */
  function follow() {
    btn.style.width = `${Math.max(1, g.w.x).toFixed(2)}px`;
    btn.style.height = `${Math.max(1, g.h.x).toFixed(2)}px`;
    btn.style.transform = `translate(calc(-50% + ${g.ox.x.toFixed(2)}px), calc(-50% + ${g.oy.x.toFixed(2)}px))`;
  }

  let last = null;
  let since = 0;
  let dropped = false;
  let finished = false;
  function frame(now) {
    if (finished) return;
    requestAnimationFrame(frame);
    const dt = last === null ? 1 / 60 : Math.min(1 / 30, Math.max(0, (now - last) / 1000));
    last = now;
    if (!REDUCED) time += dt;
    if (ready) {
      since += dt;
      targets();
      /* langkah kecil menjaga pegas yang kaku tetap tenang di laju bingkai berapa pun */
      const n = Math.ceil(dt / (1 / 240));
      for (let i = 0; i < n; i++) step(dt / n);
      const k = (rate) => (REDUCED ? 1 : 1 - Math.exp(-dt * rate));
      look.rows += (1 - look.rows) * k(3.2);
      if (since > 0.25) {
        if (!dropped) {
          dropped = true;
          if (!REDUCED) g.thick.v += 6;
        }
        look.show += (1 - look.show) * k(9);
      }
      look.tint += ((entering ? 1 : 0) - look.tint) * k(6);
      follow();
    }
    aimLight(dt);
    render();
    /* intro sudah menghilang: berhenti menggambar */
    if (entering && now - enterAt > 1500) finished = true;
  }

  /* ---------------------------------------------------------------- klik: melebar, lalu masuk */
  function goIn() {
    if (typeof window.enterStore === 'function') window.enterStore();
  }
  function enter() {
    if (entering) return;
    /* kaca belum sempat tampil (huruf masih dimuat): langsung masuk saja */
    if (!ready) {
      goIn();
      return;
    }
    entering = true;
    enterAt = performance.now();
    root.dataset.state = 'entering';
    btn.setAttribute('aria-disabled', 'true');
    /* kaca memercik sedikit: menebal sejenak, lalu tenang di pegasnya */
    if (!REDUCED) g.thick.v += 9;
    setTimeout(goIn, (REDUCED ? 0.25 : ENTER_AFTER) * 1000);
  }

  /* ---------------------------------------------------------------- tangan dan tombol */
  btn.dataset.glass = 'on';
  root.dataset.state = 'rest';
  btn.addEventListener('click', enter);
  btn.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') hover = true;
  });
  btn.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') hover = false;
    pressed = false;
  });
  btn.addEventListener('pointerdown', (e) => {
    pressed = true;
    pointer = { x: e.clientX, y: e.clientY };
  });
  addEventListener('pointerup', (e) => {
    /* dilepas: pegas melempar kaca melewati ukurannya, dan ia bergoyang */
    if (pressed && !REDUCED) g.h.v += 120;
    pressed = false;
    /* jari yang terangkat tidak meninggalkan penunjuk: cahaya kembali ke ayunan pelannya */
    if (e.pointerType !== 'mouse') pointer = null;
  });
  addEventListener('pointercancel', () => (pressed = false));
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' || pressed) pointer = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') pointer = null;
  });
  btn.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) pressed = true;
  });
  btn.addEventListener('keyup', () => {
    if (pressed && !REDUCED) g.h.v += 120;
    pressed = false;
  });
  btn.addEventListener('blur', () => (pressed = false));

  /* cara halaman dipakai: cincin fokus muncul untuk tombol keyboard, bukan setelah jari atau mouse */
  addEventListener('keydown', () => (document.documentElement.dataset.using = 'keys'), true);
  addEventListener('pointerdown', () => (document.documentElement.dataset.using = 'pointer'), true);
  addEventListener('resize', () => {
    measure();
    if (started) paintTile();
  });
  addEventListener('load', where);

  /* ---------------------------------------------------------------- ia masuk */
  readColours();
  measure();
  requestAnimationFrame(frame);
  /* huruf menunggu fontnya, tapi tidak selamanya */
  const fonts = document.fonts
    ? Promise.all([document.fonts.load('700 11px "DM Sans"')]).catch(() => {})
    : Promise.resolve();
  function start() {
    if (started) return;
    started = true;
    measure();
    paintTile();
    ready = true;
    targets();
    if (REDUCED || !gl) {
      Object.values(g).forEach((s) => (s.x = s.to));
      look.rows = 1;
      look.show = 1;
      return;
    }
    /* kaca jatuh kecil lalu membesar di pegasnya, bergoyang saat mendarat */
    g.w.x = g.w.to * 0.4;
    g.h.x = g.h.to * 0.4;
  }
  fonts.then(start);
  setTimeout(start, 2500);
})();

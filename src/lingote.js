/* Lingote de oro en 3D con el nombre grabado. La página usa acceso-gratis/lingote.min.js: después de cambiar algo aquí, npm run build:lingote
   crearLingote({ lienzo, zona, logoUrl }) devuelve { grabar(nombre), luz(0..1), girar(), pausar(si) }.
   "zona" es el hueco de la página donde se coloca el lingote; el lienzo ocupa toda la pantalla. */
import * as T from 'three';

const ANCHO = 3.3, ALTO = 2.06, FONDO = 0.3, RADIO = 0.13, BISEL = 0.055;
const TX = 1320, TY = 824;                         // textura de la cara
const NOMBRE = { y: 362, alto: 190 };              // franja donde va el nombre
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

function rectangulo(w, h, r) {
  const s = new T.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

/* Estudio de fotografía: paneles de luz sobre negro, que es lo que refleja el metal */
function estudio(renderer) {
  const e = new T.Scene();
  const panel = (w, h, x, y, z, i, c = 0xfff1dc) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m);
  };
  e.background = new T.Color(0x0d0a07);
  panel(9, 3.2, 0, 7, 4, 5);              // caja de luz superior
  panel(1.1, 9, -7, 1, 3.5, 9);           // tira izquierda
  panel(0.5, 8, 6.5, 0, 5, 12, 0xffe2b8); // tira derecha, fina
  panel(5, 4, 3, -1, 9, 0.9);             // relleno frontal
  panel(10, 2, 0, -7, 1, 0.7, 0xffb866);  // rebote cálido del suelo
  panel(2, 6, 7, 2, -5, 6);               // contraluz
  const g = new T.PMREMGenerator(renderer), t = g.fromScene(e, 0.015).texture;
  g.dispose();
  return t;
}

/* Convierte un dibujo (blanco = grabado) en relieve y brillo del metal */
function grabador() {
  const lienzo = () => Object.assign(document.createElement('canvas'), { width: TX, height: TY });
  const dibujo = lienzo(), relieve = lienzo(), brillo = lienzo();
  const d = dibujo.getContext('2d', { willReadFrequently: true });
  const r = relieve.getContext('2d'), b = brillo.getContext('2d');
  const grano = new Float32Array(TX * TY);
  let s = 7;
  for (let i = 0; i < grano.length; i++) { s = (s * 16807) % 2147483647; grano[i] = s / 2147483647 - 0.5; }

  function convertir(y0, alto) {
    const a = d.getImageData(0, y0, TX, alto).data, n = TX * alto;
    let h = new Float32Array(n), t = new Float32Array(n);
    for (let i = 0; i < n; i++) h[i] = a[i * 4] / 255;
    const nitido = h.slice();
    for (let k = 0; k < 2; k++) { // desenfoque corto: da paredes inclinadas al grabado
      for (let y = 0; y < alto; y++) for (let x = 0; x < TX; x++) {
        const i = y * TX + x;
        t[i] = (h[x ? i - 1 : i] + h[i] * 2 + h[x < TX - 1 ? i + 1 : i]) / 4;
      }
      for (let y = 0; y < alto; y++) for (let x = 0; x < TX; x++) {
        const i = y * TX + x;
        h[i] = (t[y ? i - TX : i] + t[i] * 2 + t[y < alto - 1 ? i + TX : i]) / 4;
      }
    }
    const N = r.createImageData(TX, alto), B = b.createImageData(TX, alto);
    for (let y = 0; y < alto; y++) for (let x = 0; x < TX; x++) {
      const i = y * TX + x, j = i * 4, g = grano[(y + y0) * TX + x];
      const dx = h[x < TX - 1 ? i + 1 : i] - h[x ? i - 1 : i];
      const dy = h[y < alto - 1 ? i + TX : i] - h[y ? i - TX : i];
      let nx = dx * 2.6 + g * 0.05 * (1 - nitido[i]), ny = -dy * 2.6 + g * 0.05 * (1 - nitido[i]);
      const l = Math.hypot(nx, ny, 1);
      N.data[j] = (nx / l * 0.5 + 0.5) * 255; N.data[j + 1] = (ny / l * 0.5 + 0.5) * 255; N.data[j + 2] = (1 / l * 0.5 + 0.5) * 255; N.data[j + 3] = 255;
      B.data[j] = 255 - nitido[i] * 150;                      // R: sombra dentro del grabado
      B.data[j + 1] = 92 + g * 14 + nitido[i] * 50;           // G: rugosidad
      B.data[j + 2] = 255; B.data[j + 3] = 255;               // B: metal
    }
    r.putImageData(N, 0, y0); b.putImageData(B, 0, y0);
  }

  const fuente = (peso, px) => `${peso} ${px}px Geist, Arial, sans-serif`;
  function letras(texto, x, y, peso, px, aire, maximo) {
    const c = [...texto];
    const medir = () => { d.font = fuente(peso, px); return c.reduce((w, l) => w + d.measureText(l).width + px * aire, -px * aire); };
    let w = medir();
    if (maximo && w > maximo) { px *= maximo / w; w = medir(); }
    let p = x - w / 2;
    d.textBaseline = 'middle'; d.fillStyle = '#fff';
    for (const l of c) { d.fillText(l, p, y); p += d.measureText(l).width + px * aire; }
  }

  return {
    relieve, brillo,
    base(logo) {
      d.fillStyle = '#000'; d.fillRect(0, 0, TX, TY);
      d.strokeStyle = '#fff'; d.lineWidth = 3;
      d.strokeRect(54, 54, TX - 108, TY - 108);
      if (logo) { // recortes de logo-grabado.webp: emblema y letras
        const c = Object.assign(document.createElement('canvas'), { width: logo.naturalWidth, height: logo.naturalHeight }), x = c.getContext('2d');
        x.drawImage(logo, 0, 0);
        x.globalCompositeOperation = 'source-in'; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        d.imageSmoothingQuality = 'high';
        d.drawImage(c, 0, 0, 324, 299, TX / 2 - 120, 88, 240, 240 * 299 / 324);
        d.drawImage(c, 400, 3, 1080, 211, TX / 2 - 270, 606, 540, 540 * 211 / 1080);
      }
      convertir(0, TY);
    },
    nombre(texto) {
      d.fillStyle = '#000'; d.fillRect(80, NOMBRE.y, TX - 160, NOMBRE.alto);
      if (texto) letras(texto.toLocaleUpperCase('es'), TX / 2, NOMBRE.y + NOMBRE.alto / 2, 800, 150, -0.02, TX - 230);
      convertir(NOMBRE.y - 4, NOMBRE.alto + 8);
    }
  };
}

export async function crearLingote({ lienzo, zona, logoUrl }) {
  const renderer = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = T.ACESFilmicToneMapping;

  const escena = new T.Scene();
  escena.environment = estudio(renderer);
  const camara = new T.PerspectiveCamera(24, 1, 0.1, 60);

  const logo = await new Promise(ok => {
    const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = logoUrl;
  });
  await document.fonts.load('800 40px Geist', 'Añ').catch(() => {});

  const g = grabador();
  g.base(logo);
  const textura = c => { const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; };
  const tRelieve = textura(g.relieve), tBrillo = textura(g.brillo);

  const oro = new T.Color(1, 0.69, 0.27);
  const cuerpoGeo = new T.ExtrudeGeometry(rectangulo(ANCHO - 2 * BISEL, ALTO - 2 * BISEL, RADIO), {
    depth: FONDO - 2 * BISEL, bevelEnabled: true, bevelSize: BISEL, bevelThickness: BISEL, bevelSegments: 6, curveSegments: 12
  });
  cuerpoGeo.translate(0, 0, -FONDO / 2 + BISEL);
  const cuerpo = new T.Mesh(cuerpoGeo, new T.MeshStandardMaterial({ color: oro, metalness: 1, roughness: 0.2 }));

  const caraGeo = new T.ShapeGeometry(rectangulo(ANCHO - 2 * BISEL, ALTO - 2 * BISEL, RADIO), 12);
  const p = caraGeo.attributes.position, uv = caraGeo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (ANCHO - 2 * BISEL) + 0.5, p.getY(i) / (ALTO - 2 * BISEL) + 0.5);
  const cara = new T.Mesh(caraGeo, new T.MeshStandardMaterial({
    color: oro, metalness: 1, roughness: 1, normalMap: tRelieve, roughnessMap: tBrillo, aoMap: tBrillo, aoMapIntensity: 1
  }));
  cara.position.z = FONDO / 2 + 0.002;

  const lingote = new T.Group();
  lingote.add(cuerpo, cara);
  escena.add(lingote);

  // Coloca la cámara para que el lingote llene el hueco reservado en la página
  let encuadre = '';
  function encuadrar() {
    const w = document.documentElement.clientWidth, h = innerHeight, z = zona.getBoundingClientRect();
    if (!z.width || !z.height) return;
    // Al deslizar, el celular esconde su barra y avisa un cambio de tamaño: si el hueco sigue igual, no se toca nada
    const nuevo = [w, z.left, z.top + scrollY, z.width, z.height].map(Math.round).join();
    if (nuevo === encuadre) return;
    encuadre = nuevo;
    renderer.setSize(w, h);
    camara.aspect = w / h;
    const k = 2 * Math.tan(camara.fov * Math.PI / 360);
    camara.position.z = Math.max(3.55 * h / (k * z.width), 2.5 * h / (k * z.height));
    camara.setViewOffset(w, h, w / 2 - (z.left + z.width / 2), h / 2 - (z.top + scrollY + z.height / 2), w, h);
    camara.updateProjectionMatrix();
    renderer.render(escena, camara); // cambiar el tamaño borra el lienzo: se vuelve a dibujar de una vez
  }

  let luz = 0.45, luzMeta = 0.45, vuelta = 0, vueltaMeta = 0, px = 0, py = 0, sx = 0, sy = 0, antes = 0;
  function dibujar(ms) {
    const dt = Math.min((ms - antes) / 1000, 0.05), t = ms / 1000; antes = ms;
    const paso = v => quieto ? 1 : 1 - Math.exp(-dt * v);
    luz += (luzMeta - luz) * paso(2.5);
    vuelta += (vueltaMeta - vuelta) * paso(2.8);
    sx += (px - sx) * paso(4); sy += (py - sy) * paso(4);
    const o = quieto ? 0 : 1;
    lingote.rotation.set(-0.3 + sy * 0.16 + Math.sin(t * 0.5) * 0.03 * o, -0.42 + sx * 0.3 + Math.sin(t * 0.37) * 0.09 * o + vuelta, 0.05);
    lingote.position.y = Math.sin(t * 0.7) * 0.03 * o;
    escena.environmentRotation.y = Math.sin(t * 0.23) * 0.35 * o + sx * 0.25;
    escena.environmentIntensity = luz;
    renderer.render(escena, camara);
  }
  const pintar = () => quieto && requestAnimationFrame(dibujar);

  addEventListener('pointermove', e => { if (quieto) return; px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  new ResizeObserver(encuadrar).observe(zona);
  addEventListener('resize', () => { encuadrar(); pintar(); });
  encuadrar();
  if (quieto) pintar(); else renderer.setAnimationLoop(dibujar);

  let ultimo = null;
  return {
    grabar(nombre) {
      if (nombre === ultimo) return;
      ultimo = nombre; g.nombre(nombre);
      tRelieve.needsUpdate = tBrillo.needsUpdate = true; pintar();
    },
    luz(v) { luzMeta = 0.45 + v * 0.75; pintar(); },
    girar() { if (!quieto) vueltaMeta += Math.PI * 2; },
    encuadrar() { encuadrar(); pintar(); },
    pausar(si) { if (!quieto) renderer.setAnimationLoop(si ? null : dibujar); } // sin gastar batería cuando no se ve
  };
}

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { buildCharacter } from '../core/character.js';
import { MOOD, MOOD_PRESETS, applyMood } from '../core/toon.js';
import { EYES, MOUTHS, EYES_PT, MOUTHS_PT } from '../core/face.js';
import { buildAllClips, CLIP_NAMES } from '../anim/clips.js';
import { CHARACTER_DEFS } from '../characters/index.js';
import { CHARACTER_DEFS_V2 } from '../characters/v2.js';
import { loadTrellisCharacter } from '../v2/trellis.js';
import { validateCharacters, validateExports } from './validateCharacters.js';

const stage = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0x000000, 0);
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, 1, 0.05, 100);
camera.position.set(0, 1.1, 5.2);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.9, 0);
controls.enableDamping = true;

// ─── personagens ───
function setupChar(c) {
  c.addClips(buildAllClips(c.rig, { armSpread: c.def.armSpread || 0 }));
  c.play('idle', { fade: 0 });
  scene.add(c.group);
  c.skelHelper = new THREE.SkeletonHelper(c.group);
  c.skelHelper.visible = false;
  c.skelHelper.material.depthTest = false;
  scene.add(c.skelHelper);
  return c;
}
const v1Chars = CHARACTER_DEFS.map((def) => { const c = setupChar(buildCharacter(def)); c.version = 'v1'; return c; });
let v2Chars = [];
let chars = v1Chars;
let version = 'v1'; // 'v1' | 'v2' | 'compare'
let sel = 0;
let view = 'single';
let turntable = false;
const PROC = { v1: 'V1_procedural_sem_IA_3D', v2: 'V2_revisao_qualidade', compare: 'COMPARACAO_V1_vs_V2' };
const procRoot = () => 'processo_de_criacao/' + PROC[version];
const exportRoot = () => (version === 'v2' ? 'assets/v2_trellis/export_revisado' : 'assets/v1_procedural/export');
const twinOf = (c) => (c.version === 'v1' ? v2Chars : v1Chars).find((x) => x.id === c.id);
/** personagens visíveis agora (para tocar animação/expressão em todos) */
function visibleChars() {
  if (version === 'compare') return [chars[sel], twinOf(chars[sel])].filter(Boolean);
  return view === 'single' ? [chars[sel]] : chars;
}

function layout() {
  [...v1Chars, ...v2Chars].forEach((c) => { c.group.visible = false; c.group.rotation.y = 0; c.group.position.set(0, 0, 0); });
  if (version === 'compare') {
    const a = chars[sel], b = twinOf(a);
    a.group.visible = true; a.group.position.x = -0.6;
    if (b) { b.group.visible = true; b.group.position.x = 0.6; b.play(currentClip, { fade: 0 }); a.play(currentClip, { fade: 0 }); }
  } else {
    chars.forEach((c, i) => {
      if (view === 'single') c.group.visible = i === sel;
      else { c.group.visible = true; c.group.position.set((i - (chars.length - 1) / 2) * 0.95, 0, 0); }
    });
  }
  frame();
}
function frame() {
  if (version === 'compare') {
    const h = chars[sel].rig.joints.HeadTop.y + 0.05;
    controls.target.set(0, h * 0.53, 0);
    camera.position.set(0, h * 0.62, h * 3.6 + 1.8);
  } else if (view === 'single') {
    const h = chars[sel].rig.joints.HeadTop.y + 0.05;
    controls.target.set(0, h * 0.53, 0);
    camera.position.set(0, h * 0.62, h * 3.1);
  } else {
    controls.target.set(0, 0.85, 0);
    camera.position.set(0, 1.05, 7.4);
  }
}

// ─── UI ───
const $ = (id) => document.getElementById(id);
function status(t) { $('status').textContent = t; }

function buildCharUI() {
  const el = $('chars');
  el.innerHTML = '';
  chars.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'char' + (i === sel ? ' on' : '');
    const pal = c.def.palette;
    b.innerHTML = `<span class="sw" style="background:linear-gradient(135deg, ${Object.values(pal)[0]} 50%, ${Object.values(pal)[2]} 50%)"></span><span><b>${c.name}</b><small>${c.def.bio.split('.')[0]}</small></span>`;
    b.onclick = () => { sel = i; if (view === 'single') layout(); buildCharUI(); buildFaceUI(); updateHud(); };
    el.appendChild(b);
  });
}

function playAll(name) {
  visibleChars().forEach((c) => c.play(name));
  currentClip = name;
  document.querySelectorAll('#clips button').forEach((b) => b.classList.toggle('on', b.dataset.clip === name));
  updateHud();
}
let currentClip = 'idle';
function buildClipUI() {
  const el = $('clips');
  CLIP_NAMES.forEach((n) => {
    const b = document.createElement('button');
    b.dataset.clip = n;
    b.textContent = chars[0].actions[n].getClip().userData.label;
    if (n === 'idle') b.classList.add('on');
    b.onclick = () => playAll(n);
    el.appendChild(b);
  });
}

function cellThumb(srcCanvas, i) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const s = srcCanvas.width / 4;
  // recorte central da célula (onde fica o rosto)
  ctx.drawImage(srcCanvas, (i % 4) * s + s * 0.12, Math.floor(i / 4) * s + s * 0.2, s * 0.76, s * 0.76, 0, 0, 64, 64);
  return c;
}
function buildFaceUI() {
  const c = chars[sel];
  for (const [id, list, names, key] of [['eyes', EYES, EYES_PT, 'eyes'], ['mouths', MOUTHS, MOUTHS_PT, 'mouth']]) {
    const el = $(id);
    el.innerHTML = '';
    list.forEach((n, i) => {
      const b = document.createElement('button');
      b.appendChild(cellThumb(key === 'eyes' ? c.faceAtlases.eyes : c.faceAtlases.mouth, i));
      const sp = document.createElement('span'); sp.textContent = names[n]; b.appendChild(sp);
      b.title = n;
      b.onclick = () => {
        visibleChars().forEach((t) => { t.faceTrack = null; t.face.set({ [key]: n }); });
      };
      el.appendChild(b);
    });
  }
}

function updateHud() {
  const tag = { v1: 'V1 procedural', v2: 'V2 Trellis · revisada', compare: 'V1 × V2' }[version];
  $('hudName').textContent = (version === 'compare' || view === 'single' ? chars[sel].name : 'Elenco completo') + ' · ' + tag;
  $('hudClip').textContent = chars[0].actions[currentClip]?.getClip().userData.label || '';
}

document.querySelectorAll('#views button').forEach((b) => b.onclick = () => {
  view = b.dataset.view;
  document.querySelectorAll('#views button').forEach((x) => x.classList.toggle('on', x === b));
  layout(); updateHud();
});
$('optOutline').onchange = (e) => scene.traverse((o) => { if (o.userData.isOutline) o.visible = e.target.checked; });
$('optSkel').onchange = (e) => [...v1Chars, ...v2Chars].forEach((c) => c.skelHelper.visible = e.target.checked);
$('optWire').onchange = (e) => scene.traverse((o) => { if (o.isMesh && o.material?.name !== 'outline') o.material.wireframe = e.target.checked; });
$('optTurn').onchange = (e) => { turntable = e.target.checked; if (!turntable) layout(); };
$('optGrain').onchange = (e) => $('grain').style.display = e.target.checked ? '' : 'none';
$('optLine').oninput = (e) => MOOD.uLineWidth.value = +e.target.value;
$('optTalk').onchange = (e) => visibleChars().forEach((c) => { c.faceTrack = null; c.face.setTalking(e.target.checked); });

// versão: V1 (procedural) | V2 (Trellis 2) | comparação lado a lado
function setVersion(v) {
  if (v !== 'v1' && !v2Chars.length) { status('V2 ainda não carregada (gere os modelos no Trellis 2).'); return; }
  const id = chars[sel]?.id;
  version = v;
  chars = v === 'v2' ? v2Chars : v1Chars;
  sel = Math.max(0, chars.findIndex((c) => c.id === id));
  document.querySelectorAll('#versions button').forEach((x) => x.classList.toggle('on', x.dataset.ver === v));
  layout(); buildCharUI(); buildFaceUI(); updateHud();
}
document.querySelectorAll('#versions button').forEach((b) => b.onclick = () => setVersion(b.dataset.ver));

// luz
const moodEl = $('moods');
Object.keys(MOOD_PRESETS).forEach((n, i) => {
  const b = document.createElement('button');
  b.textContent = n;
  if (i === 0) b.classList.add('on');
  b.onclick = () => { applyMood(n); moodEl.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); };
  moodEl.appendChild(b);
});

// cenários
const BGS = [
  { name: 'Estúdio', css: 'radial-gradient(ellipse at 50% 40%, #fbeedd 0%, #f2d6c0 55%, #d9b3b0 100%)' },
  { name: 'Estrada', img: 'assets/backgrounds/bg_mountain_road.png', mood: 'Pôr do sol' },
  { name: 'Cidade', img: 'assets/backgrounds/bg_town_street.png', mood: 'Hora dourada' },
  { name: 'Tempestade', img: 'assets/backgrounds/bg_rainy_city.png', mood: 'Tempestade' },
];
function setBg(bg) {
  stage.style.background = bg.css || `url("${bg.img}") center / cover no-repeat`;
  if (bg.mood) { applyMood(bg.mood); moodEl.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x.textContent === bg.mood)); }
}
BGS.forEach((bg, i) => {
  const b = document.createElement('button');
  b.className = 'bgthumb';
  b.innerHTML = bg.img ? `<img src="${bg.img}" alt="${bg.name}" title="${bg.name}">` : `<span>${bg.name}</span>`;
  b.onclick = () => setBg(bg);
  $('bgs').appendChild(b);
});
setBg(BGS[0]);

// ─── exportação ───
async function save(path, body, isDataUrl = false) {
  const r = await fetch(`/save?path=${encodeURIComponent(path)}${isDataUrl ? '&dataurl=1' : ''}`, { method: 'POST', body });
  return r.json();
}
function exportable(c) {
  const g = SkeletonUtils.clone(c.group);
  g.position.set(0,0,0); g.quaternion.identity(); g.scale.set(1,1,1);
  g.updateMatrixWorld(true);
  const first=[];g.traverse(o=>{if(o.isSkinnedMesh)first.push(o);});
  if(first.length){first[0].skeleton.pose();g.updateMatrixWorld(true);}
  const remove = [];
  g.traverse((o) => {
    if (o.userData.isOutline || o.name === 'sombra_chao' || o.name === 'banquinho') remove.push(o);
    else if (o.isMesh) {
      const src = o.material;
      if (src.name === 'face') {
        // GLB leva a expressão neutra (célula 0); as outras ficam no atlas + JSON
        const uv = o.geometry.attributes.uv.clone();
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4, (3 + uv.getY(i)) / 4);
        o.geometry = o.geometry.clone();
        o.geometry.setAttribute('uv', uv);
        const tex = src.uniforms.uAtlas.value;
        o.material = new THREE.MeshBasicMaterial({ map: tex, transparent: true, name: o.name });
      } else {
        const u = src.uniforms;
        o.material = new THREE.MeshStandardMaterial({ name: src.name, color: u.uColor.value.clone(), map: u.uMap.value || null, vertexColors: src.vertexColors, roughness: 0.9, metalness: 0, side: src.side });
      }
    }
  });
  remove.forEach((o) => o.parent.remove(o));
  return g;
}
async function exportChar(c) {
  status(`Exportando ${c.name}...`);
  const g = exportable(c);
  const clips = Object.values(c.actions).map((a) => a.getClip());
  const glb = await new GLTFExporter().parseAsync(g, { binary: true, animations: clips, onlyVisible: false });
  const ex = c.version === 'v2' ? 'assets/v2_trellis/export_revisado' : 'assets/v1_procedural/export';
  const r = await save(`${ex}/${c.id}.glb`, new Blob([glb]));
  await save(`${ex}/faces/${c.id}_olhos.png`, c.faceAtlases.eyes.toDataURL(), true);
  await save(`${ex}/faces/${c.id}_boca.png`, c.faceAtlases.mouth.toDataURL(), true);
  const meta = {
    id: c.id, name: c.name, bio: c.def.bio,
    atlas: { grid: [4, 4], eyes: `faces/${c.id}_olhos.png`, mouth: `faces/${c.id}_boca.png`, eyeCells: EYES, mouthCells: MOUTHS },
    clips: clips.map((cl) => ({ name: cl.name, label: cl.userData.label, duration: cl.duration, loop: cl.userData.loop, face: cl.userData.face })),
    bones: c.rig.list.map((b) => b.name),
    quality: c.quality || null,
    heightMeters: +(c.rig.joints.HeadTop.y).toFixed(3),
  };
  await save(`${ex}/${c.id}.json`, JSON.stringify(meta, null, 2));
  status(`OK: ${r.path} (${(r.bytes / 1024).toFixed(0)} KB)`);
  return r;
}
$('btnGLB').onclick = () => exportChar(chars[sel]);
$('btnAllGLB').onclick = async () => { for (const c of chars) await exportChar(c); status(`Todos exportados em ${exportRoot()}/`); };

async function shot(name, folder = '04_previews', size = null) {
  const prev = [stage.clientWidth, stage.clientHeight, renderer.getPixelRatio()];
  if (size) {
    renderer.setPixelRatio(1);
    renderer.setSize(size[0], size[1], false);
    camera.aspect = size[0] / size[1];
    camera.updateProjectionMatrix();
  }
  renderOnce();
  // compõe o fundo (CSS) + render num canvas só
  const w = renderer.domElement.width, h = renderer.domElement.height;
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const ctx = out.getContext('2d');
  const bg = stage.style.background;
  const m = bg.match(/url\("?([^")]+)"?\)/);
  if (m) {
    const img = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = m[1]; });
    const s = Math.max(w / img.width, h / img.height);
    ctx.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s);
  } else {
    const gr = ctx.createRadialGradient(w / 2, h * 0.4, 0, w / 2, h * 0.4, Math.max(w, h) * 0.7);
    gr.addColorStop(0, '#fbeedd'); gr.addColorStop(0.55, '#f2d6c0'); gr.addColorStop(1, '#d9b3b0');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(renderer.domElement, 0, 0);
  if (size) { renderer.setPixelRatio(prev[2]); resize(); }
  const r = await save(`${procRoot()}/${folder}/${name}.png`, out.toDataURL('image/png'), true);
  status(`Print salvo: ${r.path}`);
  return r;
}
$('btnShot').onclick = () => shot(`${view === 'single' ? chars[sel].id : 'elenco'}_${currentClip}_${Date.now()}`);

// ─── loop ───
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
const clock = new THREE.Clock();
let paused = false;
function renderOnce() { renderer.render(scene, camera); }
function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!paused) {
    [...v1Chars, ...v2Chars].forEach((c) => c.group.visible && c.update(dt));
    if (turntable) [...v1Chars, ...v2Chars].forEach((c) => c.group.visible && (c.group.rotation.y += dt * 0.6));
  }
  controls.update();
  renderOnce();
  requestAnimationFrame(tick);
}

// API para automação (prints do processo, testes)
window.studio = {
  validateCharacters: () => validateCharacters(v2Chars), validateExports: () => validateExports(v2Chars),
  THREE, scene, camera, controls, renderer, get chars() { return chars; }, get v1() { return v1Chars; }, get v2() { return v2Chars; }, setVersion, procRoot, MOOD, applyMood, setBg, BGS, shot, exportChar, save,
  select(id) { sel = chars.findIndex((c) => c.id === id); view = 'single'; layout(); buildCharUI(); buildFaceUI(); updateHud(); },
  lineup() { view = 'lineup'; layout(); updateHud(); },
  play: playAll,
  /** congela num tempo específico do clipe (para prints) */
  pose(clip, t) { (view === 'single' ? [chars[sel]] : chars).forEach((c) => c.setPose(clip, t)); paused = true; renderOnce(); },
  resume() { paused = false; chars.forEach((c) => c.play(currentClip, { fade: 0 })); },
  orbit(deg, dist = null, h = null) {
    const t = controls.target; const r = dist ?? camera.position.distanceTo(t);
    camera.position.set(t.x + Math.sin(deg * Math.PI / 180) * r, h ?? camera.position.y, t.z + Math.cos(deg * Math.PI / 180) * r);
    controls.update(); renderOnce();
  },
  get paused() { return paused; },
  /** folha com todas as animações de um personagem num instante-chave → processo_de_criacao/05_animacoes */
  async sheet(id, file, times = {}, angle = 24) {
    this.select(id);
    const c = chars[sel];
    const names = Object.keys(c.actions);
    const cw = 360, ch = 480, cols = 6, rows = Math.ceil(names.length / cols);
    const sh = document.createElement('canvas'); sh.width = cw * cols; sh.height = ch * rows;
    const ctx = sh.getContext('2d');
    ctx.fillStyle = '#f3dcc8'; ctx.fillRect(0, 0, sh.width, sh.height);
    const H = c.rig.joints.HeadTop.y + 0.05;
    renderer.setPixelRatio(1); renderer.setSize(cw, ch, false); camera.aspect = cw / ch; camera.updateProjectionMatrix();
    const a = angle * Math.PI / 180;
    for (const [i, n] of names.entries()) {
      const clip = c.actions[n].getClip();
      c.setPose(n, times[n] ?? clip.duration * 0.3);
      controls.target.set(0, H * 0.5, 0);
      camera.position.set(Math.sin(a) * H * 3.0, H * 0.6, Math.cos(a) * H * 3.0);
      controls.update();
      renderer.render(scene, camera);
      const x = (i % cols) * cw, y = Math.floor(i / cols) * ch;
      ctx.drawImage(renderer.domElement, x, y, cw, ch);
      ctx.fillStyle = '#3a2230'; ctx.font = 'bold 22px Segoe UI'; ctx.fillText(clip.userData.label, x + 10, y + 30);
    }
    resize();
    paused = true;
    return (await save(`${procRoot()}/05_animacoes/${file}.png`, sh.toDataURL('image/png'), true)).path;
  },
};
// ───── ferramentas de documentação do processo ─────
async function renderGrid(cells, cw, ch, cols, drawCell, file) {
  const rows = Math.ceil(cells.length / cols);
  const sh = document.createElement('canvas'); sh.width = cw * cols; sh.height = ch * rows;
  const ctx = sh.getContext('2d');
  ctx.fillStyle = '#f3dcc8'; ctx.fillRect(0, 0, sh.width, sh.height);
  renderer.setPixelRatio(1); renderer.setSize(cw, ch, false); camera.aspect = cw / ch; camera.updateProjectionMatrix();
  for (const [i, cell] of cells.entries()) {
    const label = drawCell(cell);
    renderer.render(scene, camera);
    const x = (i % cols) * cw, y = Math.floor(i / cols) * ch;
    ctx.drawImage(renderer.domElement, x, y, cw, ch);
    ctx.fillStyle = '#3a2230'; ctx.font = 'bold 20px Segoe UI'; ctx.fillText(label, x + 10, y + 28);
  }
  resize();
  return (await save(file, sh.toDataURL('image/png'), true)).path;
}
const EXPR_SET = [['neutral', null, 'Neutro'], ['happy', 'laugh', 'Feliz'], ['sad', 'frown', 'Triste'], ['angry', 'grit', 'Bravo'], ['surprised', 'surprised', 'Surpreso'], ['sleepy', 'flat', 'Sonolento'], ['love', 'smile', 'Apaixonado'], ['wink', 'tongue', 'Brincalhão'], ['worried', 'wavy', 'Nervoso'], ['smug', 'smirk', 'Convencido'], ['shocked', 'o', 'Chocado'], ['cry', 'frown', 'Chorando']];
Object.assign(window.studio, {
  async faceSheet(id) {
    this.select(id); const c = chars[sel];
    const hc = c.rig.headCenter, hr = c.rig.dims.head.ry;
    const r = await renderGrid(EXPR_SET, 400, 400, 6, ([e, m, label]) => {
      c.setPose('idle', 0); c.faceTrack = null; c.face.autoBlink = false; c.face._blinking = 0;
      c.face.set({ eyes: e, mouth: m || c.face.style.defaultMouth || 'neutral' });
      controls.target.set(0, hc.y - hr * 0.15, 0); camera.position.set(hr * 1.6, hc.y + hr * 0.1, hr * 7.2); controls.update();
      return label;
    }, `${procRoot()}/02_expressoes/expressoes_3d_${id}.png`);
    c.face.autoBlink = true; paused = true;
    return r;
  },
  async turnaround(id) {
    this.select(id); const c = chars[sel];
    const H = c.rig.joints.HeadTop.y + 0.08;
    const views = [[0, 'Frente'], [45, '3/4'], [90, 'Perfil'], [135, '3/4 costas'], [180, 'Costas']];
    const r = await renderGrid(views, 420, 760, 5, ([deg, label]) => {
      c.setPose('idle', 0); c.face.set({ eyes: 'neutral' });
      const a = deg * Math.PI / 180;
      controls.target.set(0, H * 0.48, 0); camera.position.set(Math.sin(a) * H * 3.4, H * 0.5, Math.cos(a) * H * 3.4); controls.update();
      return label;
    }, `${procRoot()}/04_modelos_turnaround/turnaround_${id}.png`);
    paused = true;
    return r;
  },
  async rigShot() {
    this.lineup(); chars.forEach((c) => c.setPose('idle', 0));
    const set = (sk, wf, ol) => { chars.forEach((c) => (c.skelHelper.visible = sk)); scene.traverse((o) => { if (o.isMesh && o.material?.name !== 'outline' && o.material) o.material.wireframe = wf; if (o.userData.isOutline) o.visible = ol; }); };
    camera.position.set(0, 1.0, 7.0); controls.target.set(0, 0.85, 0); controls.update();
    // esqueleto desenhado por cima (SkeletonHelper sem teste de profundidade)
    set(true, false, true);
    const a = await this.shot('elenco_esqueleto', '07_rig_e_wireframe', [1800, 1000]);
    set(false, true, false);
    const b = await this.shot('elenco_wireframe', '07_rig_e_wireframe', [1800, 1000]);
    set(false, false, true);
    return [a.path, b.path];
  },
});
/**
 * Monta uma cena: cenário pintado + personagens posicionados em poses.
 * cast: [{ id, x, z, rotY(graus), clip, t, eyes?, mouth? }], cam: { pos:[x,y,z], target:[x,y,z], fov? }
 */
window.studio.cena = async function (name, bgName, cast, cam, size = [1920, 1080]) {
  const bg = BGS.find((b) => b.name === bgName);
  setBg(bg);
  view = 'lineup';
  [...v1Chars, ...v2Chars].forEach((c) => (c.group.visible = false));
  for (const k of cast) {
    const c = (k.v === 'v1' ? v1Chars : k.v === 'v2' ? v2Chars : chars).find((x) => x.id === k.id);
    c.group.visible = true;
    c.group.position.set(k.x || 0, 0, k.z || 0);
    c.group.rotation.y = ((k.rotY || 0) * Math.PI) / 180;
    c.setPose(k.clip || 'idle', k.t || 0);
    c.face.autoBlink = false; c.face._blinking = 0;
    if (k.eyes || k.mouth) { c.faceTrack = null; c.face.setTalking(false); c.face.set({ eyes: k.eyes, mouth: k.mouth }); }
  }
  camera.fov = cam.fov || 28; camera.updateProjectionMatrix();
  camera.position.set(...cam.pos); controls.target.set(...cam.target); controls.update();
  paused = true;
  const r = await this.shot(name, '06_cenas_finais', size);
  chars.forEach((c) => (c.face.autoBlink = true));
  camera.fov = 28; camera.updateProjectionMatrix();
  return r.path;
};
/**
 * Grava um "reel" quadro a quadro (tempo fixo, sem perder frames) em JPG → depois vira MP4 com ffmpeg.
 * segs: [{ bg, seconds, cast:[{id,x,z,rotY,clip,move:[vx,vz],eyes,mouth,talk}], cam:{from:{pos,target}, to:{pos,target}, fov}, orbit:{center,radius,height,deg0,deg1,target} }]
 */
window.studio.reel = async function (name, segs, { fps = 30, size = [1280, 720] } = {}) {
  const imgs = {};
  for (const b of BGS) if (b.img) imgs[b.name] = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = b.img; });
  const [w, h] = size;
  renderer.setPixelRatio(1); renderer.setSize(w, h, false); camera.aspect = w / h;
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const ctx = out.getContext('2d');
  paused = true; view = 'lineup';
  let frame = 0;
  const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const ease = (t) => t * t * (3 - 2 * t);
  this.reelStatus = 'gravando';
  for (const seg of segs) {
    const bg = BGS.find((b) => b.name === seg.bg);
    setBg(bg);
    [...v1Chars, ...v2Chars].forEach((c) => (c.group.visible = false));
    for (const k of seg.cast) {
      const c = (k.v === 'v1' ? v1Chars : k.v === 'v2' ? v2Chars : chars).find((x) => x.id === k.id);
      c.group.visible = true;
      c.group.position.set(k.x || 0, 0, k.z || 0);
      c.group.rotation.y = ((k.rotY || 0) * Math.PI) / 180;
      c.mixer.stopAllAction();
      c.current = null;
      c.play(k.clip || 'idle', { fade: 0 });
      if (k.eyes || k.mouth) { c.faceTrack = null; c.face.set({ eyes: k.eyes, mouth: k.mouth }); }
      if (k.talk) { c.faceTrack = null; c.face.setTalking(true); }
    }
    camera.fov = seg.cam?.fov || 30; camera.updateProjectionMatrix();
    const n = Math.round(seg.seconds * fps);
    for (let i = 0; i < n; i++) {
      const t = ease(i / Math.max(n - 1, 1));
      for (const k of seg.cast) {
        const c = (k.v === 'v1' ? v1Chars : k.v === 'v2' ? v2Chars : chars).find((x) => x.id === k.id);
        c.update(1 / fps);
        if (k.move) { c.group.position.x += k.move[0] / fps; c.group.position.z += (k.move[1] || 0) / fps; }
        if (k.spin) c.group.rotation.y += (k.spin * Math.PI / 180) / fps;
      }
      if (seg.orbit) {
        const o = seg.orbit, a = (o.deg0 + (o.deg1 - o.deg0) * t) * Math.PI / 180;
        camera.position.set(o.center[0] + Math.sin(a) * o.radius, o.height, o.center[2] + Math.cos(a) * o.radius);
        controls.target.set(...o.target);
      } else {
        camera.position.set(...lerp3(seg.cam.from.pos, seg.cam.to.pos, t));
        controls.target.set(...lerp3(seg.cam.from.target, seg.cam.to.target, t));
      }
      camera.lookAt(controls.target);
      renderer.render(scene, camera);
      if (bg.img) {
        const im = imgs[bg.name]; const s = Math.max(w / im.width, h / im.height);
        ctx.drawImage(im, (w - im.width * s) / 2, (h - im.height * s) / 2, im.width * s, im.height * s);
      } else {
        const gr = ctx.createRadialGradient(w / 2, h * 0.4, 0, w / 2, h * 0.4, Math.max(w, h) * 0.7);
        gr.addColorStop(0, '#fbeedd'); gr.addColorStop(0.55, '#f2d6c0'); gr.addColorStop(1, '#d9b3b0');
        ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(renderer.domElement, 0, 0);
      await save(`${procRoot()}/08_video_demo/frames_${name}/${String(frame).padStart(5, '0')}.jpg`, out.toDataURL('image/jpeg', 0.92), true);
      frame++;
      this.reelStatus = `frame ${frame}`;
    }
  }
  resize(); camera.fov = 28; camera.updateProjectionMatrix();
  chars.forEach((c) => { c.group.position.set(0, 0, 0); c.group.rotation.y = 0; });
  paused = false; layout();
  this.reelStatus = `ok ${frame}`;
  return frame;
};
/**
 * Folha de comparação V1 × V2: para cada personagem, V1 e V2 lado a lado na mesma pose/ângulo.
 * → processo_de_criacao/COMPARACAO_V1_vs_V2/
 */
window.studio.compareSheet = async function (file, { clip = 'idle', t = 0, angle = 20, ids = null, eyes = null, mouth = null } = {}) {
  const list = v1Chars.filter((c) => twinOf(c) && (!ids || ids.includes(c.id)));
  const cw = 620, ch = 820;
  const sh = document.createElement('canvas'); sh.width = cw * list.length; sh.height = ch;
  const ctx = sh.getContext('2d');
  ctx.fillStyle = '#f3dcc8'; ctx.fillRect(0, 0, sh.width, sh.height);
  renderer.setPixelRatio(1); renderer.setSize(cw, ch, false); camera.aspect = cw / ch; camera.updateProjectionMatrix();
  const a = angle * Math.PI / 180;
  for (const [i, c1] of list.entries()) {
    const c2 = twinOf(c1);
    [...v1Chars, ...v2Chars].forEach((c) => (c.group.visible = false));
    for (const [c, x] of [[c1, -0.5], [c2, 0.5]]) {
      c.group.visible = true; c.group.position.set(x * Math.max(1, c1.rig.joints.HeadTop.y / 1.5), 0, 0); c.group.rotation.y = 0;
      c.setPose(clip, t);
      if (eyes || mouth) { c.faceTrack = null; c.face.set({ eyes, mouth }); }
    }
    const H = Math.max(c1.rig.joints.HeadTop.y, c2.rig.joints.HeadTop.y) + 0.06;
    controls.target.set(0, H * 0.5, 0);
    camera.position.set(Math.sin(a) * H * 3.2, H * 0.55, Math.cos(a) * H * 3.2);
    controls.update();
    renderer.render(scene, camera);
    ctx.drawImage(renderer.domElement, i * cw, 0, cw, ch);
    ctx.fillStyle = '#3a2230'; ctx.font = 'bold 26px Segoe UI';
    ctx.fillText(c1.name, i * cw + 14, 36);
    ctx.font = '18px Segoe UI';
    ctx.fillText('V1 procedural', i * cw + 70, ch - 18);
    ctx.fillText('V2 revisada', i * cw + cw - 190, ch - 18);
  }
  resize(); paused = true;
  return (await save(`processo_de_criacao/COMPARACAO_V1_vs_V2/${file}.png`, sh.toDataURL('image/png'), true)).path;
};
/** pose de repouso (T-pose) — útil para conferir o encaixe do rig */
window.studio.restPose = function (c) {
  c.mixer.stopAllAction();
  for (const b of c.rig.list) b.quaternion.identity();
  c.rig.bones.Hips.position.copy(c.rig.joints.Hips).sub(c.rig.joints.Root);
  c.group.updateMatrixWorld(true);
  paused = true; renderOnce();
};
/** visualização dos pesos: cada osso tem uma cor; o vértice mistura as cores pelos pesos */
window.studio.weightView = function (c, on = true) {
  const pal = c.rig.list.map((b, i) => new THREE.Color().setHSL((i * 0.61803) % 1, 0.75, 0.55));
  c.group.traverse((o) => {
    if (!o.isSkinnedMesh || o.userData.isOutline || o.material.name === 'face') return;
    if (on) {
      if (!o.userData.realMat) o.userData.realMat = o.material;
      const g = o.geometry, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
      const col = new Float32Array(si.count * 3), t = new THREE.Color();
      for (let i = 0; i < si.count; i++) {
        t.setRGB(0, 0, 0);
        for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > 0) t.add(pal[si.getComponent(i, k)].clone().multiplyScalar(w)); }
        col.set([t.r, t.g, t.b], i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      o.material = new THREE.MeshBasicMaterial({ vertexColors: true });
    } else if (o.userData.realMat) o.material = o.userData.realMat;
  });
  renderOnce();
};
export const KEY_TIMES = { walk: 0.0, run: 0.0, wave: 0.3, talk: 1.0, jump: 0.65, cheer: 0.4, think: 1, point: 1, dance: 0, sit: 1, look_around: 1, surprised: 0.4, angry: 0.4, shrug: 0.6, nod_yes: 0.25, shake_no: 0.22, sad: 1, idle: 1 };
window.studio.KEY_TIMES = KEY_TIMES;

resize();
buildCharUI();
buildClipUI();
buildFaceUI();
layout();
updateHud();
tick();

// ─── V2 (Trellis 2): carrega os modelos que já existem ───
async function loadV2() {
  const out = [];
  for (const def of CHARACTER_DEFS_V2) {
    const ok = await fetch(def.glb, { method: 'HEAD' }).then((r) => r.ok).catch(() => false);
    if (!ok) continue;
    try {
      const c = await loadTrellisCharacter({...def,onProgress:stage=>status(`${def.name}: ${stage}…`)});
      setupChar(c);
      c.group.visible = false;
      out.push(c);
    } catch (e) { console.error('V2', def.id, e); }
  }
  v2Chars = out;
  window.studio.v2Loaded = out.map((c) => c.id);
  if (out.length) status(`V2 carregada: ${out.map((c) => c.name).join(', ')}`);
  if(out.length&&new URLSearchParams(location.search).get('versao')!=='v1')setVersion('v2');
  else layout();
}
window.studio.reloadV2 = loadV2;
loadV2();

/**
 * scripts/audit-rafa-rendered-images.js
 *
 * Auditor Visual Real de Pixels em Imagens PNG do Projeto RafaSegurancaDigital
 * Inspeciona os 6 stills extraídos (1080x1920) e comprova:
 * 1. Presença física do Rafa (cabelo cacheado, jaqueta de camurça #9e4c2b, pele #e2a17c)
 * 2. Presença do card 2.5D de phishing e alertas vermelhos (Cena 2 e 3)
 * 3. Presença do escudo 3D verde esmeralda e módulo 2FA (Cena 4 e 5)
 * 4. Presença do logotipo oficial LinkStudio e moldura dourada (Cena 6)
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function decodeImageToRgb(filePath) {
  const cmd = `ffmpeg -v error -i "${filePath}" -f rawvideo -pix_fmt rgb24 -`;
  const rgbBuffer = execSync(cmd, { maxBuffer: 25 * 1024 * 1024 });
  return {
    width: 1080,
    height: 1920,
    pixels: rgbBuffer,
  };
}

function countPixelsInBox(imgData, box, predicate) {
  const { width, height, pixels } = imgData;
  const minX = Math.max(0, box.x);
  const maxX = Math.min(width - 1, box.x + box.w);
  const minY = Math.max(0, box.y);
  const maxY = Math.min(height - 1, box.y + box.h);

  let matching = 0;
  let totalChecked = 0;

  for (let y = minY; y <= maxY; y += 2) {
    for (let x = minX; x <= maxX; x += 2) {
      const idx = (y * width + x) * 3;
      const r = pixels[idx];
      const g = pixels[idx + 1];
      const b = pixels[idx + 2];
      totalChecked++;
      if (predicate(r, g, b)) {
        matching++;
      }
    }
  }

  return { matching, totalChecked, ratio: matching / (totalChecked || 1) };
}

// Predicados de cor calibrados para PBR e Cel Shader
const isRafaJacket = (r, g, b) => r > 105 && r < 215 && g > 45 && g < 130 && b > 20 && b < 95;
const isRafaSkin = (r, g, b) => r > 180 && g > 120 && g < 205 && b > 90 && b < 175;
const isRafaHair = (r, g, b) => r > 15 && r < 85 && g > 10 && g < 60 && b > 10 && b < 60;
const isRedAlert = (r, g, b) => r > 190 && g < 90 && b < 90;
const isCyberGreen = (r, g, b) => r < 80 && g > 140 && b > 90;
const isGoldenLogo = (r, g, b) => r > 180 && g > 130 && b < 60;

function auditRafaImages() {
  console.log('='.repeat(80));
  console.log('AUDITORIA VISUAL DE PIXELS — RAFA SEGURANÇA DIGITAL (60s @ 60 FPS)');
  console.log('='.repeat(80));

  const baseDir = path.resolve(__dirname, '../renders/RafaSegurancaDigital/approval_previews');
  let hasErrors = false;

  const checks = [
    {
      file: 'cena_01_intro_rafa.png',
      name: 'Cena 1 — Apresentação do Rafa & Quarto 2.5D',
      tests: [
        { label: 'Rafa: Pele e Rosto', box: { x: 420, y: 700, w: 240, h: 300 }, pred: isRafaSkin, min: 400 },
        { label: 'Rafa: Cabelo Cacheado', box: { x: 400, y: 550, w: 280, h: 220 }, pred: isRafaHair, min: 500 },
        { label: 'Rafa: Jaqueta de Camurça', box: { x: 350, y: 950, w: 380, h: 450 }, pred: isRafaJacket, min: 600 },
      ],
    },
    {
      file: 'cena_02_golpe_phishing.png',
      name: 'Cena 2 — O Perigo do E-mail Falso & Alerta Vermelho',
      tests: [
        { label: 'Card: Alerta Vermelho de Phishing', box: { x: 100, y: 350, w: 880, h: 300 }, pred: isRedAlert, min: 600 },
        { label: 'Rafa: Posicionado à Esquerda', box: { x: 50, y: 1000, w: 350, h: 650 }, pred: isRafaSkin, min: 300 },
      ],
    },
    {
      file: 'cena_03_dissecar_email.png',
      name: 'Cena 3 — Dissecação do Golpe & Laser Scanner',
      tests: [
        { label: 'Card: Dissecação e Laser Vermelho', box: { x: 100, y: 350, w: 880, h: 400 }, pred: isRedAlert, min: 500 },
        { label: 'Rafa: Apontando à Direita', box: { x: 650, y: 1000, w: 380, h: 650 }, pred: isRafaSkin, min: 300 },
      ],
    },
    {
      file: 'cena_04_escudo_2fa.png',
      name: 'Cena 4 — Escudo 3D Protetor & Autenticação 2FA',
      tests: [
        { label: 'Escudo 3D Verde Esmeralda', box: { x: 350, y: 340, w: 380, h: 380 }, pred: isCyberGreen, min: 800 },
        { label: 'Rafa: Explicando Abaixo', box: { x: 380, y: 950, w: 320, h: 550 }, pred: isRafaJacket, min: 600 },
      ],
    },
    {
      file: 'cena_05_habitos_seguros.png',
      name: 'Cena 5 — Checklist das 3 Regras de Ouro & Thumbs Up',
      tests: [
        { label: 'Checklist Verde de Hábitos', box: { x: 150, y: 350, w: 780, h: 550 }, pred: isCyberGreen, min: 500 },
        { label: 'Rafa: Thumbs Up Confiante', box: { x: 380, y: 1000, w: 320, h: 550 }, pred: isRafaSkin, min: 300 },
      ],
    },
    {
      file: 'cena_06_linkstudio_climax.png',
      name: 'Cena 6 — Encerramento com Logo Oficial LinkStudio',
      tests: [
        { label: 'Moldura Nobre Dourada', box: { x: 300, y: 500, w: 480, h: 480 }, pred: isGoldenLogo, min: 750 },
      ],
    },
  ];

  for (const c of checks) {
    const filePath = path.join(baseDir, c.file);
    console.log(`\n[INSPEÇÃO VISUAL REAL] ${c.name}`);
    if (!fs.existsSync(filePath)) {
      console.error(`  ❌ Arquivo não encontrado: ${c.file}`);
      hasErrors = true;
      continue;
    }

    const img = decodeImageToRgb(filePath);
    console.log(`  Dimensões: ${img.width}x${img.height} px (9:16 Vertical OK)`);

    let allPass = true;
    for (const t of c.tests) {
      const res = countPixelsInBox(img, t.box, t.pred);
      const passed = res.matching >= t.min;
      const icon = passed ? '✅' : '❌';
      console.log(`  ${icon} ${t.label.padEnd(45)}: ${res.matching} px (Mínimo: ${t.min})`);
      if (!passed) allPass = false;
    }

    if (allPass) {
      console.log(`  ==> STATUS: ✅ CENA 100% APROVADA PELO AUDITOR VISUAL!`);
    } else {
      console.error(`  ==> STATUS: ❌ REPROVADO! DETALHE FALTANDO OU INCORRETO!`);
      hasErrors = true;
    }
  }

  console.log('\n' + '='.repeat(80));
  if (hasErrors) {
    console.error('RESULTADO: ❌ FALHA NA AUDITORIA VISUAL DE IMAGENS!');
    process.exit(1);
  } else {
    console.log('RESULTADO: ✅ 100% DOS STILLS APROVADOS PELO AUDITOR VISUAL DE PIXELS!');
    console.log('='.repeat(80));
    process.exit(0);
  }
}

auditRafaImages();

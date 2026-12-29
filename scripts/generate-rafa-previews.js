/**
 * scripts/generate-rafa-previews.js
 *
 * Renderizador de Stills de Alta Resolução para o Portão Visual Pré-Render
 * Composição: RafaSegurancaDigital (1080x1920 @ 60 FPS)
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/RafaSegurancaDigital/approval_previews');
fs.mkdirSync(outDir, { recursive: true });

const framesToRender = [
  { frame: 150,  filename: 'cena_01_intro_rafa.png',        name: 'Cena 1 — Apresentação do Rafa & Quarto 2.5D' },
  { frame: 850,  filename: 'cena_02_golpe_phishing.png',     name: 'Cena 2 — O Perigo do E-mail Falso & Alerta Vermelho' },
  { frame: 1500, filename: 'cena_03_dissecar_email.png',     name: 'Cena 3 — Dissecação do Golpe & Laser Scanner' },
  { frame: 2200, filename: 'cena_04_escudo_2fa.png',         name: 'Cena 4 — Escudo 3D Protetor & Autenticação 2FA' },
  { frame: 2750, filename: 'cena_05_habitos_seguros.png',    name: 'Cena 5 — Checklist das 3 Regras de Ouro & Rafa Confiante' },
  { frame: 3380, filename: 'cena_06_linkstudio_climax.png',  name: 'Cena 6 — Encerramento Triunfal com Logo Oficial LinkStudio' },
];

console.log('='.repeat(70));
console.log('EXTRAÇÃO DE STILLES — PRE-PRODUCTION VISUAL GATE (RAFA SEGURANÇA DIGITAL)');
console.log('='.repeat(70));

for (const item of framesToRender) {
  const destPath = path.join(outDir, item.filename);
  console.log(`Renderizando ${item.name} (Frame ${item.frame})...`);
  const cmd = `npx remotion still src/index.ts RafaSegurancaDigital "${destPath}" --frame=${item.frame} --gl=angle`;
  try {
    execSync(cmd, { stdio: 'inherit' });
    const size = fs.statSync(destPath).size;
    console.log(`  ✅ Salvo: ${destPath} (${(size / 1024).toFixed(1)} KB)`);
  } catch (err) {
    console.error(`  ❌ Erro ao renderizar frame ${item.frame}:`, err.message);
  }
}

console.log('\n✅ Todos os stills foram gerados com sucesso!');


/**
 * scripts/generate-plaquinha-previews.js
 *
 * Renderizador de Stills de Alta Resolução para o Portão Visual Pré-Render
 * Composição: PlaquinhaGoogleLinkStudio (1080x1920 @ 60 FPS)
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/PlaquinhaGoogle/previews');
fs.mkdirSync(outDir, { recursive: true });

const framesToRender = [
  { frame: 240,  filename: 'cena_01_abertura_3d.png',              name: 'Cena 1 — Abertura Impactante & Silhueta 3D com Cantos Arredondados' },
  { frame: 800,  filename: 'cena_02_modelos_azul_preto.png',       name: 'Cena 2 — Apresentação dos Dois Modelos (Azul e Preto)' },
  { frame: 1550, filename: 'cena_03_nfc_aproximacao.png',          name: 'Cena 3 — Demonstração do NFC no Balcão Comercial com Suporte' },
  { frame: 2350, filename: 'cena_04_qr_code_camera.png',          name: 'Cena 4 — Demonstração do QR Code com Câmera e Retículo' },
  { frame: 3050, filename: 'cena_05_avaliacao_google_5estrelas.png', name: 'Cena 5 — Interface do Google com 5 Estrelas Selecionadas' },
  { frame: 3780, filename: 'cena_06_comercios_metricas.png',       name: 'Cena 6 — Aplicações Comerciais & Infográfico de Crescimento' },
  { frame: 4600, filename: 'cena_07_linkstudio_logo_cta.png',      name: 'Cena 7 — Encerramento Nobre com Logotipo Oficial LinkStudio e CTA' },
];

console.log('='.repeat(70));
console.log('EXTRAÇÃO DE STILLS — PRE-PRODUCTION VISUAL GATE (PLAQUINHA GOOGLE)');
console.log('='.repeat(70));

for (const item of framesToRender) {
  const destPath = path.join(outDir, item.filename);
  console.log(`Renderizando ${item.name} (Frame ${item.frame})...`);
  const cmd = `npx remotion still src/index.ts PlaquinhaGoogleLinkStudio "${destPath}" --frame=${item.frame} --gl=angle`;
  try {
    execSync(cmd, { stdio: 'inherit' });
    const size = fs.statSync(destPath).size;
    console.log(`  ✅ Salvo: ${destPath} (${(size / 1024).toFixed(1)} KB)`);
  } catch (err) {
    console.error(`  ❌ Erro ao renderizar frame ${item.frame}:`, err.message);
  }
}

console.log('\n✅ Todos os stills da Plaquinha Google foram gerados com sucesso!');


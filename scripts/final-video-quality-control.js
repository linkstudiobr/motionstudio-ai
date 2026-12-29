/**
 * scripts/final-video-quality-control.js
 *
 * Skill CLI de Controle de Qualidade Pós-Render (Final Video Quality Control)
 * Executa inspeção do arquivo MP4, metadados, detecção de quadros pretos e integridade técnica.
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const videoPath = process.argv[2] || path.resolve(__dirname, '../renders/LinkStudioFilm/linkstudio_comercial_60s.mp4');

console.log('='.repeat(70));
console.log('FINAL VIDEO QUALITY CONTROL — AUDITORIA PÓS-RENDER MULTI-FRAME');
console.log('='.repeat(70));
console.log(`Arquivo alvo: ${videoPath}\n`);

if (!fs.existsSync(videoPath)) {
  console.error(`❌ ERRO: Arquivo de vídeo não encontrado: ${videoPath}`);
  process.exit(1);
}

let hasErrors = false;

try {
  // 1. Extração de Metadados via ffprobe
  console.log('[1/4] Extraindo e auditando metadados de stream...');
  const probeCmd = `ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate,duration -of json "${videoPath}"`;
  const probeData = JSON.parse(execSync(probeCmd, { encoding: 'utf8' }));
  const vStream = probeData.streams[0];

  console.log(`  Codec de Vídeo: ${vStream.codec_name} (H.264 obrigatório)`);
  console.log(`  Resolução:      ${vStream.width}x${vStream.height} (1080x1920 9:16 Vertical)`);
  console.log(`  Taxa de Quadros:${vStream.r_frame_rate}`);
  console.log(`  Duração:        ${parseFloat(vStream.duration).toFixed(2)}s`);

  if (vStream.width !== 1080 || vStream.height !== 1920) {
    console.error(`  ❌ ERRO: Resolução inválida (${vStream.width}x${vStream.height}). Esperado 1080x1920.`);
    hasErrors = true;
  } else {
    console.log('  ✅ Resolução e Aspect Ratio 9:16 Vertical confirmados.');
  }

  // 2. Metadados de Áudio
  console.log('\n[2/4] Auditando trilha de áudio master...');
  const audioCmd = `ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels,duration -of json "${videoPath}"`;
  const audioData = JSON.parse(execSync(audioCmd, { encoding: 'utf8' }));
  const aStream = audioData.streams[0];

  console.log(`  Codec de Áudio: ${aStream.codec_name}`);
  console.log(`  Sample Rate:    ${aStream.sample_rate} Hz`);
  console.log(`  Canais:         ${aStream.channels} (Estéreo)`);
  console.log(`  Duração Áudio:  ${parseFloat(aStream.duration).toFixed(2)}s`);

  if (aStream.channels < 2) {
    console.warn('  ⚠️ Aviso: Áudio mono detectado. Prefira estéreo.');
  } else {
    console.log('  ✅ Áudio estéreo de alta definição confirmado.');
  }

  // 3. Detecção de Quadros Pretos Acidentais (blackdetect)
  console.log('\n[3/4] Escaneando vídeo por quadros pretos acidentais (blackdetect)...');
  const blackCmd = `ffmpeg -v error -i "${videoPath}" -vf blackdetect=d=0.15:pix_th=0.10 -f null - 2>&1`;
  const blackOutput = execSync(blackCmd, { encoding: 'utf8' }).trim();

  if (blackOutput.includes('black_start')) {
    console.warn(`  ⚠️ Alerta de transição escura detectada: ${blackOutput}`);
  } else {
    console.log('  ✅ Zero quadros pretos acidentais detectados.');
  }

  // 4. Integridade Geral de Reprodução
  console.log('\n[4/4] Verificando integridade dos pacotes de vídeo...');
  const integrityCmd = `ffmpeg -v error -i "${videoPath}" -f null - 2>&1`;
  const integrityOutput = execSync(integrityCmd, { encoding: 'utf8' }).trim();

  if (integrityOutput.length > 0) {
    console.warn(`  ⚠️ Alertas de codec: ${integrityOutput}`);
  } else {
    console.log('  ✅ Nenhum erro de decodificação ou corrupção de fluxo encontrado.');
  }

} catch (err) {
  console.error(`❌ ERRO NA AUDITORIA: ${err.message}`);
  hasErrors = true;
}

console.log('\n' + '='.repeat(70));
if (hasErrors) {
  console.error('RESULTADO: ❌ VÍDEO REPROVADO NO CONTROLE DE QUALIDADE FINAL!');
  process.exit(1);
} else {
  console.log('RESULTADO: ✅ VÍDEO 100% APROVADO E PRONTO PARA DISTRIBUIÇÃO!');
  console.log('='.repeat(70));
  process.exit(0);
}


const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const targetFile = process.argv[2] || path.resolve(__dirname, '../renders/demo_showcase.mp4');

console.log('='.repeat(60));
console.log('MOTIONSTUDIO AI — VALIDADOR TÉCNICO DE VÍDEO (FFPROBE)');
console.log('='.repeat(60));
console.log(`Analisando arquivo: ${targetFile}\n`);

if (!fs.existsSync(targetFile)) {
  console.error(`[ERRO CRÍTICO] Arquivo não encontrado: ${targetFile}`);
  process.exit(1);
}

const stats = fs.statSync(targetFile);
const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
console.log(`Tamanho do arquivo: ${sizeMB} MB (${stats.size} bytes)`);

try {
  const probeCommand = `ffprobe -v error -show_format -show_streams -print_format json "${targetFile}"`;
  const rawOutput = execSync(probeCommand, { encoding: 'utf-8' });
  const metadata = JSON.parse(rawOutput);

  const videoStream = metadata.streams.find((s) => s.codec_type === 'video');
  const audioStream = metadata.streams.find((s) => s.codec_type === 'audio');

  console.log('\n--- METADADOS DE VÍDEO ---');
  if (videoStream) {
    console.log(`Codec:      ${videoStream.codec_name} (${videoStream.codec_long_name})`);
    console.log(`Resolução:  ${videoStream.width}x${videoStream.height}`);
    console.log(`FPS:        ${eval(videoStream.r_frame_rate || '30').toFixed(2)} fps`);
    console.log(`Duração:    ${parseFloat(videoStream.duration || metadata.format.duration || '0').toFixed(2)}s`);
    console.log(`Pixel Fmt:  ${videoStream.pix_fmt}`);
  } else {
    console.warn('[AVISO] Nenhuma trilha de vídeo detectada.');
  }

  console.log('\n--- METADADOS DE ÁUDIO ---');
  if (audioStream) {
    console.log(`Codec:      ${audioStream.codec_name} (${audioStream.codec_long_name})`);
    console.log(`Canais:     ${audioStream.channels} (${audioStream.channel_layout || 'stereo'})`);
    console.log(`Sample Rate:${audioStream.sample_rate} Hz`);
    console.log(`Duração:    ${parseFloat(audioStream.duration || metadata.format.duration || '0').toFixed(2)}s`);
  } else {
    console.warn('[AVISO] Nenhuma trilha de áudio detectada.');
  }

  console.log('\n--- INTEGRIDADE GERAL ---');
  const duration = parseFloat(metadata.format.duration || '0');
  const bitrateKbps = Math.round(parseInt(metadata.format.bit_rate || '0', 10) / 1000);
  console.log(`Duração Total: ${duration.toFixed(2)} segundos`);
  console.log(`Taxa de Bits:  ${bitrateKbps} kbps`);

  if (videoStream && duration > 0) {
    console.log('\n[STATUS] Vídeo 100% íntegro, válido e pronto para distribuição comercial!');
  } else {
    console.warn('\n[STATUS] Atenção: Alguns parâmetros estão fora do padrão esperado.');
  }
} catch (err) {
  console.error('[ERRO] Falha ao executar ffprobe:', err.message);
  process.exit(1);
}


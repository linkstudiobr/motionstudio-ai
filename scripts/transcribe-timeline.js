const { execSync } = require('child_process');

// Roda o filtro de silêncio e volume para obter os intervalos de fala
const out = execSync(
  'ffmpeg -i public/audio/propaganda_audio.mp3 -af silencedetect=noise=-28dB:d=0.35 -f null -',
  { encoding: 'utf8' }
);

const lines = out.split('\n');
const silences = [];
lines.forEach(l => {
  if (l.includes('silence_start') || l.includes('silence_end')) {
    silences.push(l.trim());
  }
});

console.log('Detected Audio Speech & Silence Boundaries:');
console.log(silences.join('\n'));


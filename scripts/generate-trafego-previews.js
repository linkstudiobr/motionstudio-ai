const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const prevDir = path.resolve(__dirname, '../renders/TrafegoPagoReel/previews');
if (!fs.existsSync(prevDir)) fs.mkdirSync(prevDir, { recursive: true });

const snaps = [
  { t: '00:00:05', name: '01_hook_cadeira_vazia.jpg' },
  { t: '00:00:15', name: '02_ilusao_organico.jpg' },
  { t: '00:00:26', name: '03_mockup_anuncio_geolocal.jpg' },
  { t: '00:00:38', name: '04_faturamento_crescendo.jpg' },
  { t: '00:00:48', name: '05_agenda_semanal_lotada.jpg' },
  { t: '00:00:56', name: '06_logo_animado_cta_whatsapp.jpg' }
];

snaps.forEach(s => {
  const p = path.join(prevDir, s.name);
  execSync(`ffmpeg -y -ss ${s.t} -i "renders/TrafegoPagoReel/trafego_pago_60fps.mp4" -frames:v 1 -update 1 "${p}"`, { stdio: 'ignore' });
  console.log(`Preview ${s.name} created.`);
});

console.log('All Trafego Pago previews successfully generated.');


const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/ComoCriarVideosIA/final_video_stills');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const videoPath = path.resolve(__dirname, '../renders/ComoCriarVideosIA/como_criar_videos_ia_90s.mp4');
const timestamps = [
  { name: 'still_01_imaginacao_rede_neural.png', time: '00:00:05' },
  { name: 'still_02_prompt_terminal_fluxo.png', time: '00:00:15' },
  { name: 'still_03_morfismo_estilos_cenarios.png', time: '00:00:26' },
  { name: 'still_04_astronauta_gravidade_zero.png', time: '00:00:38' },
  { name: 'still_05_motion_design_cubo_3d_hud.png', time: '00:00:51' },
  { name: 'still_06_espectrograma_audio_multitrack.png', time: '01:03' },
  { name: 'still_07_timeline_multicamadas_formatos.png', time: '01:15' },
  { name: 'still_08_fechamento_cta_comece_a_criar.png', time: '01:25' }
];

for (const t of timestamps) {
  const dest = path.join(outDir, t.name);
  const cmd = `ffmpeg -y -ss ${t.time} -i "${videoPath}" -vframes 1 -q:v 2 "${dest}"`;
  execSync(cmd, { stdio: 'inherit' });
  console.log(`Extraído: ${t.name} em ${t.time}`);
}
console.log('Todos os 8 stills extraídos com sucesso do arquivo final MP4!');


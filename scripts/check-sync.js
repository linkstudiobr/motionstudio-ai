const { execSync } = require('child_process');

// Executa detecção de corte de cenas ou extração segundo a segundo
const result = execSync(
  'ffprobe -show_entries packet=pts_time,flags -select_streams v -of csv "public/video/propaganda_original.mp4"',
  { maxBuffer: 10 * 1024 * 1024 }
).toString();

console.log('Total packets analyzed.');


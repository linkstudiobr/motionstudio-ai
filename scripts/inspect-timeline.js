const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../public/images/propaganda/timeline');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const times = [2, 8, 15, 22, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120];
times.forEach((t) => {
  const file = path.join(outDir, `frame_${t}s.jpg`);
  execSync(`ffmpeg -y -ss ${t} -i "public/video/propaganda_original.mp4" -frames:v 1 -update 1 "${file}"`, { stdio: 'ignore' });
  console.log(`Extracted frame at ${t}s -> ${file}`);
});


const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/references_analysis/2d3d_reference');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const videoPath = path.resolve(__dirname, '../Referencias/referencia video 2d e 3d.mp4');
const times = ['00:00:05', '00:00:15', '00:00:30', '00:00:45', '00:01:00', '00:01:30', '00:02:00'];

times.forEach((t, i) => {
  const dest = path.join(outDir, `ref_still_${i+1}.jpg`);
  execSync(`ffmpeg -y -ss ${t} -i "${videoPath}" -vframes 1 -q:v 2 "${dest}"`, { stdio: 'ignore' });
  console.log(`Extracted: ref_still_${i+1}.jpg at ${t}`);
});
console.log('Finished extracting reference stills!');


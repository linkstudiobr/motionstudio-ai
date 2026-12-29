const fs = require('fs');
const content = fs.readFileSync('renders/all_scene_cuts.txt', 'utf8');

const regex = /pts_time:([0-9.]+)/g;
let match;
const times = [];
while ((match = regex.exec(content)) !== null) {
  times.push(parseFloat(match[1]));
}

console.log('Total scene cuts found:', times.length);
console.log('Times (seconds):');
times.forEach((t, i) => {
  const min = Math.floor(t / 60);
  const sec = (t % 60).toFixed(2);
  console.log(`[Cut ${i.toString().padStart(2, '0')}] ${min}m${sec.padStart(5, '0')}s (${t.toFixed(2)}s)`);
});


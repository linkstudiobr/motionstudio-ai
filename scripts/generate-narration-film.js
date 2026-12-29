const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const audioDir = path.resolve(__dirname, '../public/audio/linkstudio_film');
if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });

const narrationParts = [
  {
    id: 'scene1_problema',
    text: 'Você tem um bom negócio, oferece um ótimo serviço, mas parece que os clientes simplesmente não chegam?'
  },
  {
    id: 'scene2_dificuldade',
    text: 'Muitas vezes, o problema não está na qualidade do que você oferece. Está na dificuldade de fazer as pessoas encontrarem sua empresa.'
  },
  {
    id: 'scene3_solucao',
    text: 'Com uma estratégia de divulgação bem planejada, seu negócio pode aparecer justamente quando alguém está procurando pelo serviço que você oferece.'
  },
  {
    id: 'scene4_aplicacoes',
    text: 'Seja em uma barbearia, restaurante, clínica ou loja, sua empresa precisa estar presente no momento certo, diante das pessoas certas.'
  },
  {
    id: 'scene5_transformacao',
    text: 'Mais visibilidade significa mais oportunidades para atrair clientes, fortalecer sua marca e desenvolver seu negócio.'
  },
  {
    id: 'scene6_marca',
    text: 'A LinkStudio ajuda sua empresa a conquistar espaço no digital. Faça seu negócio ser encontrado. Fale com a LinkStudio.'
  }
];

const fullText = narrationParts.map(p => p.text).join(' ');

console.log('Gerando faixas de locução profissional pt-BR (AntonioNeural)...');

narrationParts.forEach((part, idx) => {
  const outPath = path.join(audioDir, part.id + '.mp3');
  const pyCode = `import asyncio
import edge_tts

async def gen():
    comm = edge_tts.Communicate("""${part.text}""", "pt-BR-AntonioNeural", rate="+0%", pitch="+0Hz")
    await comm.save("""${outPath.replace(/\\/g, '/')}""")

asyncio.run(gen())
`;
  const tempFile = path.join(audioDir, `_temp_${idx}.py`);
  fs.writeFileSync(tempFile, pyCode, 'utf8');
  execSync(`python "${tempFile}"`);
  if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
  
  const dur = parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${outPath}"`, { encoding: 'utf8' }).trim());
  console.log(`[${idx+1}/6] ${part.id}: ${dur.toFixed(2)}s`);
});

// Gerar locução completa
const fullOut = path.join(audioDir, 'narracao_completa.mp3');
const pyFull = `import asyncio
import edge_tts

async def gen():
    comm = edge_tts.Communicate("""${fullText}""", "pt-BR-AntonioNeural", rate="+0%", pitch="+0Hz")
    await comm.save("""${fullOut.replace(/\\/g, '/')}""")

asyncio.run(gen())
`;
const tempFull = path.join(audioDir, '_temp_full.py');
fs.writeFileSync(tempFull, pyFull, 'utf8');
execSync(`python "${tempFull}"`);
if (fs.existsSync(tempFull)) fs.unlinkSync(tempFull);

const fullDur = parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${fullOut}"`, { encoding: 'utf8' }).trim());
console.log('Locução completa:', fullDur.toFixed(2) + 's');


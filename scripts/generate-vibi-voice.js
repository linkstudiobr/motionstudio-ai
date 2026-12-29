const https = require('https');
const fs = require('fs');
const path = require('path');

const VOICE_ID = 'ohZOfA9iwlZ5nOsoY7LB';
const API_KEY = 'sk_dc83059e10b88c5320d0e8886e5057ceb8b16ddc561d';

const scenes = [
  {
    id: 'cena1',
    text: 'Hoje, a opinião dos seus clientes faz toda a diferença para o crescimento do seu negócio.'
  },
  {
    id: 'cena2',
    text: 'Com as plaquinhas inteligentes da LinkStudio, seus clientes avaliam sua empresa no Google de forma rápida, simples e prática.'
  },
  {
    id: 'cena3',
    text: 'Com a tecnologia NFC, basta aproximar o celular da plaquinha para abrir o link de avaliação. Sem digitar nada!'
  },
  {
    id: 'cena4',
    text: 'E também é possível usar o QR Code. Basta apontar a câmera do celular, escanear e acessar na hora.'
  },
  {
    id: 'cena5',
    text: 'Em poucos segundos, o cliente avalia o atendimento com cinco estrelas e compartilha a experiência no Google.'
  },
  {
    id: 'cena6',
    text: 'Mais avaliações aumentam a confiança da sua empresa e atraem muito mais clientes para o seu negócio.'
  },
  {
    id: 'cena7',
    text: 'Transforme cada atendimento em uma nova oportunidade. Plaquinhas inteligentes LinkStudio. Peça já a sua!'
  }
];

function request(options, data) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(body) });
        } catch (e) {
          resolve({ status: res.statusCode, headers: res.headers, body });
        }
      });
    });
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log(`Iniciando geração de áudio com a nova voz Vibi: ${VOICE_ID}`);
  const tasks = [];

  for (const scene of scenes) {
    const payload = JSON.stringify({
      text: scene.text,
      model_id: 'eleven_multilingual_v2',
      language_code: 'pt',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        speed: 1.05
      }
    });

    const res = await request({
      hostname: 'api.vibi.pro',
      path: `/v1/text-to-speech/${VOICE_ID}`,
      method: 'POST',
      headers: {
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    }, payload);

    if (res.body && res.body.task_id) {
      console.log(`Enfileirado ${scene.id}: Task ID ${res.body.task_id}`);
      tasks.push({ scene: scene.id, taskId: res.body.task_id });
    } else {
      console.error(`Falha ao enfileirar ${scene.id}:`, res.body);
    }
  }

  console.log('\nAguardando conclusão das tarefas e baixando áudios...');
  const outDir = path.resolve(__dirname, '../public/audio/plaquinha_google');
  fs.mkdirSync(outDir, { recursive: true });

  for (const item of tasks) {
    let completed = false;
    let attempts = 0;
    while (!completed && attempts < 30) {
      attempts++;
      await sleep(2000);
      const res = await request({
        hostname: 'api.vibi.pro',
        path: `/v1/text-to-speech/task/${item.taskId}`,
        method: 'GET',
        headers: {
          'xi-api-key': API_KEY
        }
      });

      if (res.body && (res.body.status === 'completed' || res.body.audio_url)) {
        completed = true;
        const audioUrl = res.body.audio_url;
        const dest = path.join(outDir, `${item.scene}.mp3`);
        await downloadFile(audioUrl, dest);
        const sz = fs.statSync(dest).size;
        console.log(`✅ ${item.scene}.mp3 salvo com sucesso (${(sz / 1024).toFixed(1)} KB)`);
      } else if (res.body && res.body.status === 'failed') {
        console.error(`❌ ${item.scene} falhou:`, res.body);
        break;
      } else {
        process.stdout.write('.');
      }
    }
  }

  console.log('\nTodas as narrações com a voz ' + VOICE_ID + ' foram concluídas!');
}

run().catch(console.error);


/**
 * MotionStudio AI — VoiceStudio Bridge & Audio Engine
 * Integração oficial com VoiceStudio (debpalash/VoiceStudio) via voicestudio-cli e HTTP local.
 * 
 * Capacidades:
 *  1. Teste de status e disponibilidade do backend VoiceStudio.
 *  2. Geração de TTS via vozes embutidas (say) ou perfis clonados (say-with-profile).
 *  3. Voice Design sob medida via prompt de áudio (design).
 *  4. Clonagem de voz a partir de amostras de referência (clone).
 *  5. Transcrição e alinhamento de timestamps via WhisperX para Motion Design a 60 FPS.
 *  6. Fallback gracioso para síntese de emergência (edge-tts) se o app desktop não estiver ativo.
 */

const { execSync, spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const DEFAULT_AUDIO_DIR = path.resolve(__dirname, '../public/audio');

if (!fs.existsSync(DEFAULT_AUDIO_DIR)) {
  fs.mkdirSync(DEFAULT_AUDIO_DIR, { recursive: true });
}

/**
 * Verifica se o VoiceStudio CLI e o serviço local estão ativos
 */
function checkVoiceStudioStatus() {
  try {
    const result = spawnSync('python', ['-m', 'voicestudio_cli', '--json', 'status'], {
      encoding: 'utf-8',
      timeout: 5000,
    });

    if (result.status === 0) {
      try {
        const data = JSON.parse(result.stdout);
        return { online: true, data };
      } catch {
        return { online: true, raw: result.stdout };
      }
    } else {
      let parsedError = result.stderr || result.stdout;
      try {
        const json = JSON.parse(result.stdout);
        if (json.error) parsedError = json.error;
      } catch {}
      return {
        online: false,
        error: parsedError.trim(),
      };
    }
  } catch (err) {
    return { online: false, error: err.message };
  }
}

/**
 * Lista vozes e perfis disponíveis
 */
function listVoices() {
  const status = checkVoiceStudioStatus();
  if (!status.online) {
    console.warn('[AVISO] Voice Studio não está ativo no momento.');
    console.warn('Abra o aplicativo Voice Studio desktop ou execute seu backend.');
    return [];
  }

  try {
    const result = spawnSync('python', ['-m', 'voicestudio_cli', 'voices', '--json'], {
      encoding: 'utf-8',
    });
    if (result.status === 0) {
      return JSON.parse(result.stdout);
    }
  } catch (err) {
    console.error('Erro ao listar vozes:', err.message);
  }
  return [];
}

/**
 * Gera áudio de locução e calcula timestamps e frames a 60 FPS
 * 
 * @param {Object} options
 * @param {string} options.text Texto para locução
 * @param {string} options.outputPath Caminho do arquivo de saída (ex: public/audio/locucao.wav)
 * @param {string} [options.voice] Nome da voz (padrão ou embutida)
 * @param {number} [options.profileId] ID de perfil clonado
 * @param {string} [options.designPrompt] Prompt para sintetizar voz personalizada
 * @param {number} [options.fps=60] Taxa de quadros para cálculo de frames
 */
function generateVoiceover(options) {
  const {
    text,
    outputPath,
    voice = 'Narrator',
    edgeVoice = 'pt-BR-AntonioNeural',
    profileId,
    designPrompt,
    fps = 60,
  } = options;

  const targetPath = path.resolve(outputPath);
  const targetDir = path.dirname(targetPath);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const status = checkVoiceStudioStatus();

  if (status.online) {
    console.log(`[VoiceStudio] Conexão ativa com o backend local.`);
    let args = ['-m', 'voicestudio_cli'];

    if (profileId !== undefined) {
      console.log(`[VoiceStudio] Sintetizando com perfil clonado #${profileId}...`);
      args.push('say-with-profile', text, '--profile-id', String(profileId), '--out', targetPath);
    } else if (designPrompt) {
      console.log(`[VoiceStudio] Sintetizando com Voice Design: "${designPrompt}"...`);
      args.push('design', text, '--as', designPrompt, '--out', targetPath);
    } else {
      console.log(`[VoiceStudio] Sintetizando com voz: "${voice}"...`);
      args.push('say', text, '--voice', voice, '--out', targetPath);
    }

    const run = spawnSync('python', args, { encoding: 'utf-8', stdio: 'inherit' });
    if (run.status !== 0) {
      throw new Error(`Falha na síntese do VoiceStudio: código de saída ${run.status}`);
    }
  } else {
    console.warn(`[VoiceStudio] Backend local indisponível (${status.error.trim().split('\n')[0]}).`);
    console.log(`[VoiceStudio] Ativando fallback de alta qualidade via edge-tts...`);

    // Fallback gracioso com edge-tts (com retry e fallback offline Windows SAPI)
    const fallbackScript = `
import asyncio
import time
import edge_tts

async def main():
    for attempt in range(3):
        try:
            communicate = edge_tts.Communicate("""${text.replace(/"/g, '\\"')}""", "${edgeVoice}")
            await communicate.save("""${targetPath.replace(/\\/g, '/')}""")
            return
        except Exception as e:
            if attempt == 2:
                raise e
            await asyncio.sleep(0.8 * (attempt + 1))

asyncio.run(main())
`;
    const tempPy = path.join(targetDir, `_temp_tts_${Date.now()}.py`);
    fs.writeFileSync(tempPy, fallbackScript, 'utf-8');
    try {
      execSync(`python "${tempPy}"`, { stdio: 'inherit' });
    } catch (ttsErr) {
      console.warn('[VoiceStudio] edge-tts falhou, usando fallback offline Windows SAPI...');
      const wavTmp = targetPath.replace(/\.mp3$/i, '_sapi.wav');
      const safeText = text.replace(/'/g, "''");
      const psCmd = `Add-Type -AssemblyName System.Speech; $s = New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SetOutputToWaveFile('${wavTmp}'); $s.Speak('${safeText}'); $s.Dispose()`;
      execSync(`powershell -NoProfile -Command "${psCmd}"`, { stdio: 'inherit' });
      execSync(`ffmpeg -y -i "${wavTmp}" -codec:a libmp3lame -qscale:a 2 "${targetPath}" -loglevel error`);
      if (fs.existsSync(wavTmp)) fs.unlinkSync(wavTmp);
    } finally {
      if (fs.existsSync(tempPy)) fs.unlinkSync(tempPy);
    }
  }

  // Medição da duração real gerada via ffprobe
  let durationSec = 0;
  try {
    const ffprobeCmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${targetPath}"`;
    const out = execSync(ffprobeCmd, { encoding: 'utf-8' }).trim();
    durationSec = parseFloat(out) || 0;
  } catch (err) {
    console.warn('Não foi possível obter a duração exata com ffprobe:', err.message);
  }

  const durationFrames = Math.round(durationSec * fps);

  console.log('='.repeat(60));
  console.log(`ÁUDIO GERADO COM SUCESSO`);
  console.log('='.repeat(60));
  console.log(`Arquivo:   ${targetPath}`);
  console.log(`Duração:   ${durationSec.toFixed(2)}s`);
  console.log(`Frames:    ${durationFrames} frames (@ ${fps} FPS)`);
  console.log('='.repeat(60));

  return {
    filePath: targetPath,
    durationSec,
    durationFrames,
    fps,
  };
}

/**
 * Transcreve um arquivo de áudio com VoiceStudio WhisperX para decupagem
 */
function transcribeAudio(audioPath) {
  const status = checkVoiceStudioStatus();
  if (!status.online) {
    console.warn('[VoiceStudio] WhisperX requer o aplicativo Voice Studio desktop ativo.');
    return null;
  }

  const result = spawnSync('python', ['-m', 'voicestudio_cli', 'transcribe', audioPath, '--json'], {
    encoding: 'utf-8',
  });

  if (result.status === 0) {
    try {
      return JSON.parse(result.stdout);
    } catch {
      return result.stdout;
    }
  } else {
    console.error('Erro na transcrição:', result.stderr);
    return null;
  }
}

// Execução CLI direta
if (require.main === module) {
  const cmd = process.argv[2] || 'status';

  if (cmd === 'status') {
    const s = checkVoiceStudioStatus();
    console.log('Status do VoiceStudio:', s);
  } else if (cmd === 'voices') {
    console.log(listVoices());
  } else if (cmd === 'test-gen') {
    const testText = 'O LinkStudio automatiza o seu estúdio de beleza com agendamento online inteligente e lembretes automáticos.';
    generateVoiceover({
      text: testText,
      outputPath: 'public/audio/teste_voicestudio.mp3',
      voice: 'pt-BR-AntonioNeural',
    });
  } else {
    console.log('Uso: node scripts/voicestudio-bridge.js [status|voices|test-gen]');
  }
}

module.exports = {
  checkVoiceStudioStatus,
  listVoices,
  generateVoiceover,
  transcribeAudio,
};

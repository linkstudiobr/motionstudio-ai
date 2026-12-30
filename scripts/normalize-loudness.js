/**
 * normalize-loudness.js — Normalização real de áudio em 2 passadas (ffmpeg loudnorm) + medição ebur128
 * Uso: node scripts/normalize-loudness.js <entrada.mp4> <saida.mp4> [-14]
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function measureEbur128(filePath) {
  const cmd = `ffmpeg -hide_banner -i "${filePath}" -af ebur128 -f null - 2>&1`;
  let out = '';
  try {
    out = execSync(cmd, { encoding: 'utf8' });
  } catch (e) {
    out = (e.stdout || '') + '\n' + (e.stderr || '');
  }
  const matches = [...out.matchAll(/I:\s*(-?\d+(?:\.\d+)?)\s*LUFS/g)];
  if (matches.length === 0) return null;
  return parseFloat(matches[matches.length - 1][1]);
}

function normalizeLoudnessTwoPass(inputMp4, outputMp4, targetLufs = -14) {
  const absIn = path.resolve(inputMp4);
  const absOut = path.resolve(outputMp4);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });

  // Pass 1: measure
  const pass1Cmd = `ffmpeg -y -i "${absIn}" -af "loudnorm=I=${targetLufs}:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1`;
  let pass1Out = '';
  try {
    pass1Out = execSync(pass1Cmd, { encoding: 'utf8' });
  } catch (e) {
    pass1Out = (e.stdout || '') + '\n' + (e.stderr || '');
  }

  const jsonMatch = pass1Out.match(/\{[\s\S]*"input_i"[\s\S]*?\}/);
  if (!jsonMatch) {
    throw new Error('Falha ao extrair estatísticas loudnorm na Passada 1.');
  }
  const stats = JSON.parse(jsonMatch[0]);

  // Pass 2: linear apply, copy video stream untouched
  const sameFile = absIn === absOut;
  const tmpOut = sameFile ? absOut.replace(/\.mp4$/i, '_norm_tmp.mp4') : absOut;

  const filter = `loudnorm=I=${targetLufs}:TP=-1.5:LRA=11:measured_I=${stats.input_i}:measured_LRA=${stats.input_lra}:measured_TP=${stats.input_tp}:measured_thresh=${stats.input_thresh}:offset=${stats.target_offset}:linear=true:print_format=summary`;
  const pass2Cmd = `ffmpeg -y -i "${absIn}" -c:v copy -af "${filter}" -c:a aac -b:a 192k -ar 48000 "${tmpOut}" -loglevel error`;
  execSync(pass2Cmd, { stdio: 'inherit' });

  if (sameFile) {
    fs.renameSync(tmpOut, absOut);
  }

  const measuredAfter = measureEbur128(absOut);
  const diff = measuredAfter !== null ? Math.abs(measuredAfter - targetLufs) : 999;

  console.log(`[LOUDNORM 2-PASS] Entrada: ${stats.input_i} LUFS -> Saída medida: ${measuredAfter} LUFS (Alvo: ${targetLufs} ± 1.0 LU)`);
  if (diff > 1.0) {
    throw new Error(`Loudness fora da tolerância: ${measuredAfter} LUFS (alvo ${targetLufs} ± 1.0)`);
  }

  return {
    inputLufs: parseFloat(stats.input_i),
    outputLufs: measuredAfter,
    targetLufs,
    withinTolerance: diff <= 1.0,
  };
}

if (require.main === module) {
  const input = process.argv[2];
  const output = process.argv[3] || input;
  const target = parseFloat(process.argv[4] || '-14');
  if (!input) {
    console.error('Uso: node scripts/normalize-loudness.js <entrada.mp4> [saida.mp4] [-14]');
    process.exit(1);
  }
  normalizeLoudnessTwoPass(input, output, target);
}

module.exports = { normalizeLoudnessTwoPass, measureEbur128 };


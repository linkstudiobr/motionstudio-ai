import type { FormatId } from '../formats/safeZones';
import type { VideoDocument } from '../video/types';
import { validateVideoDocument } from '../video/validator';

export interface DiffEntry {
  campo: string;
  antes: string;
  depois: string;
  resumo: string;
}

export interface TextPatchProposal {
  valid: boolean;
  errors: string[];
  diffs: DiffEntry[];
  patchedDocument: VideoDocument;
}

const KNOWN_STYLES = ['flat-chibi', 'poster-limitado', 'cartoon-pintado', 'editorial-comercial'];
const KNOWN_FORMATS: FormatId[] = ['9:16', '4:5', '1:1', '16:9'];
const KNOWN_CHARS = [
  'rafa', 'lua', 'beto', 'cida', 'kai',
  'elena', 'teo', 'corvo', 'dona-marta',
  'pipo', 'nina', 'sombra', 'mestre-bambu',
  'kora', 'zig', 'vulto', 'tio-joca',
];
const KNOWN_MOVES = ['zoom-in', 'zoom-out', 'pan-left', 'pan-right', 'shake', 'fixo'] as const;

export function proposeTextPatch(
  doc: VideoDocument,
  command: string,
  targetSceneId?: string
): TextPatchProposal {
  const next: VideoDocument = JSON.parse(JSON.stringify(doc));
  const diffs: DiffEntry[] = [];
  const lower = command.toLowerCase();

  // 1. Project-level style change
  for (const s of KNOWN_STYLES) {
    if (lower.includes(s)) {
      if (next.styleId !== s) {
        diffs.push({
          campo: 'styleId',
          antes: next.styleId,
          depois: s,
          resumo: `estilo: ${next.styleId} → ${s}`,
        });
        next.styleId = s;
      }
    }
  }

  // 2. Project-level format change
  for (const fmt of KNOWN_FORMATS) {
    if (lower.includes(fmt)) {
      if (next.formato !== fmt) {
        diffs.push({
          campo: 'formato',
          antes: next.formato,
          depois: fmt,
          resumo: `formato: ${next.formato} → ${fmt}`,
        });
        next.formato = fmt;
      }
    }
  }

  // 3. Scene-level changes
  const sceneIdx = targetSceneId ? next.cenas.findIndex((c) => c.id === targetSceneId) : 0;
  const scene = sceneIdx >= 0 ? next.cenas[sceneIdx] : undefined;

  if (scene) {
    // Camera movement
    for (const mv of KNOWN_MOVES) {
      if (lower.includes(mv) || (mv === 'zoom-in' && /zoom|aproxima/.test(lower))) {
        if (scene.camera.movimento !== mv) {
          diffs.push({
            campo: `${scene.id}.camera.movimento`,
            antes: scene.camera.movimento,
            depois: mv,
            resumo: `câmera (${scene.id}): ${scene.camera.movimento} → ${mv}`,
          });
          scene.camera.movimento = mv;
        }
        break;
      }
    }

    // Character swap
    for (const cid of KNOWN_CHARS) {
      if (new RegExp(`\\b${cid}\\b`, 'i').test(lower)) {
        if (scene.fala) {
          const prevChar = scene.fala.characterId || '(nenhum)';
          if (prevChar !== cid) {
            diffs.push({
              campo: `${scene.id}.fala.characterId`,
              antes: prevChar,
              depois: cid,
              resumo: `personagem (${scene.id}): ${prevChar} → ${cid}`,
            });
            scene.fala.characterId = cid;
          }
        }
        if (scene.personagens && scene.personagens.length > 0) {
          scene.personagens[0].characterId = cid;
        }
        if (!next.elenco.includes(cid)) {
          next.elenco.push(cid);
        }
      }
    }

    // Scenario change (e.g. "fundo: praca" or "cenário para escola")
    const cenarioMatch = command.match(/(?:fundo|cen[aá]rio)\s*(?:para|:|->)?\s*([a-zA-Z0-9_-]+)/i);
    if (cenarioMatch && cenarioMatch[1]) {
      const novoCenario = cenarioMatch[1].toLowerCase();
      if (scene.cenario !== novoCenario) {
        diffs.push({
          campo: `${scene.id}.cenario`,
          antes: scene.cenario || '(padrão)',
          depois: novoCenario,
          resumo: `cenário (${scene.id}): ${scene.cenario || 'padrão'} → ${novoCenario}`,
        });
        scene.cenario = novoCenario;
      }
    }

    // Speech text replacement ("fala: ...")
    const falaMatch = command.match(/(?:fala|texto)\s*(?:para|:)\s*["“]?([^"”]+)["”]?/i);
    if (falaMatch && falaMatch[1] && scene.fala) {
      const novaFala = falaMatch[1].trim();
      diffs.push({
        campo: `${scene.id}.fala.texto`,
        antes: scene.fala.texto,
        depois: novaFala,
        resumo: `fala (${scene.id}): "${scene.fala.texto}" → "${novaFala}"`,
      });
      scene.fala.texto = novaFala;
    }

    // Particles / glow / mais chamativo
    if (/chamativo|glow|brilho|part[ií]cula/.test(lower)) {
      scene.efeitos = { ...(scene.efeitos || {}), glow: true, particulas: true };
      diffs.push({
        campo: `${scene.id}.efeitos`,
        antes: 'padrão',
        depois: 'glow + partículas',
        resumo: `efeitos (${scene.id}): ativado glow + partículas`,
      });
    }
  }

  const validation = validateVideoDocument(next);
  return {
    valid: validation.valid && diffs.length > 0,
    errors: diffs.length === 0 ? ['Nenhuma alteração reconhecida no pedido. Especifique estilo, formato, câmera, personagem, cenário ou fala.'] : validation.errors,
    diffs,
    patchedDocument: next,
  };
}


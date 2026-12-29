/**
 * PoderCriarIA.tsx — Master Composition
 * PROJETO AUDIOVISUAL: O PODER DE CRIAR COM INTELIGÊNCIA ARTIFICIAL
 *
 * MotionStudio AI — Master Broadcast Production
 * Duração: EXATAMENTE 90 SEGUNDOS (5.400 frames a 60 FPS)
 * Formato: 16:9 Horizontal (1920 x 1080 Full HD)
 * Estilo: Motion Design Tecnológico Premium com Three.js, Interfaces e Cartoon 3D
 */

import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { Scene1Impacto } from '../scenes/ia/Scene1Impacto';
import { Scene2Paradigma } from '../scenes/ia/Scene2Paradigma';
import { Scene3Codigo } from '../scenes/ia/Scene3Codigo';
import { Scene4SitePronto } from '../scenes/ia/Scene4SitePronto';
import { Scene5SistemaCompleto } from '../scenes/ia/Scene5SistemaCompleto';
import { Scene6Criatividade } from '../scenes/ia/Scene6Criatividade';
import { Scene7Revelacao } from '../scenes/ia/Scene7Revelacao';
import { Scene8DiferencialHumano } from '../scenes/ia/Scene8DiferencialHumano';
import { Scene9EncerramentoCTA } from '../scenes/ia/Scene9EncerramentoCTA';

// =========================================================================
// MATRIZ TEMPORAL — 90 SEGUNDOS EXATOS (5.400 FRAMES A 60 FPS)
// =========================================================================
export const TIMELINE_PODER_IA = {
  CENA_1_IMPACTO:        { start: 0,    duration: 420 }, // 00:00 - 00:07 (7s)
  CENA_2_PARADIGMA:      { start: 420,  duration: 540 }, // 00:07 - 00:16 (9s)
  CENA_3_CODIGO:         { start: 960,  duration: 780 }, // 00:16 - 00:29 (13s)
  CENA_4_SITE_PRONTO:    { start: 1740, duration: 720 }, // 00:29 - 00:41 (12s)
  CENA_5_SISTEMA:        { start: 2460, duration: 780 }, // 00:41 - 00:54 (13s)
  CENA_6_CRIATIVIDADE:   { start: 3240, duration: 660 }, // 00:54 - 01:05 (11s)
  CENA_7_REVELACAO:      { start: 3900, duration: 720 }, // 01:05 - 01:17 (12s)
  CENA_8_DIFERENCIAL:    { start: 4620, duration: 480 }, // 01:17 - 01:25 (8s)
  CENA_9_CTA_FINAL:      { start: 5100, duration: 300 }, // 01:25 - 01:30 (5s)
};

export const PoderCriarIA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#080B12', overflow: 'hidden' }}>
      {/* ===================================================================== */}
      {/* TRILHA SONORA CINEMATOGRÁFICA MASTER & SFX (44.1kHz ESTÉREO) */}
      {/* ===================================================================== */}
      <Audio
        src={staticFile('audio/poder_ia_sfx_music_master_90s.wav')}
        volume={0.78}
      />

      {/* ===================================================================== */}
      {/* NARRAÇÃO NEURAL PT-BR SINCRONIZADA POR CENA */}
      {/* ===================================================================== */}
      {/* Cena 1 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_1_IMPACTO.start} durationInFrames={TIMELINE_PODER_IA.CENA_1_IMPACTO.duration}>
        <Audio src={staticFile('audio/poder_cena1.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 2 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_2_PARADIGMA.start} durationInFrames={TIMELINE_PODER_IA.CENA_2_PARADIGMA.duration}>
        <Audio src={staticFile('audio/poder_cena2.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 3 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_3_CODIGO.start} durationInFrames={TIMELINE_PODER_IA.CENA_3_CODIGO.duration}>
        <Audio src={staticFile('audio/poder_cena3.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 4 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_4_SITE_PRONTO.start} durationInFrames={TIMELINE_PODER_IA.CENA_4_SITE_PRONTO.duration}>
        <Audio src={staticFile('audio/poder_cena4.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 5 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_5_SISTEMA.start} durationInFrames={TIMELINE_PODER_IA.CENA_5_SISTEMA.duration}>
        <Audio src={staticFile('audio/poder_cena5.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 6 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_6_CRIATIVIDADE.start} durationInFrames={TIMELINE_PODER_IA.CENA_6_CRIATIVIDADE.duration}>
        <Audio src={staticFile('audio/poder_cena6.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 7 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_7_REVELACAO.start} durationInFrames={TIMELINE_PODER_IA.CENA_7_REVELACAO.duration}>
        <Audio src={staticFile('audio/poder_cena7.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 8 */}
      <Sequence from={TIMELINE_PODER_IA.CENA_8_DIFERENCIAL.start} durationInFrames={TIMELINE_PODER_IA.CENA_8_DIFERENCIAL.duration}>
        <Audio src={staticFile('audio/poder_cena8_natural.mp3')} volume={1.0} />
      </Sequence>

      {/* ===================================================================== */}
      {/* CENAS VISUAIS CHOREOGRAFADAS (16:9 FULL HD, 60 FPS) */}
      {/* ===================================================================== */}
      {/* CENA 1: O IMPACTO INICIAL (0s a 7s | Frames 0 a 420) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_1_IMPACTO.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_1_IMPACTO.duration}
      >
        <Scene1Impacto />
      </Sequence>

      {/* CENA 2: A MUDANÇA DE PARADIGMA (7s a 16s | Frames 420 a 960) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_2_PARADIGMA.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_2_PARADIGMA.duration}
      >
        <Scene2Paradigma />
      </Sequence>

      {/* CENA 3: UMA IDEIA SE TRANSFORMA EM CÓDIGO (16s a 29s | Frames 960 a 1740) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_3_CODIGO.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_3_CODIGO.duration}
      >
        <Scene3Codigo />
      </Sequence>

      {/* CENA 4: DE CÓDIGO A UM SITE PRONTO (29s a 41s | Frames 1740 a 2460) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_4_SITE_PRONTO.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_4_SITE_PRONTO.duration}
      >
        <Scene4SitePronto />
      </Sequence>

      {/* CENA 5: UM SISTEMA COMPLETO GANHA VIDA (41s a 54s | Frames 2460 a 3240) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_5_SISTEMA.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_5_SISTEMA.duration}
      >
        <Scene5SistemaCompleto />
      </Sequence>

      {/* CENA 6: DA PROGRAMAÇÃO À CRIATIVIDADE (54s a 65s | Frames 3240 a 3900) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_6_CRIATIVIDADE.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_6_CRIATIVIDADE.duration}
      >
        <Scene6Criatividade />
      </Sequence>

      {/* CENA 7: A REVELAÇÃO: ESTE VÍDEO TAMBÉM (65s a 77s | Frames 3900 a 4620) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_7_REVELACAO.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_7_REVELACAO.duration}
      >
        <Scene7Revelacao />
      </Sequence>

      {/* CENA 8: O VERDADEIRO DIFERENCIAL É VOCÊ (77s a 85s | Frames 4620 a 5100) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_8_DIFERENCIAL.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_8_DIFERENCIAL.duration}
      >
        <Scene8DiferencialHumano />
      </Sequence>

      {/* CENA 9: ENCERRAMENTO E CHAMADA PARA AÇÃO (85s a 90s | Frames 5100 a 5400) */}
      <Sequence
        from={TIMELINE_PODER_IA.CENA_9_CTA_FINAL.start}
        durationInFrames={TIMELINE_PODER_IA.CENA_9_CTA_FINAL.duration}
      >
        <Scene9EncerramentoCTA />
      </Sequence>
    </AbsoluteFill>
  );
};


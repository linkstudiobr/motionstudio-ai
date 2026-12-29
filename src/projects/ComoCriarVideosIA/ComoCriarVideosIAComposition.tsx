/**
 * src/projects/ComoCriarVideosIA/ComoCriarVideosIAComposition.tsx
 *
 * PROJETO: DO ZERO À IMAGINAÇÃO — COMO CRIAR VÍDEOS COM IA
 * Duração: 90 Segundos Exatos (2.700 frames a 30 FPS)
 * Formato: 1920x1080 (16:9 Full HD Cinematográfico)
 *
 * Orquestração:
 * - 8 Cenas cinematográficas completas
 * - Faixa master contínua de narração (pt-BR-AntonioNeural)
 * - Trilha sonora orquestrada com ducking dinâmico e sound design sci-fi
 */

import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';

// As 8 Cenas
import { Scene01Imaginacao } from './scenes/Scene01Imaginacao';
import { Scene02PromptIdeia } from './scenes/Scene02PromptIdeia';
import { Scene03GeracaoImagens } from './scenes/Scene03GeracaoImagens';
import { Scene04ImagemParaVideo } from './scenes/Scene04ImagemParaVideo';
import { Scene05MotionDesign3D } from './scenes/Scene05MotionDesign3D';
import { Scene06AudioSonorizacao } from './scenes/Scene06AudioSonorizacao';
import { Scene07TimelineProfissional } from './scenes/Scene07TimelineProfissional';
import { Scene08FuturoCriador } from './scenes/Scene08FuturoCriador';

export const ComoCriarVideosIAComposition: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#050814', overflow: 'hidden' }}>
      {/* =========================================================================
          TRILHAS DE ÁUDIO MASTER (NARRAÇÃO ANTONIO pt-BR & TRILHA SCI-FI)
          ========================================================================= */}
      {/* 1. Narração Master Contínua Sincronizada (90s) */}
      <Audio
        src={staticFile('audio/como_criar_videos_ia/narracao_master_90s.mp3')}
        volume={1.0}
      />

      {/* 2. Trilha Sonora Tecnológica e SFX de Fundo (Ducking dinâmico a 28%) */}
      <Audio
        src={staticFile('audio/poder_ia_sfx_music_master_90s.wav')}
        volume={0.28}
      />

      {/* =========================================================================
          SEQUENCIAMENTO CINEMATOGRÁFICO DAS 8 CENAS (2700 FRAMES TOTAIS)
          ========================================================================= */}
      {/* CENA 01: A Imaginação Não Tem Limites (00:00 - 00:10 | 300 frames) */}
      <Sequence from={0} durationInFrames={300} name="Cena 01 — A Imaginação Não Tem Limites">
        <Scene01Imaginacao />
      </Sequence>

      {/* CENA 02: Tudo Começa Com Uma Ideia (00:10 - 00:21 | 330 frames) */}
      <Sequence from={300} durationInFrames={330} name="Cena 02 — Tudo Começa Com Uma Ideia">
        <Scene02PromptIdeia />
      </Sequence>

      {/* CENA 03: Criando Imagens Impressionantes (00:21 - 00:32 | 330 frames) */}
      <Sequence from={630} durationInFrames={330} name="Cena 03 — Criando Imagens Impressionantes">
        <Scene03GeracaoImagens />
      </Sequence>

      {/* CENA 04: Transformando Imagens em Vídeos (00:32 - 00:45 | 390 frames) */}
      <Sequence from={960} durationInFrames={390} name="Cena 04 — Transformando Imagens em Vídeos">
        <Scene04ImagemParaVideo />
      </Sequence>

      {/* CENA 05: Criando Motion Design e Efeitos Visuais (00:45 - 00:58 | 390 frames) */}
      <Sequence from={1350} durationInFrames={390} name="Cena 05 — Criando Motion Design e Efeitos Visuais">
        <Scene05MotionDesign3D />
      </Sequence>

      {/* CENA 06: Voz, Música e Sonorização (00:58 - 01:09 | 330 frames) */}
      <Sequence from={1740} durationInFrames={330} name="Cena 06 — Voz, Música e Sonorização">
        <Scene06AudioSonorizacao />
      </Sequence>

      {/* CENA 07: Da Ideia ao Vídeo Final (01:09 - 01:21 | 360 frames) */}
      <Sequence from={2070} durationInFrames={360} name="Cena 07 — Da Ideia ao Vídeo Final">
        <Scene07TimelineProfissional />
      </Sequence>

      {/* CENA 08: O Futuro É de Quem Cria (01:21 - 01:30 | 270 frames) */}
      <Sequence from={2430} durationInFrames={270} name="Cena 08 — O Futuro É de Quem Cria">
        <Scene08FuturoCriador />
      </Sequence>
    </AbsoluteFill>
  );
};


import React from 'react';
import { Audio, staticFile, useCurrentFrame, Sequence } from 'remotion';
import { PartConfig } from './types';
import { Background } from './components/Background';
import { IntroCard } from './components/IntroCard';
import { LowerThird } from './components/LowerThird';
import { Subtitles } from './components/Subtitles';

interface PartContainerProps {
  part: PartConfig;
  SceneComponent: React.ComponentType;
  totalParts?: number;
}

export const PartContainer: React.FC<PartContainerProps> = ({
  part,
  SceneComponent,
  totalParts = 10,
}) => {
  const frame = useCurrentFrame();
  const introDuration = part.introDurationFrames; // 180 frames = 3 segundos
  const isIntro = frame < introDuration;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1920,
        height: 1080,
        overflow: 'hidden',
      }}
    >
      {/* Fundo tecnológico acadêmico */}
      <Background activePartNumber={part.partNumber} totalParts={totalParts} />

      {/* Som de transição sutil no início de cada parte */}
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('audio/mentor_ia/sfx/whoosh.wav')} volume={0.2} />
      </Sequence>

      {/* Card de Apresentação Inicial de 3 Segundos */}
      {isIntro ? (
        <IntroCard
          partNumber={part.partNumber}
          speaker={part.speaker}
          theme={part.theme}
          durationFrames={introDuration}
        />
      ) : (
        /* Cena Principal com Conteúdo e Narração */
        <Sequence from={introDuration} durationInFrames={part.mainDurationFrames + (part.id === 10 ? 180 : 0)}>
          {/* Som de entrada dos cards da cena */}
          <Sequence from={0} durationInFrames={20}>
            <Audio src={staticFile('audio/mentor_ia/sfx/ui_pop.wav')} volume={0.25} />
          </Sequence>

          {/* Componente Visual da Cena */}
          <SceneComponent />

          {/* Lower Third Discreto no Canto Inferior */}
          <LowerThird
            partNumber={part.partNumber}
            speaker={part.speaker}
            theme={part.theme}
          />

          {/* Legendas Sincronizadas com Alto Contraste */}
          <Subtitles cues={part.subtitles} />

          {/* Áudio Real Original da Narração do Integrante */}
          {part.audioFile && (
            <Audio
              src={staticFile(part.audioFile)}
              volume={1.0}
            />
          )}
        </Sequence>
      )}
    </div>
  );
};


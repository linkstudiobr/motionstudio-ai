import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SceneOpening } from '../scenes/SceneOpening';
import { SceneKinetic } from '../scenes/SceneKinetic';
import { SceneTechStack } from '../scenes/SceneTechStack';
import { SceneOutro } from '../scenes/SceneOutro';
import { AudioController } from '../components/audio/AudioController';

export const DemoShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      {/* Trilha Sonora Sincronizada */}
      <AudioController
        src="audio/cyber_beat_15s.wav"
        volume={0.85}
        fadeInFrames={15}
        fadeOutFrames={30}
        totalDurationFrames={450}
      />

      {/* Cena 1: Abertura Visual Impactante (0 a 3.5s) */}
      <Sequence from={0} durationInFrames={105} name="Abertura Impactante">
        <SceneOpening />
      </Sequence>

      {/* Cena 2: Tipografia Cinética e Ritmo (3.5 a 7.5s) */}
      <Sequence from={105} durationInFrames={120} name="Tipografia Cinética">
        <SceneKinetic />
      </Sequence>

      {/* Cena 3: Pilares Tecnológicos e 3D (7.5 a 11.5s) */}
      <Sequence from={225} durationInFrames={120} name="Arquitetura Técnica">
        <SceneTechStack />
      </Sequence>

      {/* Cena 4: Identidade Visual e Fechamento (11.5 a 15.0s) */}
      <Sequence from={345} durationInFrames={105} name="Encerramento e Marca">
        <SceneOutro />
      </Sequence>
    </AbsoluteFill>
  );
};


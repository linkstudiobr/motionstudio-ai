import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SchoolScene1Exterior } from '../scenes/school/SchoolScene1Exterior';
import { SchoolScene2InteriorInfra } from '../scenes/school/SchoolScene2InteriorInfra';
import { SchoolScene3SecurityShield } from '../scenes/school/SchoolScene3SecurityShield';
import { SchoolScene4Outro } from '../scenes/school/SchoolScene4Outro';
import { AudioController } from '../components/audio/AudioController';

export const SchoolSecurityReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      {/* Trilha Sonora Sincronizada */}
      <AudioController
        src="audio/cyber_beat_15s.wav"
        volume={0.85}
        fadeInFrames={12}
        fadeOutFrames={30}
        totalDurationFrames={450}
      />

      {/* Cena 1: Fachada da Escola e Zoom Imersivo para Dentro (0 a 3.66s) */}
      <Sequence from={0} durationInFrames={110} name="Fachada e Alerta">
        <SchoolScene1Exterior />
      </Sequence>

      {/* Cena 2: Infraestrutura Interna de Rede e Topologia (3.66 a 7.5s) */}
      <Sequence from={110} durationInFrames={115} name="Infraestrutura Interna">
        <SchoolScene2InteriorInfra />
      </Sequence>

      {/* Cena 3: Como é Feita a Segurança e Contadores (7.5 a 11.5s) */}
      <Sequence from={225} durationInFrames={120} name="Camada de Segurança">
        <SchoolScene3SecurityShield />
      </Sequence>

      {/* Cena 4: Fechamento, Prioridade e Chamada para Ação (11.5 a 15.0s) */}
      <Sequence from={345} durationInFrames={105} name="Conclusão e CTA">
        <SchoolScene4Outro />
      </Sequence>
    </AbsoluteFill>
  );
};


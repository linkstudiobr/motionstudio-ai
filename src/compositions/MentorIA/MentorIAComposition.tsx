import React from 'react';
import { Series, Loop, Audio, staticFile } from 'remotion';
import { PARTS_DATA } from './data';
import { PartContainer } from './PartContainer';
import { Scene1Michel } from './scenes/Scene1Michel';
import { Scene2Daniel } from './scenes/Scene2Daniel';
import { Scene3Eric } from './scenes/Scene3Eric';
import { Scene4Gabriel } from './scenes/Scene4Gabriel';
import { Scene5Leonardo } from './scenes/Scene5Leonardo';
import { Scene6Victor } from './scenes/Scene6Victor';
import { Scene7Andre } from './scenes/Scene7Andre';
import { Scene8Paulo } from './scenes/Scene8Paulo';
import { Scene9Lucas } from './scenes/Scene9Lucas';
import { Scene10Kevin } from './scenes/Scene10Kevin';

const SCENE_COMPONENTS = [
  Scene1Michel,
  Scene2Daniel,
  Scene3Eric,
  Scene4Gabriel,
  Scene5Leonardo,
  Scene6Victor,
  Scene7Andre,
  Scene8Paulo,
  Scene9Lucas,
  Scene10Kevin,
];

export const MentorIAComposition: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: 1920,
        height: 1080,
        backgroundColor: '#f8fafc',
      }}
    >
      {/* Trilha Sonora Instrumental Contínua em Volume Muito Baixo */}
      <Loop durationInFrames={Math.round(82 * 60)}>
        <Audio
          src={staticFile('audio/mentor_ia/academic_ambient_tech.mp3')}
          volume={0.05} // Volume suave (-26dB), permitindo clareza total das vozes
        />
      </Loop>

      {/* Sequência Rigorosa das 10 Partes */}
      <Series>
        {PARTS_DATA.map((part, index) => {
          const SceneComponent = SCENE_COMPONENTS[index];
          return (
            <Series.Sequence
              key={part.id}
              durationInFrames={part.totalDurationFrames}
            >
              <PartContainer
                part={part}
                SceneComponent={SceneComponent}
                totalParts={PARTS_DATA.length}
              />
            </Series.Sequence>
          );
        })}
      </Series>
    </div>
  );
};


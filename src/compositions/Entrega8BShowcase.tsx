import React from 'react';
import { AbsoluteFill, Audio, Img, Series, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Sparkles, Layers } from 'lucide-react';
import { getStyleById } from '../registry/loader';

const SCENE_META = [
  { file: 'images/cenas/elena/cena_1.png', label: '1. Rua Chuvosa (Determinada)', fala: 'A pista começava bem naquela esquina chuvosa.' },
  { file: 'images/cenas/elena/cena_2.png', label: '2. Café do Bairro (Feliz)', fala: 'Mas ninguém no café queria falar sobre o caso.' },
  { file: 'images/cenas/elena/cena_3.png', label: '3. Arquivo Antigo (Surpresa)', fala: 'Até que eu encontrei o mapa escondido no arquivo!' },
  { file: 'images/cenas/elena/cena_4.png', label: '4. Telhado à Noite (Alerta)', fala: 'Lá em cima, cada segundo contava contra o tempo.' },
  { file: 'images/cenas/elena/cena_5.png', label: '5. Estúdio TV (Rindo)', fala: 'E no fim a verdade foi ao ar para toda a cidade!' },
  { file: 'images/cenas/elena/cena_6.png', label: '6. Praça Entardecer (Confiante)', fala: 'Missão cumprida. Até a próxima investigação!' },
];

export const Entrega8BConsistencia6Cenas: React.FC = () => {
  const style = getStyleById('cartoon-pintado');
  return (
    <AbsoluteFill
      style={{
        backgroundColor: style.paleta.fundo,
        color: style.paleta.texto,
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        padding: 36,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 34, fontWeight: 900, color: style.paleta.primaria }}>
        <Layers size={32} />
        <span>8B — CONSISTÊNCIA REAL (SDXL + IP-ADAPTER PLUS)</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, flex: 1, justifyContent: 'space-between' }}>
        {SCENE_META.map((s) => (
          <div
            key={s.file}
            style={{
              width: '48.5%',
              backgroundColor: style.paleta.superficie,
              border: `2px solid ${style.paleta.primaria}`,
              borderRadius: 18,
              padding: 10,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <Img
              src={staticFile(s.file)}
              style={{ width: '100%', height: 470, objectFit: 'cover', borderRadius: 12 }}
            />
            <div style={{ fontSize: 28, fontWeight: 800, color: style.paleta.destaque, textAlign: 'center' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const AnimatedAIScene: React.FC<{
  file: string;
  fala: string;
  index: number;
}> = ({ file, fala, index }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 120], index % 2 === 0 ? [1.0, 1.09] : [1.09, 1.0]);
  const panX = interpolate(frame, [0, 120], index % 2 === 0 ? [-14, 14] : [14, -14]);

  const words = fala.split(/\s+/);
  const activeIdx = Math.min(words.length - 1, Math.floor((frame / 110) * words.length));

  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1423', overflow: 'hidden' }}>
      <Img
        src={staticFile(file)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translateX(${panX}px) scale(${scale})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, transparent 35%, rgba(0,0,0,0.72) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 56,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'rgba(26,20,35,0.85)',
          border: '2px solid #f59e0b',
          padding: '8px 18px',
          borderRadius: 999,
          fontSize: 28,
          fontWeight: 800,
          color: '#fde047',
        }}
      >
        <Sparkles size={24} />
        <span>Cena {index + 1}/6 · Elena</span>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 240,
          left: 60,
          right: 60,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px 12px',
          backgroundColor: 'rgba(12,10,9,0.78)',
          border: '2px solid #f59e0b',
          borderRadius: 20,
          padding: '16px 22px',
        }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              fontSize: 44,
              fontWeight: 900,
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              color: i === activeIdx ? '#fde047' : '#ffffff',
              transform: i === activeIdx ? 'scale(1.1)' : 'scale(1)',
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Entrega8BCenaCompleta12s: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile('audio/projects/exemplo-vampira/trilha_ambiente.wav')} volume={0.25} />
      <Series>
        {SCENE_META.map((s, idx) => (
          <Series.Sequence key={s.file} durationInFrames={120}>
            <AnimatedAIScene file={s.file} fala={s.fala} index={idx} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};


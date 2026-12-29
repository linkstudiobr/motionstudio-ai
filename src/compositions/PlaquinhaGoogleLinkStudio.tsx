import React from 'react';
import { Sequence, Audio, staticFile } from 'remotion';
import { PlaquinhaScene1Intro } from '../components/plaquinha/PlaquinhaScene1Intro';
import { PlaquinhaScene2Showcase } from '../components/plaquinha/PlaquinhaScene2Showcase';
import { PlaquinhaScene3NFC } from '../components/plaquinha/PlaquinhaScene3NFC';
import { PlaquinhaScene4QRCode } from '../components/plaquinha/PlaquinhaScene4QRCode';
import { PlaquinhaScene5Review } from '../components/plaquinha/PlaquinhaScene5Review';
import { PlaquinhaScene6CommercialVignettes } from '../components/plaquinha/PlaquinhaScene6CommercialVignettes';
import { PlaquinhaScene7ClosingCTA } from '../components/plaquinha/PlaquinhaScene7ClosingCTA';

export const PlaquinhaGoogleLinkStudio: React.FC = () => {
  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#000000',
        overflow: 'hidden',
        fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif",
      }}
    >
      {/* 1. SFX Mestre Próprios da Produção a 60 FPS (Zero música de fundo conforme solicitação) */}
      <Audio
        src={staticFile('audio/plaquinha_google/sfx_master_dynamic.wav')}
        volume={0.85}
      />

      {/* 2. CENA 01 — Abertura Impactante (0 a 5.67s / frames 0 a 340) */}
      <Sequence from={0} durationInFrames={340} name="Cena 1 - Abertura">
        <PlaquinhaScene1Intro />
      </Sequence>

      {/* 3. CENA 02 — Apresentação do Produto (5.67 a 13.75s / frames 340 a 825) */}
      <Sequence from={340} durationInFrames={485} name="Cena 2 - Apresentação">
        <PlaquinhaScene2Showcase />
      </Sequence>

      {/* 4. CENA 03 — Demonstração do NFC (13.75 a 21.00s / frames 825 a 1260) */}
      <Sequence from={825} durationInFrames={435} name="Cena 3 - Demonstração NFC">
        <PlaquinhaScene3NFC />
      </Sequence>

      {/* 5. CENA 04 — Demonstração do QR Code (21.00 a 28.58s / frames 1260 a 1715) */}
      <Sequence from={1260} durationInFrames={455} name="Cena 4 - Demonstração QR Code">
        <PlaquinhaScene4QRCode />
      </Sequence>

      {/* 6. CENA 05 — Avaliação no Google (28.58 a 36.25s / frames 1715 a 2175) */}
      <Sequence from={1715} durationInFrames={460} name="Cena 5 - Avaliação no Google">
        <PlaquinhaScene5Review />
      </Sequence>

      {/* 7. CENA 06 — Benefícios para Qualquer Comércio (36.25 a 42.75s / frames 2175 a 2565) */}
      <Sequence from={2175} durationInFrames={390} name="Cena 6 - Benefícios Comerciais">
        <PlaquinhaScene6CommercialVignettes />
      </Sequence>

      {/* 8. CENA 07 — Encerramento LinkStudio & CTA (42.75 a 50.25s / frames 2565 a 3015) */}
      <Sequence from={2565} durationInFrames={450} name="Cena 7 - Encerramento e CTA">
        <PlaquinhaScene7ClosingCTA />
      </Sequence>
    </div>
  );
};


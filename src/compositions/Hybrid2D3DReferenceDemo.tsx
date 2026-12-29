import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import {
  Scene,
  ParallaxLayer,
  Character2D,
  StylizedObject3D,
  AnimatedCaption,
  MotionPreset,
} from '../components/hybrid2d3d';

export const Hybrid2D3DReferenceDemo: React.FC = () => {
  const frame = useCurrentFrame();

  // Orquestração de câmera com push-in cinematográfico
  const cameraZoom = interpolate(frame, [0, 90, 180], [1.0, 1.15, 1.25], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraPanY = interpolate(frame, [0, 90, 180], [0, -30, -50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Expressão dinâmica do personagem ao longo da narrativa
  let eyes: any = 'normal';
  let mouth: any = 'neutral';
  let sweatDrop = false;
  let headTurn = 0;
  let bodyType: any = 'sitting';

  if (frame < 50) {
    // Foco concentrado assinando o papel
    eyes = 'looking-down';
    mouth = 'neutral';
    headTurn = -0.2;
  } else if (frame < 110) {
    // Leve hesitação e ansiedade cômica
    eyes = 'worried';
    mouth = 'wavy';
    sweatDrop = true;
    headTurn = Math.sin(frame * 0.1) * 0.4;
  } else {
    // Alívio e choque positivo com a notificação do celular
    eyes = 'wide';
    mouth = 'smile';
    sweatDrop = false;
    bodyType = 'holdingPhone';
    headTurn = 0.1;
  }

  // Piscar de olhos procedural
  if (frame % 85 >= 42 && frame % 85 <= 46) {
    eyes = 'blink';
  }

  return (
    <Scene
      width={1080}
      height={1920}
      backgroundColor="#211511"
      paperTexture={true}
      paperTextureOpacity={0.08}
      camera={{
        type: 'perspective',
        fov: 52,
        zoom: cameraZoom,
        pan: [0, cameraPanY],
        subtleShake: {
          enabled: frame > 115 && frame < 145, // Tremor de impacto quando 10 milhões aparecem
          intensity: 1.2,
        },
      }}
      light={{
        warmSunlight: true,
        sunlightIntensity: 0.9,
        dustParticles: true,
        dustParticleCount: 32,
      }}
    >
      {/* ========================================================= */}
      {/* CAMADA 1: BACKGROUND (Z: +350) — Parede, Porta e Closet    */}
      {/* ========================================================= */}
      <ParallaxLayer z={350} id="background-layer">
        {/* Papel de parede listrado clássico estilizado */}
        <svg width="1080" height="1920" style={{ position: 'absolute', top: 0, left: 0 }}>
          <defs>
            <pattern id="stripedWall" width="60" height="60" patternUnits="userSpaceOnUse">
              <rect width="30" height="60" fill="#32221b" />
              <rect x="30" width="30" height="60" fill="#291a14" />
            </pattern>
          </defs>
          <rect width="1080" height="1350" fill="url(#stripedWall)" />

          {/* Rodapé de madeira */}
          <rect x="0" y="1320" width="1080" height="40" fill="#4e342e" stroke="#1c1514" strokeWidth="4" />

          {/* Piso parquet de madeira com tábuas diagonais */}
          <rect x="0" y="1360" width="1080" height="560" fill="#5d4037" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={`floor-${i}`}
              x1={-200 + i * 110}
              y1={1360}
              x2={100 + i * 110}
              y2={1920}
              stroke="#3e2723"
              strokeWidth="4"
              opacity={0.6}
            />
          ))}
        </svg>

        {/* Closet aberto com roupas penduradas (como na referência) */}
        <StylizedObject3D type="closet" x={240} y={1050} scale={1.1} />

        {/* Porta do quarto/escritório ao fundo */}
        <StylizedObject3D type="door" x={860} y={1020} scale={1.05} />
      </ParallaxLayer>

      {/* ========================================================= */}
      {/* CAMADA 2: MIDGROUND (Z: 0) — Personagem e Mesa de Trabalho */}
      {/* ========================================================= */}
      <ParallaxLayer z={0} id="character-and-desk-layer">
        {/* Personagem 2D sentado à mesa com anatomia 100% íntegra */}
        <Character2D
          x={540}
          y={1180}
          scale={1.22}
          expression={{
            eyes,
            mouth,
            sweatDrop,
            eyebrowsAngle: sweatDrop ? 12 : 0,
            blush: frame > 120,
          }}
          headTurn={headTurn}
          bodyType={bodyType}
          clothesColor="#385341"
          hairColor="#2c1d18"
          skinColor="#fed8b8"
        />

        {/* Mesa de madeira em perspectiva 2.5D na frente do corpo */}
        <StylizedObject3D type="desk" x={540} y={1480} scale={1.28} />

        {/* Contrato de papel com linhas e assinatura azul na mesa */}
        <StylizedObject3D
          type="paper"
          x={420}
          y={1410}
          scale={0.95}
          rotationZ={-8}
        />

        {/* Planta suculenta em vaso de terracota no canto da mesa */}
        <StylizedObject3D
          type="plant"
          x={840}
          y={1360}
          scale={1.0}
        />
      </ParallaxLayer>

      {/* ========================================================= */}
      {/* CAMADA 3: FOREGROUND (Z: -180) — Vinheta de Proximidade     */}
      {/* ========================================================= */}
      <ParallaxLayer z={-180} id="foreground-layer">
        {/* Luz de borda e sombra frontal suave */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '1080px',
            height: '1920px',
            background: 'radial-gradient(circle at 50% 60%, rgba(0,0,0,0) 65%, rgba(15,8,5,0.45) 100%)',
            pointerEvents: 'none',
          }}
        />
      </ParallaxLayer>

      {/* ========================================================= */}
      {/* LEGENDAS CINÉTICAS (Z: -300) — Estilo Refletido do Vídeo  */}
      {/* ========================================================= */}
      <AnimatedCaption
        text="EM UM DIA SÓ"
        preset="textPop"
        startFrame={10}
        durationInFrames={45}
        fontSize={72}
        color="#ffffff"
        outlineColor="#18100d"
        outlineWidth={9}
        y={380}
      />

      <AnimatedCaption
        text="VOCÊ ASSINA NA"
        preset="captionSlide"
        startFrame={60}
        durationInFrames={50}
        fontSize={66}
        color="#ffffff"
        outlineColor="#18100d"
        outlineWidth={9}
        y={380}
      />

      <AnimatedCaption
        text="DEZ MILHÕES!"
        preset="textPop"
        startFrame={115}
        durationInFrames={65}
        fontSize={80}
        color="#ffd54f" // Destaque dourado
        outlineColor="#18100d"
        outlineWidth={10}
        y={370}
      />
    </Scene>
  );
};


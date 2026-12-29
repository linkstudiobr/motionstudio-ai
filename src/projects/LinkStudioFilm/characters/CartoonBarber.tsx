/**
 * src/projects/LinkStudioFilm/characters/CartoonBarber.tsx
 *
 * Personagem Cartoon Completo — O Barbeiro Proprietário
 * Anatomia completa estilizada:
 * - Cabeça, orelhas, penteado pompadour moderno com fade lateral
 * - Olhos expressivos com pálpebras, íris castanho-escura e sobrancelhas animadas
 * - Nariz desenhado com volume e boca articulada (preocupação, neutro, sorriso largo)
 * - Braços com mangas dobradas, avental de couro artesanal com fivelas douradas
 * - Relógio de pulso detalhado
 * - Calça jeans escura com dobras e sapatos de couro marrom
 */

import React from 'react';
import { interpolate } from 'remotion';

export type BarberMood = 'worried' | 'checking_watch' | 'welcoming' | 'cutting_hair' | 'happy_proud';

export interface CartoonBarberProps {
  frame: number;
  mood?: BarberMood;
  scale?: number;
  x?: number;
  y?: number;
  facing?: 'left' | 'right';
  armActionProgress?: number; // 0 a 1 para animação de gestos
  style?: React.CSSProperties;
}

export const CartoonBarber: React.FC<CartoonBarberProps> = ({
  frame,
  mood = 'worried',
  scale = 1,
  x = 0,
  y = 0,
  facing = 'right',
  armActionProgress = 0,
  style,
}) => {
  const isFlipped = facing === 'left';

  // 1. Respiração e micromovimentos orgânicos
  const breathe = Math.sin(frame * 0.08) * 3;
  const blink = (frame % 130 > 125) ? 0.1 : 1.0; // Piscar de olhos natural

  // 2. Sobrancelhas e boca conforme o estado emocional
  let eyebrowOffset = 0;
  let mouthPath = 'M 92 118 Q 100 118 108 118'; // Neutro
  let eyeShape = 6; // Raio vertical do olho

  if (mood === 'worried') {
    eyebrowOffset = Math.sin(frame * 0.06) * 2 - 3; // Sobrancelhas franzidas/inclinadas
    mouthPath = 'M 92 120 Q 100 114 108 120'; // Boca curvada para baixo (triste/preocupado)
  } else if (mood === 'checking_watch') {
    eyebrowOffset = -2;
    mouthPath = 'M 93 118 Q 100 116 107 118';
  } else if (mood === 'welcoming') {
    eyebrowOffset = 4; // Sobrancelhas erguidas de surpresa/alegria
    mouthPath = 'M 90 116 Q 100 128 110 116'; // Sorriso receptivo
  } else if (mood === 'cutting_hair') {
    eyebrowOffset = 1;
    mouthPath = 'M 91 117 Q 100 125 109 117'; // Sorriso concentrado
  } else if (mood === 'happy_proud') {
    eyebrowOffset = 3;
    mouthPath = 'M 88 115 Q 100 132 112 115 Z'; // Sorriso amplo com dentes
  }

  // 3. Gestos de braços
  // Braço direito (frente)
  let rightArmRotation = -10;
  let rightForearmRotation = 25;
  // Braço esquerdo (fundo) com postura relaxada ao lado do corpo
  let leftArmRotation = 14;
  let leftForearmRotation = 12;

  if (mood === 'checking_watch') {
    // Ergue o braço direito para ver o relógio com postura confiante
    rightArmRotation = -50 + Math.sin(frame * 0.1) * 3;
    rightForearmRotation = -90;
    // Braço esquerdo descansa naturalmente ao lado do quadril com mão visível
    leftArmRotation = 12;
    leftForearmRotation = 15;
  } else if (mood === 'worried') {
    // Mão no queixo ou tronco em preocupação, braço esquerdo em repouso
    leftArmRotation = 15;
    leftForearmRotation = 18;
  } else if (mood === 'welcoming') {
    // Acena e estende a mão para cumprimentar
    rightArmRotation = -40 + Math.sin(frame * 0.2) * 15;
    rightForearmRotation = -35;
    leftArmRotation = 10;
    leftForearmRotation = 12;
  } else if (mood === 'cutting_hair') {
    // Postura ergonômica profissional de barbeiro:
    // Mão esquerda eleva o pente e sustenta a mecha no topo da cabeça do cliente
    // Mão direita opera a tesoura abrindo e fechando nos fios de cabelo
    const snip = Math.sin(frame * 0.4) * 8;
    rightArmRotation = -48 + snip;
    rightForearmRotation = -40 - snip * 0.5;
    leftArmRotation = -55;
    leftForearmRotation = -35;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        transformOrigin: 'top left',
        width: '200px',
        height: '420px',
        pointerEvents: 'none',
        zIndex: 20,
        ...style,
      }}
    >
      <svg width="200" height="420" viewBox="0 0 200 420" style={{ overflow: 'visible' }}>
        <g transform={isFlipped ? 'translate(200, 0) scale(-1, 1)' : undefined}>
          <defs>
            {/* Gradiente da pele */}
            <linearGradient id="barberSkin" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAD4B2" />
              <stop offset="100%" stopColor="#E5B289" />
            </linearGradient>
            {/* Cabelo castanho escuro com brilho */}
            <linearGradient id="barberHair" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3E2723" />
              <stop offset="60%" stopColor="#2D1A16" />
              <stop offset="100%" stopColor="#1B0F0D" />
            </linearGradient>
            {/* Avental de couro marrom artesanal */}
            <linearGradient id="apronLeather" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8D5B36" />
              <stop offset="70%" stopColor="#6D4323" />
              <stop offset="100%" stopColor="#4E2E14" />
            </linearGradient>
            {/* Calça jeans índigo */}
            <linearGradient id="barberJeans" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2C3E50" />
              <stop offset="100%" stopColor="#1A252F" />
            </linearGradient>
            {/* Sapatos de couro */}
            <linearGradient id="leatherShoe" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5D4037" />
              <stop offset="100%" stopColor="#3E2723" />
            </linearGradient>
          </defs>

          {/* ================= CAMADA INFERIOR: PERNAS E SAPATOS ================= */}
          <g id="legs">
            {/* Perna Esquerda (Fundo) */}
            <path
              d="M 86 250 L 82 340 L 78 395"
              fill="none"
              stroke="url(#barberJeans)"
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* Sapato Esquerdo */}
            <path
              d="M 68 395 C 68 395 72 410 95 410 C 105 410 102 395 88 395 Z"
              fill="url(#leatherShoe)"
              stroke="#271815"
              strokeWidth="2"
            />

            {/* Perna Direita (Frente) */}
            <path
              d="M 114 250 L 118 340 L 122 395"
              fill="none"
              stroke="url(#barberJeans)"
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* Sapato Direito */}
            <path
              d="M 112 395 C 112 395 116 410 139 410 C 149 410 146 395 132 395 Z"
              fill="url(#leatherShoe)"
              stroke="#271815"
              strokeWidth="2"
            />
          </g>

          {/* ================= CAMADA MÉDIA: TRONCO, CAMISA E AVENTAL ================= */}
          <g id="torso" transform={`translate(0, ${breathe})`}>
            {/* Camisa Preta Base */}
            <path
              d="M 75 145 C 75 138 125 138 125 145 L 132 250 L 68 250 Z"
              fill="#1E293B"
              stroke="#0F172A"
              strokeWidth="2"
            />

            {/* Avental de Couro Profissional */}
            <path
              d="M 82 155 L 118 155 L 126 260 L 74 260 Z"
              fill="url(#apronLeather)"
              stroke="#3B2211"
              strokeWidth="2"
            />

            {/* Alças do Avental Cruzadas com Fivelas Douradas */}
            <line x1="84" y1="145" x2="84" y2="155" stroke="#4E2E14" strokeWidth="5" />
            <line x1="116" y1="145" x2="116" y2="155" stroke="#4E2E14" strokeWidth="5" />
            <circle cx="84" cy="155" r="3.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />
            <circle cx="116" cy="155" r="3.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" />

            {/* Bolso do Avental com Costuras Douradas e Pente/Tesoura Embutidos */}
            <rect
              x="84"
              y="190"
              width="32"
              height="36"
              rx="4"
              fill="#5A351B"
              stroke="#D97706"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            {/* Ponta da tesoura de barbeiro metálica saindo do bolso */}
            <line x1="90" y1="184" x2="96" y2="192" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="98" y1="182" x2="94" y2="192" stroke="#94A3B8" strokeWidth="3" />
          </g>

          {/* ================= CAMADA DE BRAÇOS ARTICULADOS ================= */}
          {/* Braço Esquerdo (Fundo) com Manga Dobrada e Antebraço Completo 100% Conectado */}
          <g id="leftArm" transform={`translate(74, ${150 + breathe}) rotate(${leftArmRotation})`}>
            {/* Ombro e Braço Superior (Camisa preta com dobra de manga e contorno sólido) */}
            <path d="M 0 0 L -10 42" fill="none" stroke="#0F172A" strokeWidth="18" strokeLinecap="round" />
            <path d="M 0 0 L -10 42" fill="none" stroke="#1E293B" strokeWidth="15" strokeLinecap="round" />
            <rect x="-19" y="34" width="18" height="10" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2" />

            {/* Antebraço Anatômico Completo com Contorno Escuro e Preenchimento Sólido */}
            <g transform={`translate(-10, 42) rotate(${leftForearmRotation})`}>
              {/* Contorno externo escuro para evitar qualquer descolamento visual */}
              <path d="M 0 -2 L -3 40" fill="none" stroke="#271815" strokeWidth="17" strokeLinecap="round" />
              {/* Base sólida de pele à prova de falhas */}
              <path d="M 0 -2 L -3 40" fill="none" stroke="#E5B289" strokeWidth="14" strokeLinecap="round" />
              <path d="M 0 -2 L -3 40" fill="none" stroke="url(#barberSkin)" strokeWidth="12" strokeLinecap="round" />

              {/* Mão Esquerda Articulada com Punho e Dedos */}
              <circle cx="-3" cy="45" r="9" fill="#271815" />
              <circle cx="-3" cy="45" r="8" fill="#E5B289" />
              <circle cx="-3" cy="45" r="7.5" fill="url(#barberSkin)" />
              {/* Dedos estilizados */}
              <circle cx="-8" cy="49" r="3" fill="#E5B289" stroke="#271815" strokeWidth="1" />
              <circle cx="-3" cy="51" r="3" fill="#E5B289" stroke="#271815" strokeWidth="1" />
              <circle cx="2" cy="49" r="3" fill="#E5B289" stroke="#271815" strokeWidth="1" />

              {/* Se estiver cortando cabelo, pente profissional preto elevando a mecha */}
              {mood === 'cutting_hair' && (
                <g transform="translate(-3, 45) rotate(-20)">
                  <rect x="-6" y="-3" width="36" height="8" rx="2" fill="#0F172A" />
                  {Array.from({ length: 8 }).map((_, pi) => (
                    <line key={pi} x1={-3 + pi * 4} y1="5" x2={-3 + pi * 4} y2="14" stroke="#E2E8F0" strokeWidth="1" />
                  ))}
                </g>
              )}
            </g>
          </g>

          {/* Braço Direito (Frente) 100% Conectado e Articulado */}
          <g id="rightArm" transform={`translate(126, ${150 + breathe}) rotate(${rightArmRotation})`}>
            {/* Ombro e Braço Superior (Camisa preta com dobra de manga e contorno sólido) */}
            <path d="M 0 0 L 10 42" fill="none" stroke="#0F172A" strokeWidth="18" strokeLinecap="round" />
            <path d="M 0 0 L 10 42" fill="none" stroke="#1E293B" strokeWidth="15" strokeLinecap="round" />
            <rect x="1" y="34" width="18" height="10" rx="3" fill="#334155" stroke="#0F172A" strokeWidth="2" />

            {/* Antebraço com Relógio de Pulso */}
            <g transform={`translate(10, 42) rotate(${rightForearmRotation})`}>
              {/* Contorno externo escuro e base de pele */}
              <path d="M 0 -2 L 2 40" fill="none" stroke="#271815" strokeWidth="17" strokeLinecap="round" />
              <path d="M 0 -2 L 2 40" fill="none" stroke="#E5B289" strokeWidth="14" strokeLinecap="round" />
              <path d="M 0 -2 L 2 40" fill="none" stroke="url(#barberSkin)" strokeWidth="12" strokeLinecap="round" />

              {/* Relógio de Pulso Dourado */}
              <rect x="-5" y="24" width="14" height="7" rx="2" fill="#D97706" stroke="#271815" strokeWidth="1" />
              <circle cx="2" cy="27.5" r="5" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
              <line x1="2" y1="27.5" x2="2" y2="25" stroke="#1E293B" strokeWidth="1" />
              <line x1="2" y1="27.5" x2="4" y2="27.5" stroke="#1E293B" strokeWidth="1" />

              {/* Mão e Dedos Articulados */}
              <circle cx="2" cy="46" r="9" fill="#271815" />
              <circle cx="2" cy="46" r="8" fill="#E5B289" />
              <circle cx="2" cy="46" r="7.5" fill="url(#barberSkin)" />
              {/* Dedos estilizados */}
              <circle cx="-3" cy="50" r="3" fill="#E5B289" stroke="#271815" strokeWidth="1" />
              <circle cx="2" cy="52" r="3" fill="#E5B289" stroke="#271815" strokeWidth="1" />
              <circle cx="7" cy="50" r="3" fill="#E5B289" stroke="#271815" strokeWidth="1" />

              {/* Se estiver cortando cabelo, tesoura na mão */}
              {mood === 'cutting_hair' && (
                <g transform="translate(4, 46) rotate(45)">
                  <line x1="-12" y1="0" x2="16" y2="-4" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
                  <line x1="-12" y1="0" x2="16" y2="4" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="-12" cy="-4" r="5" fill="none" stroke="#D97706" strokeWidth="2" />
                  <circle cx="-12" cy="4" r="5" fill="none" stroke="#D97706" strokeWidth="2" />
                </g>
              )}
            </g>
          </g>

          {/* ================= CAMADA DA CABEÇA, ROSTO E CABELO ================= */}
          <g id="head" transform={`translate(0, ${breathe * 0.7})`}>
            {/* Pescoço */}
            <rect x="92" y="128" width="16" height="24" rx="6" fill="url(#barberSkin)" />

            {/* Orelhas */}
            <circle cx="72" cy="102" r="8" fill="url(#barberSkin)" />
            <circle cx="128" cy="102" r="8" fill="url(#barberSkin)" />

            {/* Cabeça / Formato Facial */}
            <path
              d="M 74 95 C 74 65 126 65 126 95 C 126 128 116 138 100 138 C 84 138 74 128 74 95 Z"
              fill="url(#barberSkin)"
              stroke="#D4A373"
              strokeWidth="1.5"
            />

            {/* Barba Elegante & Bem Aparada (Estilo Barbearia Premium) */}
            <path
              d="M 76 96 C 76 132 86 142 100 142 C 114 142 124 132 124 96 C 120 110 112 126 100 126 C 88 126 80 110 76 96 Z"
              fill="url(#barberHair)"
            />

            {/* Olhos Expressivos (com piscar natural) */}
            <g transform={`scale(1, ${blink})`} style={{ transformOrigin: '100px 98px' }}>
              {/* Olho Esquerdo */}
              <ellipse cx="88" cy="98" rx="5" ry={eyeShape} fill="#FFFFFF" />
              <circle cx="89" cy="98" r="3.2" fill="#3E2723" />
              <circle cx="90.5" cy="96.5" r="1.2" fill="#FFFFFF" />

              {/* Olho Direito */}
              <ellipse cx="112" cy="98" rx="5" ry={eyeShape} fill="#FFFFFF" />
              <circle cx="111" cy="98" r="3.2" fill="#3E2723" />
              <circle cx="112.5" cy="96.5" r="1.2" fill="#FFFFFF" />
            </g>

            {/* Sobrancelhas Animadas Expressando Emoção */}
            <path
              d={`M 83 ${88 + eyebrowOffset} Q 88 ${85 + eyebrowOffset} 94 ${87 + eyebrowOffset}`}
              fill="none"
              stroke="url(#barberHair)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d={`M 106 ${87 + eyebrowOffset} Q 112 ${85 + eyebrowOffset} 117 ${88 + eyebrowOffset}`}
              fill="none"
              stroke="url(#barberHair)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Nariz Definido */}
            <path
              d="M 100 94 L 98 107 L 104 107"
              fill="none"
              stroke="#C68B59"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Bigode Elegante */}
            <path
              d="M 91 113 Q 100 111 109 113 C 104 116 96 116 91 113 Z"
              fill="url(#barberHair)"
            />

            {/* Boca Animada */}
            <path
              d={mouthPath}
              fill={mood === 'happy_proud' ? '#991B1B' : 'none'}
              stroke="#5C2418"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Penteado Pompadour Volumoso Moderno */}
            <path
              d="M 72 88 C 68 62 82 45 100 45 C 120 45 132 60 128 88 C 124 74 114 62 100 62 C 86 62 76 74 72 88 Z"
              fill="url(#barberHair)"
            />
            {/* Volume de Topete Superior */}
            <path
              d="M 78 68 C 82 40 115 36 122 55 C 114 48 95 48 88 56 Z"
              fill="#5D4037"
              opacity="0.8"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};


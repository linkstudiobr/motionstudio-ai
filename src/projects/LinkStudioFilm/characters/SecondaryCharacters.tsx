/**
 * src/projects/LinkStudioFilm/characters/SecondaryCharacters.tsx
 *
 * Personagens Secundários Cartoon com Anatomia Completa:
 * - PedestreMulher: Passando na calçada na Cena 1
 * - PedestreHomem: Passando na calçada na Cena 1
 * - GarcomRestaurante: Recebendo cliente no restaurante (Cena 4)
 * - MedicaClinica: Atendendo na clínica de saúde (Cena 4)
 * - VendedoraModa: Atendendo cliente com sacolas na boutique (Cena 4)
 * - ClienteSentadoBarbearia: Cliente cortando cabelo na cadeira (Cena 5)
 */

import React from 'react';

// ================= 1. PEDESTRE MULHER (CENA 1) =================
export const PedestrianWoman: React.FC<{ frame: number; x: number; y: number; scale?: number }> = ({
  frame,
  x,
  y,
  scale = 1,
}) => {
  const walkPhase = frame * 0.16;
  const leg1 = Math.sin(walkPhase) * 24;
  const leg2 = Math.sin(walkPhase + Math.PI) * 24;

  return (
    <div style={{ position: 'absolute', transform: `translate(${x}px, ${y}px) scale(${scale})`, pointerEvents: 'none' }}>
      <svg width="140" height="360" viewBox="0 0 140 360">
        <defs>
          <linearGradient id="womanSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCD5B5" />
            <stop offset="100%" stopColor="#E6B894" />
          </linearGradient>
          <linearGradient id="womanHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8D6E63" />
            <stop offset="100%" stopColor="#4E342E" />
          </linearGradient>
        </defs>

        {/* Pernas com Calça Jeans Clara */}
        <g transform={`translate(60, 220) rotate(${leg2})`}>
          <line x1="0" y1="0" x2="-2" y2="110" stroke="#60A5FA" strokeWidth="16" strokeLinecap="round" />
          <ellipse cx="-2" cy="115" rx="8" ry="5" fill="#3B82F6" />
        </g>
        <g transform={`translate(75, 220) rotate(${leg1})`}>
          <line x1="0" y1="0" x2="2" y2="110" stroke="#60A5FA" strokeWidth="16" strokeLinecap="round" />
          <ellipse cx="2" cy="115" rx="8" ry="5" fill="#3B82F6" />
        </g>

        {/* Tronco & Casaco Coral */}
        <path d="M 52 135 C 52 128 84 128 84 135 L 88 225 L 48 225 Z" fill="#F43F5E" />
        {/* Bolsa de Ombro */}
        <path d="M 45 150 L 52 205 L 38 205 Z" fill="#78350F" />
        <rect x="36" y="200" width="18" height="16" rx="3" fill="#B45309" />

        {/* Braços balançando */}
        <line x1="52" y1="140" x2="45" y2="185" stroke="#F43F5E" strokeWidth="12" strokeLinecap="round" />
        <line x1="84" y1="140" x2="92" y2="185" stroke="#F43F5E" strokeWidth="12" strokeLinecap="round" />

        {/* Cabeça e Cabelos Longos */}
        <circle cx="68" cy="85" r="7" fill="url(#womanSkin)" />
        <circle cx="68" cy="88" r="22" fill="url(#womanSkin)" />
        <ellipse cx="68" cy="90" rx="3" ry="4" fill="#1E293B" />
        {/* Cabelo Longo balançando com a caminhada */}
        <path
          d={`M 50 82 C 48 55 88 55 86 82 C 90 115 94 ${145 + Math.sin(walkPhase) * 6} 78 150 C 60 145 52 110 50 82 Z`}
          fill="url(#womanHair)"
        />
      </svg>
    </div>
  );
};

// ================= 2. GARÇOM DO RESTAURANTE (CENA 4) =================
export const RestaurantWaiter: React.FC<{ frame: number; x: number; y: number; scale?: number }> = ({
  frame,
  x,
  y,
  scale = 1,
}) => {
  const breathe = Math.sin(frame * 0.1) * 3;

  return (
    <div style={{ position: 'absolute', transform: `translate(${x}px, ${y}px) scale(${scale})`, pointerEvents: 'none' }}>
      <svg width="160" height="380" viewBox="0 0 160 380">
        {/* Calça Social Preta */}
        <line x1="70" y1="230" x2="68" y2="350" stroke="#0F172A" strokeWidth="18" strokeLinecap="round" />
        <line x1="90" y1="230" x2="92" y2="350" stroke="#0F172A" strokeWidth="18" strokeLinecap="round" />
        <ellipse cx="66" cy="355" rx="10" ry="6" fill="#000000" />
        <ellipse cx="94" cy="355" rx="10" ry="6" fill="#000000" />

        {/* Camisa Branca e Avental de Garçom Preto com Gravata Borboleta */}
        <path d="M 58 135 L 102 135 L 106 235 L 54 235 Z" fill="#F8FAFC" />
        <path d="M 64 165 L 96 165 L 102 245 L 58 245 Z" fill="#0F172A" />
        <polygon points="76,140 84,140 80,146" fill="#0F172A" /> {/* Gravata */}

        {/* Braço Direito segurando Cardápio Dourado */}
        <g transform="translate(100, 140) rotate(-40)">
          <line x1="0" y1="0" x2="0" y2="40" stroke="#F8FAFC" strokeWidth="14" strokeLinecap="round" />
          <g transform="translate(0, 40) rotate(-40)">
            <line x1="0" y1="0" x2="0" y2="35" stroke="#FCD5B5" strokeWidth="12" strokeLinecap="round" />
            {/* Cardápio do Restaurante */}
            <rect x="-8" y="25" width="28" height="42" rx="3" fill="#D97706" stroke="#FEF08A" strokeWidth="1.5" />
            <line x1="-3" y1="36" x2="15" y2="36" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="-3" y1="46" x2="10" y2="46" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        </g>

        {/* Cabeça e Sorriso Acolhedor */}
        <g transform={`translate(0, ${breathe})`}>
          <circle cx="80" cy="85" r="22" fill="#FCD5B5" />
          <circle cx="88" cy="82" r="3" fill="#0F172A" />
          {/* Cabelo curto penteado */}
          <path d="M 62 80 C 60 55 98 55 98 75 C 92 65 72 65 62 80 Z" fill="#1E293B" />
          {/* Sorriso simpático */}
          <path d="M 80 95 Q 86 102 92 95" fill="none" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

// ================= 2.1 PEDESTRE HOMEM COM CELULAR (CENA 1) =================
export const PedestrianMan: React.FC<{ frame: number; x: number; y: number; scale?: number }> = ({
  frame,
  x,
  y,
  scale = 1,
}) => {
  const walkPhase = frame * 0.17 + 1.2;
  const leg1 = Math.sin(walkPhase) * 26;
  const leg2 = Math.sin(walkPhase + Math.PI) * 26;
  const armSwing = Math.sin(walkPhase) * 20;

  return (
    <div style={{ position: 'absolute', transform: `translate(${x}px, ${y}px) scale(${scale})`, pointerEvents: 'none' }}>
      <svg width="150" height="370" viewBox="0 0 150 370">
        {/* Pernas com Calça Chino Bege */}
        <g transform={`translate(65, 220) rotate(${leg1}, 0, 0)`}>
          <line x1="0" y1="0" x2="0" y2="120" stroke="#D97706" strokeWidth="18" strokeLinecap="round" />
          <ellipse cx="6" cy="122" rx="14" ry="7" fill="#1E293B" />
        </g>
        <g transform={`translate(85, 220) rotate(${leg2}, 0, 0)`}>
          <line x1="0" y1="0" x2="0" y2="120" stroke="#B45309" strokeWidth="18" strokeLinecap="round" />
          <ellipse cx="6" cy="122" rx="14" ry="7" fill="#0F172A" />
        </g>

        {/* Tronco com Camisa Polo Azul Marinho */}
        <path d="M 52 125 L 98 125 L 102 230 L 48 230 Z" fill="#1E3A8A" />

        {/* Braço Direito segurando Celular olhando rápido */}
        <g transform="translate(94, 130) rotate(-35)">
          <line x1="0" y1="0" x2="0" y2="40" stroke="#1E3A8A" strokeWidth="14" strokeLinecap="round" />
          <g transform="translate(0, 40) rotate(-45)">
            <line x1="0" y1="0" x2="0" y2="35" stroke="#FCD5B5" strokeWidth="12" strokeLinecap="round" />
            <rect x="-6" y="25" width="16" height="26" rx="2" fill="#020617" stroke="#38BDF8" strokeWidth="1" />
          </g>
        </g>

        {/* Braço Esquerdo balançando */}
        <g transform={`translate(55, 130) rotate(${armSwing})`}>
          <line x1="0" y1="0" x2="0" y2="40" stroke="#172554" strokeWidth="14" strokeLinecap="round" />
          <line x1="0" y1="40" x2="0" y2="75" stroke="#FCD5B5" strokeWidth="12" strokeLinecap="round" />
        </g>

        {/* Cabeça e Cabelo */}
        <circle cx="75" cy="80" r="23" fill="#FCD5B5" />
        <circle cx="84" cy="78" r="3" fill="#0F172A" />
        <path d="M 55 75 C 52 50 95 50 95 72 C 88 64 68 64 55 75 Z" fill="#451A03" />
      </svg>
    </div>
  );
};

// ================= 3. MÉDICA DA CLÍNICA (CENA 4) =================
export const ClinicDoctor: React.FC<{ frame: number; x: number; y: number; scale?: number }> = ({
  frame,
  x,
  y,
  scale = 1,
}) => {
  const breathe = Math.sin(frame * 0.09) * 2.5;

  return (
    <div style={{ position: 'absolute', transform: `translate(${x}px, ${y}px) scale(${scale})`, pointerEvents: 'none' }}>
      <svg width="160" height="380" viewBox="0 0 160 380">
        {/* Calça Clara e Sapatos Brancos */}
        <line x1="68" y1="235" x2="66" y2="350" stroke="#E2E8F0" strokeWidth="16" strokeLinecap="round" />
        <line x1="88" y1="235" x2="90" y2="350" stroke="#E2E8F0" strokeWidth="16" strokeLinecap="round" />
        <ellipse cx="64" cy="355" rx="9" ry="5" fill="#FFFFFF" stroke="#CBD5E1" />
        <ellipse cx="92" cy="355" rx="9" ry="5" fill="#FFFFFF" stroke="#CBD5E1" />

        {/* Jaleco Branco com Estetoscópio */}
        <path d="M 54 135 L 102 135 L 108 260 L 48 260 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        {/* Gola do Jaleco */}
        <polygon points="78,135 70,165 78,165" fill="#0284C7" />
        <polygon points="78,135 86,165 78,165" fill="#0284C7" />
        {/* Estetoscópio no Pescoço */}
        <path d="M 64 140 C 64 175 92 175 92 140" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="78" cy="180" r="5" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.5" />

        {/* Prancheta Médica na Mão */}
        <g transform="translate(95, 175) rotate(-15)">
          <rect x="0" y="0" width="30" height="42" rx="3" fill="#D97706" />
          <rect x="2" y="4" width="26" height="34" rx="2" fill="#FFFFFF" />
          <line x1="6" y1="12" x2="22" y2="12" stroke="#0284C7" strokeWidth="2" />
          <line x1="6" y1="18" x2="18" y2="18" stroke="#64748B" strokeWidth="2" />
          <line x1="6" y1="24" x2="20" y2="24" stroke="#64748B" strokeWidth="2" />
        </g>

        {/* Cabeça e Cabelos Presos com Estilo Profissional */}
        <g transform={`translate(0, ${breathe})`}>
          <circle cx="78" cy="85" r="22" fill="#FCD5B5" />
          <circle cx="85" cy="84" r="3" fill="#1E293B" />
          <path d="M 58 80 C 58 55 98 55 98 75 C 92 68 70 68 58 80 Z" fill="#92400E" />
          <circle cx="60" cy="72" r="12" fill="#92400E" /> {/* Coque */}
          <path d="M 76 96 Q 84 102 90 96" fill="none" stroke="#BE123C" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

// ================= 4. CLIENTE SENTADO NA CADEIRA DA BARBEARIA (CENA 5) =================
export const SeatedBarberClient: React.FC<{ frame: number; x: number; y: number; scale?: number }> = ({
  frame,
  x,
  y,
  scale = 1,
}) => {
  return (
    <div style={{ position: 'absolute', transform: `translate(${x}px, ${y}px) scale(${scale})`, pointerEvents: 'none' }}>
      <svg width="220" height="340" viewBox="0 0 220 340">
        {/* Cadeira de Barbeiro Clássica em Couro Bordô com Pistão Cromado */}
        <ellipse cx="110" cy="320" rx="45" ry="12" fill="#64748B" stroke="#334155" strokeWidth="3" />
        <rect x="104" y="250" width="12" height="70" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        {/* Assento de Couro */}
        <rect x="65" y="235" width="90" height="25" rx="8" fill="#881337" stroke="#4C0519" strokeWidth="3" />
        {/* Encosto de Couro Reclinado */}
        <rect x="55" y="145" width="25" height="95" rx="8" fill="#881337" stroke="#4C0519" strokeWidth="3" />
        {/* Apoio de Cabeça */}
        <rect x="52" y="115" width="22" height="25" rx="6" fill="#881337" stroke="#4C0519" strokeWidth="2" />

        {/* Corpo do Cliente Sentado com Capa de Corte Preta/Listrada */}
        <path
          d="M 68 140 C 68 130 115 130 120 140 L 155 240 L 65 240 Z"
          fill="#1E293B"
          stroke="#0F172A"
          strokeWidth="2"
        />
        {/* Listras sutis da capa de corte */}
        <line x1="85" y1="140" x2="95" y2="240" stroke="#334155" strokeWidth="2" />
        <line x1="105" y1="140" x2="125" y2="240" stroke="#334155" strokeWidth="2" />

        {/* Cabeça do Cliente Inclinada Aproveitando o Atendimento */}
        <circle cx="85" cy="112" r="20" fill="#FCD5B5" />
        <circle cx="92" cy="110" r="2.8" fill="#1E293B" />
        <path d="M 68 105 C 68 85 104 85 104 105 Z" fill="#451A03" />
        {/* Sorriso satisfeito */}
        <path d="M 86 122 Q 92 128 98 122" fill="none" stroke="#6B21A8" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

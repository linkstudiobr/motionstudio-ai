/**
 * src/projects/LinkStudioFilm/environments/CommercialStreetView.tsx
 *
 * Cenário 2D Completo em Perspectiva — Rua Comercial & Fachada da Barbearia
 * - Camada 1: Céu e silhuetas de edifícios urbanos ao fundo
 * - Camada 2: Pista com carros passando ao fundo (carrinho vermelho, táxi, sedã)
 * - Camada 3: Árvores com folhagem balançando suavemente e postes clássicos
 * - Camada 4: Calçada com meio-fio e textura
 * - Camada 5: Fachada da Barbearia (Toldo listrado, letreiro em relevo dourado "BARBER SHOP",
 *             vitrine ampla de vidro com reflexos e interior visível)
 */

import React from 'react';

export interface CommercialStreetViewProps {
  frame: number;
  cameraPanX?: number; // Deslocamento horizontal de câmera
  zoom?: number;
  barberOpen?: boolean;
}

export const CommercialStreetView: React.FC<CommercialStreetViewProps> = ({
  frame,
  cameraPanX = 0,
  zoom = 1,
  barberOpen = true,
}) => {
  // Posição contínua dos carros ao fundo
  const redCarX = ((frame * 8) % 1800) - 200;
  const taxiX = (((frame + 120) * 9.5) % 1900) - 250;
  const treeSway = Math.sin(frame * 0.05) * 4;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#0F172A',
        transform: `scale(${zoom}) translate(${cameraPanX}px, 0px)`,
        transformOrigin: '50% 60%',
      }}
    >
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ width: '100%', height: '100%' }}>
        <defs>
          {/* Céu Crepuscular Urbano Elegante */}
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="45%" stopColor="#334155" />
            <stop offset="75%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>

          {/* Fachada da Barbearia: Tijolos elegantes e moldura de madeira */}
          <linearGradient id="barberWall" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1C1917" />
            <stop offset="50%" stopColor="#292524" />
            <stop offset="100%" stopColor="#1C1917" />
          </linearGradient>

          {/* Dourado Nobre para Letreiros e Detalhes */}
          <linearGradient id="goldPlate" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          {/* Vidro da Vitrine com Brilho Diagonal */}
          <linearGradient id="glassReflection" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="60%" stopColor="rgba(56,189,248,0.12)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
          </linearGradient>
        </defs>

        {/* ================= 1. CÉU E EDIFÍCIOS AO FUNDO ================= */}
        <rect x="0" y="0" width="1080" height="1100" fill="url(#skyGrad)" />

        {/* Silhueta de Edifícios Distantes (Paralaxe Lenta) */}
        <g opacity="0.35">
          <rect x="50" y="380" width="160" height="720" fill="#1E293B" />
          <rect x="230" y="320" width="190" height="780" fill="#0F172A" />
          <rect x="440" y="420" width="170" height="680" fill="#1E293B" />
          <rect x="630" y="280" width="220" height="820" fill="#0F172A" />
          <rect x="870" y="350" width="180" height="750" fill="#1E293B" />
          {/* Janelinhas iluminadas aleatórias */}
          {Array.from({ length: 45 }).map((_, i) => (
            <rect
              key={i}
              x={70 + (i % 9) * 105}
              y={380 + Math.floor(i / 9) * 80}
              width="18"
              height="28"
              rx="2"
              fill={i % 3 === 0 ? '#FDE047' : '#475569'}
              opacity={i % 3 === 0 ? 0.8 : 0.3}
            />
          ))}
        </g>

        {/* ================= 2. PISTA & CARROS PASSANDO AO FUNDO ================= */}
        <rect x="0" y="1050" width="1080" height="220" fill="#1E293B" />
        {/* Faixa branca tracejada da pista */}
        <line x1="0" y1="1160" x2="1080" y2="1160" stroke="#F8FAFC" strokeWidth="6" strokeDasharray="60 40" strokeDashoffset={-frame * 14} />

        {/* Carro Vermelho Passando */}
        <g transform={`translate(${redCarX}, 1070)`}>
          <rect x="0" y="25" width="160" height="40" rx="10" fill="#EF4444" />
          <polygon points="35,25 60,5 125,5 140,25" fill="#DC2626" />
          {/* Vidros */}
          <polygon points="40,23 62,8 90,8 90,23" fill="#93C5FD" />
          <polygon points="95,23 95,8 122,8 134,23" fill="#93C5FD" />
          {/* Rodas */}
          <circle cx="38" cy="65" r="16" fill="#0F172A" stroke="#64748B" strokeWidth="4" />
          <circle cx="122" cy="65" r="16" fill="#0F172A" stroke="#64748B" strokeWidth="4" />
        </g>

        {/* Táxi Amarelo Passando */}
        <g transform={`translate(${taxiX}, 1130)`}>
          <rect x="0" y="25" width="170" height="42" rx="10" fill="#FACC15" />
          <polygon points="35,25 60,6 130,6 148,25" fill="#EAB308" />
          {/* Letreiro Táxi */}
          <rect x="80" y="0" width="30" height="10" rx="3" fill="#0F172A" />
          <rect x="84" y="2" width="22" height="6" fill="#FFFFFF" />
          {/* Vidros */}
          <polygon points="40,23 62,9 92,9 92,23" fill="#93C5FD" />
          <polygon points="96,23 96,9 126,9 140,23" fill="#93C5FD" />
          {/* Rodas */}
          <circle cx="40" cy="67" r="16" fill="#0F172A" stroke="#475569" strokeWidth="4" />
          <circle cx="130" cy="67" r="16" fill="#0F172A" stroke="#475569" strokeWidth="4" />
        </g>

        {/* ================= 3. CALÇADA COM MEIO-FIO ================= */}
        <rect x="0" y="1270" width="1080" height="650" fill="#334155" />
        <line x1="0" y1="1270" x2="1080" y2="1270" stroke="#64748B" strokeWidth="12" />
        {/* Placas da Calçada */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1="0" y1={1270 + i * 85} x2="1080" y2={1270 + i * 85} stroke="#1E293B" strokeWidth="2.5" opacity="0.4" />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={i * 95} y1="1270" x2={i * 95} y2="1920" stroke="#1E293B" strokeWidth="2" opacity="0.3" />
        ))}

        {/* Árvore Urbana com Galhos e Folhagem Animada à Esquerda */}
        <g transform="translate(100, 950)">
          <path d="M 50 320 C 50 220 30 180 40 100 C 45 60 30 30 50 0" fill="none" stroke="#78350F" strokeWidth="24" strokeLinecap="round" />
          {/* Folhagens Verdes em Camadas */}
          <g transform={`rotate(${treeSway}, 50, 40)`}>
            <circle cx="40" cy="-30" r="85" fill="#15803D" />
            <circle cx="95" cy="-20" r="75" fill="#16A34A" />
            <circle cx="20" cy="40" r="75" fill="#22C55E" />
            <circle cx="75" cy="35" r="70" fill="#15803D" />
          </g>
        </g>

        {/* Poste de Iluminação Colonial à Direita */}
        <g transform="translate(980, 880)">
          <rect x="0" y="120" width="16" height="390" rx="4" fill="#0F172A" />
          <path d="M -30 120 C 0 80 16 80 40 120 Z" fill="#0F172A" />
          {/* Luminária com Lâmpada Acesa e Glow */}
          <polygon points="-20,120 20,120 12,175 -12,175" fill="#FEF08A" opacity="0.9" />
          <circle cx="0" cy="150" r="85" fill="radial-gradient(circle, rgba(254,240,138,0.3) 0%, transparent 70%)" />
        </g>

        {/* ================= 4. A FACHADA DA BARBEARIA ================= */}
        {/* Bloco do Edifício da Barbearia (Centro/Direita) */}
        <g transform="translate(240, 680)">
          {/* Parede de Tijolo Escuro Nobre */}
          <rect x="0" y="0" width="680" height="590" fill="url(#barberWall)" stroke="#0C0A09" strokeWidth="8" rx="8" />

          {/* Letreiro Superior com Moldura Dourada */}
          <rect x="40" y="30" width="600" height="110" rx="12" fill="#0F172A" stroke="url(#goldPlate)" strokeWidth="4" />
          {/* Texto em Relevo Dourado */}
          <text
            x="340"
            y="95"
            textAnchor="middle"
            fill="url(#goldPlate)"
            fontSize="48"
            fontWeight="900"
            letterSpacing="6"
            fontFamily="'Cinzel', 'Playfair Display', serif"
          >
            BARBER SHOP
          </text>
          <text
            x="340"
            y="125"
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="18"
            fontWeight="600"
            letterSpacing="8"
          >
            CLASSIC &amp; MODERN GROOMING
          </text>

          {/* Barber Pole Clássico Giratório na Fachada */}
          <g transform="translate(15, 170)">
            <rect x="0" y="0" width="22" height="180" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
            {/* Listras vermelhas e azuis animadas em espiral */}
            <g clipPath="url(#poleClip)">
              {Array.from({ length: 8 }).map((_, i) => (
                <polygon
                  key={i}
                  points={`0,${(i * 35 + frame * 3) % 200 - 40} 22,${(i * 35 + frame * 3) % 200 - 20} 22,${(i * 35 + frame * 3) % 200 - 5} 0,${(i * 35 + frame * 3) % 200 - 25}`}
                  fill={i % 2 === 0 ? '#EF4444' : '#3B82F6'}
                />
              ))}
            </g>
            <clipPath id="poleClip">
              <rect x="0" y="0" width="22" height="180" rx="10" />
            </clipPath>
          </g>

          {/* Toldo Retrô Listrado em Preto e Branco / Dourado */}
          <g transform="translate(40, 140)">
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points={`${i * 50},0 ${(i + 1) * 50},0 ${(i + 1) * 50 + 8},55 ${i * 50 - 8},55`}
                fill={i % 2 === 0 ? '#1E293B' : '#F59E0B'}
                stroke="#0F172A"
                strokeWidth="1.5"
              />
            ))}
          </g>

          {/* Vitrine Ampla de Vidro com Interior Visível */}
          <rect x="60" y="210" width="360" height="340" rx="8" fill="#1E293B" stroke="#78350F" strokeWidth="6" />
          {/* Luz Interna Quente da Barbearia */}
          <rect x="65" y="215" width="350" height="330" rx="6" fill="#FDE68A" opacity="0.15" />

          {/* Móveis Internos Visíveis Através da Vitrine */}
          {/* Espelho com moldura e bancada */}
          <rect x="110" y="240" width="120" height="180" rx="16" fill="#FEF08A" opacity="0.25" stroke="#D97706" strokeWidth="2" />
          <rect x="90" y="380" width="310" height="28" fill="#78350F" stroke="#451A03" strokeWidth="2" />

          {/* Cadeira de Barbeiro Retrô Vermelha Visível por Dentro */}
          <g transform="translate(230, 310)">
            <ellipse cx="60" cy="180" rx="35" ry="10" fill="#475569" />
            <rect x="56" y="130" width="8" height="50" fill="#94A3B8" />
            <rect x="25" y="115" width="70" height="18" rx="6" fill="#881337" />
            <rect x="20" y="55" width="20" height="65" rx="6" fill="#881337" />
          </g>

          {/* Reflexo Diagonal no Vidro da Vitrine */}
          <polygon points="70,215 160,215 280,545 190,545" fill="url(#glassReflection)" />

          {/* Porta de Entrada com Vidro e Maçaneta Dourada */}
          <g transform="translate(440, 210)">
            <rect x="0" y="0" width="180" height="375" rx="6" fill="#292524" stroke="#78350F" strokeWidth="6" />
            <rect x="16" y="25" width="148" height="230" rx="4" fill="#1E293B" stroke="#44403C" strokeWidth="3" />
            <polygon points="25,30 90,30 145,250 80,250" fill="url(#glassReflection)" />

            {/* Placa "ABERTO" Dourada na Porta */}
            <rect x="50" y="100" width="80" height="40" rx="4" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
            <text x="90" y="125" textAnchor="middle" fill="#F59E0B" fontSize="16" fontWeight="800">
              OPEN
            </text>

            {/* Maçaneta Dourada Articulada */}
            <circle cx="30" cy="275" r="8" fill="url(#goldPlate)" stroke="#78350F" strokeWidth="1.5" />
            <rect x="22" y="272" width="28" height="6" rx="2" fill="url(#goldPlate)" />

            {/* Sino de Bronze no Topo da Porta */}
            <g transform="translate(90, 8)">
              <polygon points="-8,0 8,0 12,14 -12,14" fill="#D97706" />
              <circle cx="0" cy="17" r="3" fill="#B45309" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};


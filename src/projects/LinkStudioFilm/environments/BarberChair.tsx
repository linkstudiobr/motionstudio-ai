/**
 * src/projects/LinkStudioFilm/environments/BarberChair.tsx
 *
 * Cadeira de Barbeiro Profissional Clássica & Estação de Atendimento Integrada
 * - Escala humana proporcional: 280px largura x 400px altura
 * - Base pesada de aço cromado no piso com anel antiderrapante e pistão hidráulico
 * - Encosto alto reclinável em couro bordô nobre com capitonê capitonado
 * - Braços cromados largos e apoio de pés articulado em ferro fundido
 * - Modo Ocupado: Cliente anatomicamente sentado no assento com capa de corte listrada
 * - Modo Atendimento Ativo: Barbeiro acoplado ergonomicamente ao lado da cadeira com tesoura e pente
 */

import React from 'react';

export interface BarberChairProps {
  frame: number;
  x: number;
  y: number;
  scale?: number;
  facing?: 'left' | 'right';
  occupied?: boolean;
  withBarberCutting?: boolean;
  barberMood?: 'cutting_active' | 'welcoming' | 'finishing';
  clientStyle?: {
    hairColor?: string;
    shirtUnderGown?: string;
  };
}

export const BarberChair: React.FC<BarberChairProps> = ({
  frame,
  x,
  y,
  scale = 1.0,
  facing = 'right',
  occupied = false,
  withBarberCutting = false,
  barberMood = 'cutting_active',
  clientStyle = { hairColor: '#451A03', shirtUnderGown: '#1E293B' },
}) => {
  const isFlipped = facing === 'left';
  const breathe = Math.sin(frame * 0.08) * 1.5;
  const scissorSnip = Math.abs(Math.sin(frame * 0.45)) * 12; // Animação de corte da tesoura

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        transformOrigin: 'top left',
        width: '320px',
        height: '440px',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    >
      <svg width="320" height="440" viewBox="0 0 320 440" style={{ overflow: 'visible' }}>
        <g transform={isFlipped ? 'translate(320, 0) scale(-1, 1)' : undefined}>
        <defs>
          {/* Couro Bordô Nobre Escovado */}
          <linearGradient id="leatherBurgundyV2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BE123C" />
            <stop offset="40%" stopColor="#881337" />
            <stop offset="100%" stopColor="#4C0519" />
          </linearGradient>

          {/* Metal Cromado Espelhado */}
          <linearGradient id="chromeV2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#E2E8F0" />
            <stop offset="60%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Dourado Ouro Nobre */}
          <linearGradient id="goldV2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          {/* Avental de Couro do Barbeiro */}
          <linearGradient id="apronBrown" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#92400E" />
            <stop offset="50%" stopColor="#78350F" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>
        </defs>

        {/* ================= 1. BASE DE AÇO CROMADO NO SOLO & PISTÃO ================= */}
        {/* Sombra de Contato da Cadeira no Piso */}
        <ellipse cx="160" cy="425" rx="90" ry="18" fill="rgba(15, 23, 42, 0.65)" filter="blur(4px)" />

        {/* Disco Pesado de Aço Circular no Piso */}
        <ellipse cx="160" cy="418" rx="85" ry="20" fill="#0F172A" stroke="#020617" strokeWidth="4" />
        <ellipse cx="160" cy="414" rx="78" ry="16" fill="url(#chromeV2)" />
        <ellipse cx="160" cy="410" rx="60" ry="10" fill="#CBD5E1" opacity="0.6" />

        {/* Cilindro do Pistão Hidráulico Cromado Vertical */}
        <rect x="148" y="290" width="24" height="122" fill="url(#chromeV2)" stroke="#334155" strokeWidth="2.5" />
        <line x1="154" y1="290" x2="154" y2="412" stroke="#FFFFFF" strokeWidth="3" opacity="0.8" />

        {/* Alavanca de Reclinação com Pomo Dourado */}
        <line x1="148" y1="340" x2="100" y2="360" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
        <circle cx="98" cy="361" r="8" fill="url(#goldV2)" />

        {/* Apoio de Pés Metálico Articulado à Direita */}
        <g transform="translate(195, 360)">
          <path d="M 0 0 L 55 25 L 55 42 L 0 18 Z" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <line x1="10" y1="8" x2="50" y2="28" stroke="#CBD5E1" strokeWidth="3" />
          <line x1="10" y1="16" x2="50" y2="36" stroke="#CBD5E1" strokeWidth="3" />
          {/* Gravura BARBER */}
          <text x="30" y="24" fill="#94A3B8" fontSize="8" fontWeight="900" transform="rotate(22 30 24)">BARBER</text>
        </g>

        {/* ================= 2. ASSENTO DA CADEIRA (SEMPRE VISÍVEL) ================= */}
        {/* Chassi Metálico de Suporte */}
        <rect x="80" y="275" width="160" height="22" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />

        {/* Almofada do Assento de Couro Bordô Grosso */}
        <rect
          x="70"
          y="238"
          width="180"
          height="46"
          rx="14"
          fill="url(#leatherBurgundyV2)"
          stroke="#4C0519"
          strokeWidth="4"
        />
        {/* Costuras e Botões Capitonê do Assento */}
        <line x1="110" y1="242" x2="110" y2="280" stroke="#E11D48" strokeWidth="2" opacity="0.6" />
        <line x1="160" y1="242" x2="160" y2="280" stroke="#E11D48" strokeWidth="2" opacity="0.6" />
        <line x1="210" y1="242" x2="210" y2="280" stroke="#E11D48" strokeWidth="2" opacity="0.6" />

        {/* ================= 3. ENCOSTO ALTO DA CADEIRA (VISÍVEL ATRÁS DO CLIENTE) ================= */}
        <g transform="translate(50, 75)">
          {/* Colunas de Aço Cromado que Seguram o Encosto */}
          <path d="M 28 175 L 28 90 L 45 90" fill="none" stroke="url(#chromeV2)" strokeWidth="10" strokeLinecap="round" />

          {/* Almofada Alta do Encosto Reclinado em Couro Bordô */}
          <rect
            x="0"
            y="0"
            width="52"
            height="180"
            rx="18"
            fill="url(#leatherBurgundyV2)"
            stroke="#4C0519"
            strokeWidth="4.5"
          />
          {/* Botões Capitonê em Relevo no Encosto */}
          <circle cx="26" cy="40" r="5" fill="#4C0519" />
          <circle cx="26" cy="85" r="5" fill="#4C0519" />
          <circle cx="26" cy="130" r="5" fill="#4C0519" />

          {/* Apoio de Cabeça Regulável no Topo */}
          <rect
            x="-4"
            y="-46"
            width="60"
            height="38"
            rx="10"
            fill="url(#leatherBurgundyV2)"
            stroke="#4C0519"
            strokeWidth="3.5"
          />
          <line x1="26" y1="-8" x2="26" y2="0" stroke="url(#chromeV2)" strokeWidth="8" />
        </g>

        {/* ================= 4. CLIENTE SENTADO ANATOMICAMENTE (SE OCUPADA) ================= */}
        {occupied && (
          <g transform={`translate(0, ${breathe})`}>
            {/* Tronco Encaixado no Assento com Capa de Corte Listrada */}
            <path
              d="M 95 120 C 95 105 170 105 185 120 L 250 265 L 85 265 Z"
              fill="#0F172A"
              stroke="#020617"
              strokeWidth="3"
            />
            {/* Listras verticais da capa de barbeiro */}
            <line x1="120" y1="120" x2="135" y2="265" stroke="#334155" strokeWidth="3" />
            <line x1="145" y1="120" x2="175" y2="265" stroke="#334155" strokeWidth="3" />
            <line x1="170" y1="120" x2="215" y2="265" stroke="#334155" strokeWidth="3" />

            {/* Pernas e Joelhos Flexionados com Calça Jeans e Tênis no Apoio de Pés */}
            <g transform="translate(195, 260)">
              {/* Coxas sob a capa */}
              <rect x="0" y="0" width="55" height="24" rx="8" fill="#1E293B" />
              {/* Canela descendo para o apoio de pés */}
              <line x1="45" y1="15" x2="45" y2="105" stroke="#1E293B" strokeWidth="18" strokeLinecap="round" />
              {/* Tênis urbano pousado no apoio de pés da cadeira */}
              <rect x="35" y="105" width="40" height="16" rx="6" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
            </g>

            {/* Toalha Branca Higiênica no Pescoço */}
            <path d="M 112 110 C 112 95 165 95 165 110 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />

            {/* Cabeça do Cliente Apoiada no Encosto da Cadeira */}
            <g transform="translate(115, 62)">
              {/* Orelha */}
              <circle cx="0" cy="22" r="7" fill="#FCD5B5" />
              {/* Rosto de Perfil */}
              <circle cx="22" cy="18" r="28" fill="#FCD5B5" />
              {/* Cabelo bem desenhado */}
              <path
                d="M -6 12 C -6 -15 44 -15 44 8 C 36 -2 12 -2 -6 12 Z"
                fill={clientStyle.hairColor}
              />
              {/* Olho fechado relaxando sob o corte */}
              <path d="M 26 18 Q 32 24 38 18" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
              {/* Nariz */}
              <path d="M 46 16 Q 52 20 46 25" fill="none" stroke="#E6B894" strokeWidth="2.5" strokeLinecap="round" />
              {/* Sorriso satisfeito de atendimento de primeira */}
              <path d="M 28 32 Q 38 40 44 32" fill="none" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* ================= 5. APOIO DE BRAÇO CROMADO LARGO (EM PRIMEIRO PLANO) ================= */}
        <g transform="translate(85, 160)">
          <path
            d="M 0 0 L 125 0 C 138 0 138 60 138 85"
            fill="none"
            stroke="url(#chromeV2)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Almofadinha Superior do Apoio de Braço em Couro */}
          <rect x="20" y="-8" width="85" height="16" rx="6" fill="#881337" stroke="#4C0519" strokeWidth="2" />
        </g>

        {/* ================= 6. BARBEIRO EM AÇÃO DE CORTE IMEDIATO (SE ATIVO) ================= */}
        {withBarberCutting && (
          <g transform={`translate(${occupied ? 165 : 130}, 20)`}>
            {/* Tronco do Barbeiro em Pé com Avental de Couro Artesanal */}
            <path d="M 30 110 L 80 110 L 88 240 L 22 240 Z" fill="#1E293B" />
            {/* Avental de Couro com Tiras Cruzadas e Fivelas Douradas */}
            <path d="M 36 125 L 74 125 L 80 235 L 30 235 Z" fill="url(#apronBrown)" stroke="#271815" strokeWidth="2" />
            <line x1="38" y1="125" x2="72" y2="170" stroke="#F59E0B" strokeWidth="3" />
            <line x1="72" y1="125" x2="38" y2="170" stroke="#F59E0B" strokeWidth="3" />
            {/* Bolso do Avental com Pente e Tesoura Reserva */}
            <rect x="42" y="180" width="28" height="25" rx="3" fill="#451A03" />

            {/* Braço Esquerdo Estendido Segurando o Pente no Cabelo do Cliente */}
            <g transform="translate(32, 125) rotate(-25)">
              <line x1="0" y1="0" x2="-35" y2="25" stroke="#1E293B" strokeWidth="16" strokeLinecap="round" />
              <g transform="translate(-35, 25) rotate(-35)">
                <line x1="0" y1="0" x2="-30" y2="10" stroke="#FCD5B5" strokeWidth="14" strokeLinecap="round" />
                {/* Pente Profissional Preto no Cabelo */}
                <rect x="-42" y="5" width="28" height="8" rx="2" fill="#0F172A" />
                {Array.from({ length: 6 }).map((_, p) => (
                  <line key={p} x1={-40 + p * 4} y1="5" x2={-40 + p * 4} y2="13" stroke="#CBD5E1" strokeWidth="1" />
                ))}
              </g>
            </g>

            {/* Braço Direito Estendido com a Tesoura de Corte Cortando o Cabelo */}
            <g transform="translate(68, 125) rotate(-40)">
              <line x1="0" y1="0" x2="-40" y2="20" stroke="#1E293B" strokeWidth="16" strokeLinecap="round" />
              <g transform="translate(-40, 20) rotate(-45)">
                <line x1="0" y1="0" x2="-32" y2="5" stroke="#FCD5B5" strokeWidth="14" strokeLinecap="round" />
                {/* Mão e Tesoura Cromada em Ação Direta */}
                <g transform="translate(-32, 5)">
                  {/* Lâmina 1 */}
                  <line x1="0" y1="0" x2={-28} y2={-scissorSnip} stroke="url(#chromeV2)" strokeWidth="4" strokeLinecap="round" />
                  {/* Lâmina 2 */}
                  <line x1="0" y1="0" x2={-28} y2={scissorSnip} stroke="url(#chromeV2)" strokeWidth="4" strokeLinecap="round" />
                  {/* Anéis Dourados da Tesoura */}
                  <circle cx="6" cy="-4" r="5" fill="none" stroke="url(#goldV2)" strokeWidth="2.5" />
                  <circle cx="6" cy="4" r="5" fill="none" stroke="url(#goldV2)" strokeWidth="2.5" />
                </g>
              </g>
            </g>

            {/* Cabeça do Barbeiro Focado e Sorrindo */}
            <g transform="translate(55, 65)">
              <circle cx="0" cy="0" r="26" fill="#FCD5B5" />
              {/* Penteado Pompadour com Fade Moderno */}
              <path
                d="M -26 -2 C -28 -32 20 -38 28 -8 C 24 -2 18 -2 14 -4 C 4 -20 -18 -18 -26 -2 Z"
                fill="#1E293B"
              />
              {/* Olho atento ao corte */}
              <circle cx="-8" cy="-2" r="3.5" fill="#0F172A" />
              <path d="M -14 -8 Q -8 -12 -2 -8" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
              {/* Bigode e Barba Desenhada */}
              <path d="M -14 12 Q -6 18 2 12" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
              {/* Sorriso Profissional */}
              <path d="M -10 16 Q -4 22 2 16" fill="none" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        )}
        </g>
      </svg>
    </div>
  );
};

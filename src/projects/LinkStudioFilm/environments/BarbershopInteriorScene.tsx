/**
 * src/projects/LinkStudioFilm/environments/BarbershopInteriorScene.tsx
 *
 * Cenário 2D Completo — Interior da Barbearia Profissional de Alto Padrão
 * - Piso quadriculado retrô clássico em perspectiva
 * - Parede com tijolos nobres e espelhos ovais de moldura dourada bisotada
 * - Bancada de madeira maciça com máquinas de corte, tesouras, pentes, borrifadores e toalhas
 * - Balcão de recepção e poltrona de espera Chesterfield em couro
 * - Porta de entrada com vitrine e sino metálico
 * - Cadeiras de barbeiro profissionais clássicas em couro bordô com pistão cromado
 * - Modo: 'empty_lonely' (Cena 1) vs 'busy_successful' (Cena 5)
 */

import React from 'react';
import { BarberChair } from './BarberChair';

export interface BarbershopInteriorSceneProps {
  frame: number;
  mode?: 'empty_lonely' | 'busy_successful';
  leftChairOccupied?: boolean;
  rightChairOccupied?: boolean;
  withCuttingAction?: boolean; // Barbeiro ativo cortando cabelo colado ao cliente
  hasWaitingClient?: boolean;
}

export const BarbershopInteriorScene: React.FC<BarbershopInteriorSceneProps> = ({
  frame,
  mode = 'empty_lonely',
  leftChairOccupied,
  rightChairOccupied,
  withCuttingAction = false,
  hasWaitingClient,
}) => {
  // Ponteiro do relógio girando
  const clockMinuteRot = (frame * 1.5) % 360;

  // Determina se as cadeiras estão ocupadas e se o corte está ativo
  const isLeftOccupied = leftChairOccupied !== undefined ? leftChairOccupied : mode === 'busy_successful';
  const isRightOccupied = rightChairOccupied !== undefined ? rightChairOccupied : mode === 'busy_successful';
  const isCutting = withCuttingAction !== undefined ? withCuttingAction : mode === 'busy_successful';
  const showWaiting = hasWaitingClient !== undefined ? hasWaitingClient : mode === 'busy_successful';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#1C1917',
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '1080px',
          height: '1920px',
        }}
      >
        <defs>
          {/* Parede interna vintage com iluminação aconchegante */}
          <linearGradient id="wallInterior" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#292524" />
            <stop offset="60%" stopColor="#1C1917" />
            <stop offset="100%" stopColor="#0C0A09" />
          </linearGradient>

          {/* Dourado para moldura dos espelhos e luminárias */}
          <linearGradient id="mirrorGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          {/* Bancada de Madeira Maciça Nobre */}
          <linearGradient id="counterWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#854D0E" />
            <stop offset="25%" stopColor="#713F12" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>

          {/* Reflexo no Vidro do Espelho */}
          <linearGradient id="mirrorGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#64748B" stopOpacity="0.35" />
          </linearGradient>

          {/* Couro Chesterfield Verde Escuro / Âmbar para o sofá de espera */}
          <linearGradient id="sofaLeather" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#166534" />
            <stop offset="50%" stopColor="#14532D" />
            <stop offset="100%" stopColor="#052E16" />
          </linearGradient>
        </defs>

        {/* ================= 1. PAREDE DE FUNDO ================= */}
        <rect x="0" y="0" width="1080" height="1280" fill="url(#wallInterior)" />

        {/* Painéis e Boiseries de Madeira na Parede */}
        {Array.from({ length: 6 }).map((_, i) => (
          <rect
            key={i}
            x={40 + i * 175}
            y={240}
            width="145"
            height="580"
            rx="6"
            fill="none"
            stroke="#44403C"
            strokeWidth="3"
            opacity="0.35"
          />
        ))}

        {/* Porta de Entrada com Vidro e Sino Metálico à Extrema Esquerda */}
        <g transform="translate(15, 360)">
          {/* Moldura da Porta */}
          <rect x="0" y="0" width="80" height="740" fill="#292524" stroke="#0C0A09" strokeWidth="4" />
          {/* Vidro da Porta com Reflexo */}
          <rect x="12" y="30" width="56" height="520" fill="rgba(255,255,255,0.08)" stroke="#44403C" strokeWidth="2" />
          {/* Maçaneta Metálica Dourada */}
          <circle cx="65" cy="420" r="7" fill="url(#mirrorGold)" />
          {/* Sino de Entrada Clássico no Topo */}
          <path d="M 30 15 L 50 15 L 55 28 L 25 28 Z" fill="url(#mirrorGold)" />
          <circle cx="40" cy="30" r="3" fill="#D97706" />
        </g>

        {/* Relógio de Parede Vintage no Centro Superior */}
        <g transform="translate(540, 160)">
          <circle cx="0" cy="0" r="54" fill="#0F172A" stroke="url(#mirrorGold)" strokeWidth="6" />
          <circle cx="0" cy="0" r="45" fill="#F8FAFC" />
          {/* Marcadores de hora */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={Math.sin((i / 12) * Math.PI * 2) * 36}
              y1={-Math.cos((i / 12) * Math.PI * 2) * 36}
              x2={Math.sin((i / 12) * Math.PI * 2) * 42}
              y2={-Math.cos((i / 12) * Math.PI * 2) * 42}
              stroke="#0F172A"
              strokeWidth={i % 3 === 0 ? '3' : '1.5'}
            />
          ))}
          {/* Ponteiro das Horas */}
          <line x1="0" y1="0" x2="18" y2="-12" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Ponteiro dos Minutos Giratório */}
          <line
            x1="0"
            y1="0"
            x2={Math.sin((clockMinuteRot * Math.PI) / 180) * 32}
            y2={-Math.cos((clockMinuteRot * Math.PI) / 180) * 32}
            stroke="#DC2626"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="4" fill="#D97706" />
        </g>

        {/* Três Espelhos Vintage Grandes com Moldura Dourada Bisotada */}
        {[220, 540, 860].map((cx, idx) => (
          <g key={idx} transform={`translate(${cx}, 520)`}>
            {/* Arandela de Luz no Topo do Espelho */}
            <circle cx="0" cy="-210" r="14" fill="#FEF08A" />
            <circle cx="0" cy="-210" r="42" fill="radial-gradient(circle, rgba(254,240,138,0.45) 0%, transparent 70%)" />
            <polygon points="-8,-210 8,-210 12,-190 -12,-190" fill="url(#mirrorGold)" />

            {/* Moldura Dourada do Espelho */}
            <ellipse cx="0" cy="0" rx="140" ry="200" fill="#0F172A" stroke="url(#mirrorGold)" strokeWidth="10" />
            {/* Vidro do Espelho com Reflexo */}
            <ellipse cx="0" cy="0" rx="132" ry="192" fill="url(#mirrorGlass)" />
            <polygon points="-85,-150 -25,-170 85,150 25,170" fill="rgba(255,255,255,0.18)" />
          </g>
        ))}

        {/* Prateleiras com Produtos e Pomadas entre os Espelhos */}
        <g transform="translate(370, 480)">
          <rect x="0" y="0" width="80" height="8" rx="2" fill="url(#counterWood)" />
          <rect x="10" y="-25" width="18" height="25" rx="3" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
          <rect x="35" y="-20" width="16" height="20" rx="4" fill="#0284C7" />
          <rect x="56" y="-28" width="14" height="28" rx="2" fill="#059669" />
        </g>
        <g transform="translate(690, 480)">
          <rect x="0" y="0" width="80" height="8" rx="2" fill="url(#counterWood)" />
          <rect x="10" y="-22" width="16" height="22" rx="4" fill="#DC2626" />
          <rect x="32" y="-28" width="20" height="28" rx="3" fill="#F59E0B" />
          <rect x="58" y="-24" width="14" height="24" rx="2" fill="#3B82F6" />
        </g>

        {/* ================= 2. BANCADA DE MADEIRA NOBRE ================= */}
        <g transform="translate(0, 780)">
          {/* Tampo da Bancada de Madeira */}
          <rect x="0" y="0" width="1080" height="45" fill="url(#counterWood)" stroke="#271815" strokeWidth="4" />
          {/* Gabinetes e Gavetas */}
          <rect x="0" y="45" width="1080" height="280" fill="#451A03" stroke="#1F0D02" strokeWidth="4" />

          {/* Puxadores Dourados das Gavetas */}
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i} transform={`translate(${90 + i * 175}, 100)`}>
              <rect x="0" y="0" width="140" height="70" rx="4" fill="#582404" stroke="#2F1303" strokeWidth="2" />
              <rect x="45" y="30" width="50" height="10" rx="4" fill="url(#mirrorGold)" />
            </g>
          ))}

          {/* Ferramentas Profissionais Sobre a Bancada */}
          {/* 1. Máquina de Cortar Cabelo com Fio Espiral */}
          <g transform="translate(140, -42)">
            <rect x="0" y="10" width="35" height="16" rx="4" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
            <rect x="-8" y="12" width="8" height="12" fill="#E2E8F0" />
            <path d="M 35 18 Q 45 35 55 20 Q 65 35 75 18" fill="none" stroke="#0F172A" strokeWidth="3" />
          </g>
          {/* 2. Tesoura de Desfiar e Pente */}
          <g transform="translate(230, -32)">
            <line x1="0" y1="5" x2="35" y2="15" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="15" x2="35" y2="5" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="5" r="5" fill="none" stroke="url(#mirrorGold)" strokeWidth="2" />
            <circle cx="0" cy="15" r="5" fill="none" stroke="url(#mirrorGold)" strokeWidth="2" />
            {/* Pente Preto */}
            <rect x="45" y="8" width="40" height="10" rx="2" fill="#0F172A" />
            {Array.from({ length: 8 }).map((_, pi) => (
              <line key={pi} x1={48 + pi * 4} y1="8" x2={48 + pi * 4} y2="18" stroke="#FFFFFF" strokeWidth="1" />
            ))}
          </g>
          {/* 3. Frasco de Loção Pós-Barba Vintage Azul */}
          <g transform="translate(340, -50)">
            <rect x="0" y="10" width="26" height="40" rx="4" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
            <rect x="6" y="0" width="14" height="10" rx="2" fill="url(#mirrorGold)" />
          </g>
          {/* 4. Pote de Pomada Modeladora WAX */}
          <g transform="translate(480, -28)">
            <rect x="0" y="0" width="38" height="28" rx="6" fill="#1E293B" stroke="url(#mirrorGold)" strokeWidth="2" />
            <text x="19" y="18" textAnchor="middle" fill="#F59E0B" fontSize="10" fontWeight="800">
              WAX
            </text>
          </g>
          {/* 5. Toalhas Brancas Enroladas */}
          <g transform="translate(560, -38)">
            <ellipse cx="20" cy="18" rx="20" ry="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <ellipse cx="50" cy="18" rx="20" ry="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <ellipse cx="35" cy="-8" rx="20" ry="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          </g>
          {/* 6. Borrifador de Água Retrô Verde */}
          <g transform="translate(740, -55)">
            <rect x="0" y="15" width="24" height="40" rx="6" fill="#0D9488" stroke="#115E59" strokeWidth="1.5" />
            <path d="M 6 15 L 6 0 L 18 0 L 18 15" fill="#334155" />
            <line x1="2" y1="5" x2="-8" y2="2" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* 7. Navalha Cromada Aberta */}
          <g transform="translate(880, -22)">
            <path d="M 0 0 L 35 -10" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            <path d="M 30 -8 L 70 -18" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>

        {/* ================= 3. PISO XADREZ RETRÔ EM PERSPECTIVA ================= */}
        <g transform="translate(0, 1105)">
          <polygon points="0,0 1080,0 1080,815 0,815" fill="#0F172A" />

          {/* Linhas de perspectiva convergentes */}
          {Array.from({ length: 16 }).map((_, i) => (
            <line
              key={i}
              x1={540}
              y1={-300}
              x2={-400 + i * 135}
              y2={815}
              stroke="#334155"
              strokeWidth="2.5"
              opacity="0.4"
            />
          ))}

          {/* Faixas horizontais em perspectiva */}
          {[0, 45, 100, 170, 260, 370, 505, 660, 815].map((y, idx) => (
            <line key={idx} x1="0" y1={y} x2="1080" y2={y} stroke="#334155" strokeWidth="3" opacity="0.5" />
          ))}

          {/* Ladrilhos alternados */}
          {Array.from({ length: 8 }).map((_, row) =>
            Array.from({ length: 10 }).map((_, col) => {
              if ((row + col) % 2 === 0) return null;
              const y1 = [0, 45, 100, 170, 260, 370, 505, 660, 815][row];
              const y2 = [0, 45, 100, 170, 260, 370, 505, 660, 815][row + 1];
              if (!y2) return null;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={col * 115}
                  y={y1}
                  width="115"
                  height={y2 - y1}
                  fill="#F8FAFC"
                  opacity="0.08"
                />
              );
            })
          )}
        </g>
      </svg>

      {/* ================= 4. CADEIRAS DE BARBEIRO PROFISSIONAIS EM SUAS ESTAÇÕES ================= */}
      {/* Estação 1: Cadeira Esquerda (Alinhada ao espelho 1 em x=220) */}
      <BarberChair
        frame={frame}
        x={50}
        y={880}
        scale={1.35}
        facing="right"
        occupied={isLeftOccupied}
        withBarberCutting={isCutting && isLeftOccupied}
        clientStyle={{ hairColor: '#3E2723', shirtUnderGown: '#0284C7' }}
      />

      {/* Estação 2: Cadeira Direita (Alinhada ao espelho 3 em x=860) */}
      <BarberChair
        frame={frame}
        x={600}
        y={880}
        scale={1.35}
        facing="left"
        occupied={isRightOccupied}
        withBarberCutting={isCutting && isRightOccupied}
        clientStyle={{ hairColor: '#1E293B', shirtUnderGown: '#16A34A' }}
      />

      {/* ================= 5. ÁREA DE RECEPÇÃO & ESPERA AMPLIADA (CENA 5) ================= */}
      {showWaiting && (
        <div
          style={{
            position: 'absolute',
            left: '340px',
            bottom: '40px',
            width: '400px',
            height: '320px',
            pointerEvents: 'none',
            zIndex: 15,
          }}
        >
          <svg width="400" height="320" viewBox="0 0 400 320" style={{ overflow: 'visible' }}>
            {/* Sombra de Contato do Sofá no Piso */}
            <ellipse cx="200" cy="300" rx="170" ry="22" fill="rgba(15, 23, 42, 0.7)" filter="blur(5px)" />

            {/* Pés Torneados de Madeira Escura com ponteiras de latão */}
            <line x1="60" y1="260" x2="45" y2="295" stroke="#451A03" strokeWidth="12" strokeLinecap="round" />
            <circle cx="45" cy="295" r="7" fill="url(#mirrorGold)" />
            <line x1="340" y1="260" x2="355" y2="295" stroke="#451A03" strokeWidth="12" strokeLinecap="round" />
            <circle cx="355" cy="295" r="7" fill="url(#mirrorGold)" />

            {/* Sofá Chesterfield em Couro Nobre Conhaque */}
            {/* Encosto Curvo com Capitonê */}
            <rect x="50" y="100" width="300" height="150" rx="28" fill="#78350F" stroke="#451A03" strokeWidth="4" />
            <rect x="70" y="80" width="260" height="130" rx="20" fill="#92400E" stroke="#582404" strokeWidth="3" />
            {/* Botões Capitonê em relevo */}
            {[100, 150, 200, 250, 300].map((bx, bi) => (
              <g key={bi}>
                <circle cx={bx} cy="115" r="5" fill="#3D1804" />
                <circle cx={bx - 20} cy="145" r="5" fill="#3D1804" />
                <circle cx={bx} cy="175" r="5" fill="#3D1804" />
              </g>
            ))}

            {/* Braços Arredondados do Sofá */}
            <rect x="30" y="140" width="50" height="120" rx="22" fill="#78350F" stroke="#451A03" strokeWidth="3" />
            <rect x="320" y="140" width="50" height="120" rx="22" fill="#78350F" stroke="#451A03" strokeWidth="3" />

            {/* Almofadas do Assento Grossas e Macias */}
            <rect x="70" y="210" width="130" height="55" rx="14" fill="#A1440E" stroke="#451A03" strokeWidth="3" />
            <rect x="200" y="210" width="130" height="55" rx="14" fill="#A1440E" stroke="#451A03" strokeWidth="3" />

            {/* Cliente na Sala de Espera Relaxando (Sentado no Sofá) */}
            <g transform="translate(170, 70)">
              {/* Pernas Cruzadas com Calça Jeans e Tênis */}
              <line x1="20" y1="160" x2="35" y2="210" stroke="#1E3A8A" strokeWidth="18" strokeLinecap="round" />
              <line x1="45" y1="160" x2="70" y2="195" stroke="#1E40AF" strokeWidth="18" strokeLinecap="round" />
              <ellipse cx="38" cy="220" rx="12" ry="7" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
              <ellipse cx="78" cy="205" rx="12" ry="7" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />

              {/* Tronco com Suéter Verde Esmeralda */}
              <path d="M 15 70 L 65 70 L 70 160 L 10 160 Z" fill="#047857" stroke="#064E3B" strokeWidth="2" />

              {/* Braço Segurando Smartphone Iluminado */}
              <line x1="20" y1="85" x2="40" y2="120" stroke="#047857" strokeWidth="14" strokeLinecap="round" />
              <line x1="40" y1="120" x2="48" y2="105" stroke="#FCD5B5" strokeWidth="12" strokeLinecap="round" />
              <rect x="42" y="85" width="18" height="30" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />

              {/* Cabeça do Cliente Sorridente e Tranquilo */}
              <circle cx="40" cy="35" r="24" fill="#FCD5B5" />
              {/* Cabelo Moderno */}
              <path d="M 18 30 C 18 8 62 8 62 30 C 52 20 28 20 18 30 Z" fill="#451A03" />
              {/* Olho focado com tranquilidade */}
              <circle cx="46" cy="34" r="3" fill="#0F172A" />
              <path d="M 40 28 Q 46 24 52 28" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
              {/* Sorriso */}
              <path d="M 38 45 Q 46 52 52 45" fill="none" stroke="#991B1B" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* Mesinha Lateral com Café Especial e Vapor */}
            <g transform="translate(20, 180)">
              <rect x="0" y="50" width="45" height="8" rx="2" fill="url(#counterWood)" stroke="#271815" strokeWidth="2" />
              <line x1="22" y1="58" x2="22" y2="105" stroke="#451A03" strokeWidth="8" strokeLinecap="round" />
              <ellipse cx="22" cy="105" rx="18" ry="6" fill="#1F0D02" />

              {/* Pires e Xícara de Café */}
              <ellipse cx="22" cy="48" rx="14" ry="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              <rect x="14" y="32" width="16" height="16" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
              {/* Vapor do café */}
              <path d="M 18 28 Q 20 18 16 10" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
              <path d="M 24 28 Q 28 18 24 10" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
};

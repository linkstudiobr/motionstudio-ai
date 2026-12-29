/**
 * src/projects/LinkStudioFilm/environments/MultiBusinessMontageScene.tsx
 *
 * Cenário 2D Completo — Sequência Narrativa Cinematográfica dos Negócios Locais (Cena 4):
 * 1. Restaurante Bistrô Gourmet (840–960): Garçom elegante servindo cliente à mesa iluminada.
 * 2. Clínica Médica & Saúde (960–1080): Médica em jaleco branco com estetoscópio e paciente em consulta na mesa.
 * 3. Boutique de Moda & Varejo (1080–1200): Vendedora entregando sacola de compras para cliente realizada.
 */

import React from 'react';
import { interpolate } from 'remotion';
import { Utensils, HeartPulse, ShoppingBag, CheckCircle2, Star } from 'lucide-react';

export interface MultiBusinessMontageSceneProps {
  frame: number;
}

export const MultiBusinessMontageScene: React.FC<MultiBusinessMontageSceneProps> = ({ frame }) => {
  // Transição rítmica em 3 blocos bem definidos:
  // Negócio 0: Restaurante Bistrô (840 a 955)
  // Negócio 1: Clínica Médica (960 a 1075) — frame 1020
  // Negócio 2: Boutique de Moda (1080 a 1200)

  let activeIndex = 0;
  if (frame >= 960 && frame < 1080) activeIndex = 1;
  else if (frame >= 1080) activeIndex = 2;

  // Respiração orgânica
  const breathe = Math.sin(frame * 0.08) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#070A12',
      }}
    >
      {/* =========================================================================
          1. RESTAURANTE BISTRÔ GOURMET (Frames 840–960)
          ========================================================================= */}
      {activeIndex === 0 && (
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#180E08' }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="bistroWall" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2E160A" />
                <stop offset="60%" stopColor="#1B0C05" />
                <stop offset="100%" stopColor="#0D0602" />
              </linearGradient>
              <radialGradient id="lampGlow" cx="50%" cy="30%" r="50%">
                <stop offset="0%" stopColor="rgba(254, 240, 138, 0.45)" />
                <stop offset="60%" stopColor="rgba(217, 119, 6, 0.15)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            {/* Parede de Fundo Aconchegante com Tijolos Texturizados */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#bistroWall)" />
            {Array.from({ length: 8 }).map((_, r) => (
              <line key={r} x1="0" y1={400 + r * 100} x2="1080" y2={400 + r * 100} stroke="#451A03" strokeWidth="2" opacity="0.4" />
            ))}

            {/* Luminária Pendente Dourada com Brilho Âmbar */}
            <line x1="540" y1="0" x2="540" y2="340" stroke="#D97706" strokeWidth="4" />
            <path d="M 460 380 L 620 380 L 580 340 L 500 340 Z" fill="#D97706" stroke="#FEF08A" strokeWidth="2" />
            <circle cx="540" cy="400" r="25" fill="#FEF08A" />
            <circle cx="540" cy="450" r="320" fill="url(#lampGlow)" />

            {/* Piso de Madeira Nobre em Perspectiva */}
            <polygon points="0,1180 1080,1180 1080,1920 0,1920" fill="#271206" />
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={i} x1="0" y1={1180 + i * 80} x2="1080" y2={1180 + i * 80} stroke="#451A03" strokeWidth="3" />
            ))}

            {/* Mesa de Jantar Sofisticada */}
            <g transform="translate(160, 1100)">
              {/* Sombra da mesa */}
              <ellipse cx="260" cy="280" rx="240" ry="35" fill="rgba(0,0,0,0.6)" filter="blur(6px)" />
              {/* Perna central da mesa */}
              <rect x="245" y="100" width="30" height="170" fill="#451A03" stroke="#1F0D02" strokeWidth="3" />
              <ellipse cx="260" cy="270" rx="90" ry="20" fill="#451A03" />
              {/* Tampo da Mesa com Toalha Branca Caída */}
              <rect x="40" y="40" width="440" height="35" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="3" />
              <polygon points="40,75 70,160 450,160 480,75" fill="#F1F5F9" />

              {/* Garrafa de Vinho e Taças na Mesa */}
              <rect x="230" y="-30" width="22" height="70" rx="4" fill="#7F1D1D" stroke="#991B1B" strokeWidth="2" />
              <rect x="236" y="-50" width="10" height="22" fill="#D97706" />
              {/* Taça 1 */}
              <path d="M 170 0 L 195 0 L 182 25 Z" fill="#93C5FD" opacity="0.8" />
              <line x1="182" y1="25" x2="182" y2="40" stroke="#93C5FD" strokeWidth="3" />
              {/* Vela decorativa */}
              <circle cx="310" cy="15" r="8" fill="#FEF08A" />
              <rect x="306" y="22" width="8" height="18" fill="#D97706" />
            </g>

            {/* CLIENTE SENTADO À ESQUERDA DA MESA (Aproveitando o Jantar) */}
            <g transform="translate(100, 940)">
              {/* Cadeira de Madeira */}
              <rect x="30" y="100" width="20" height="180" rx="6" fill="#78350F" />
              <rect x="30" y="210" width="90" height="20" rx="6" fill="#78350F" />
              <line x1="40" y1="230" x2="35" y2="340" stroke="#451A03" strokeWidth="12" strokeLinecap="round" />
              <line x1="110" y1="230" x2="115" y2="340" stroke="#451A03" strokeWidth="12" strokeLinecap="round" />

              {/* Corpo do Cliente Sentado */}
              <path d="M 60 120 L 110 120 L 115 220 L 55 220 Z" fill="#1E3A8A" />
              {/* Braço sobre a mesa */}
              <line x1="100" y1="130" x2="150" y2="160" stroke="#1E3A8A" strokeWidth="16" strokeLinecap="round" />
              <circle cx="155" cy="160" r="10" fill="#FCD5B5" />
              {/* Cabeça do Cliente */}
              <circle cx="85" cy="75" r="28" fill="#FCD5B5" />
              <path d="M 60 70 C 60 40 110 40 110 65 Z" fill="#451A03" />
              <circle cx="95" cy="74" r="3.5" fill="#0F172A" />
              <path d="M 90 88 Q 98 96 104 88" fill="none" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* GARÇOM ELEGANTE EM PÉ À DIREITA (Atendendo com Bandeja Dourada) */}
            <g transform={`translate(680, ${820 + breathe})`}>
              {/* Pernas com Calça Social Preta */}
              <line x1="60" y1="260" x2="55" y2="430" stroke="#0F172A" strokeWidth="22" strokeLinecap="round" />
              <line x1="95" y1="260" x2="100" y2="430" stroke="#0F172A" strokeWidth="22" strokeLinecap="round" />
              <ellipse cx="50" cy="440" rx="16" ry="9" fill="#000000" />
              <ellipse cx="105" cy="440" rx="16" ry="9" fill="#000000" />

              {/* Tronco: Camisa Branca com Colete Preto e Gravata Borboleta Vermelha */}
              <path d="M 40 120 L 115 120 L 120 265 L 35 265 Z" fill="#F8FAFC" />
              <path d="M 40 145 L 70 145 L 65 265 L 35 265 Z" fill="#0F172A" />
              <path d="M 85 145 L 115 145 L 120 265 L 90 265 Z" fill="#0F172A" />
              <polygon points="72,130 84,130 78,138" fill="#DC2626" />

              {/* Braço Esquerdo Segurando a Bandeja Prateada com Prato Coberto */}
              <g transform="translate(42, 135) rotate(-25)">
                <line x1="0" y1="0" x2="-45" y2="35" stroke="#F8FAFC" strokeWidth="18" strokeLinecap="round" />
                <line x1="-45" y1="35" x2="-80" y2="15" stroke="#FCD5B5" strokeWidth="16" strokeLinecap="round" />
                {/* Bandeja */}
                <ellipse cx="-85" cy="15" rx="50" ry="12" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="3" />
                {/* Cloche Prateada (Tampa de Prato Gourmet) */}
                <path d="M -115 15 C -115 -25 -55 -25 -55 15 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
                <circle cx="-85" cy="-26" r="6" fill="#F59E0B" />
              </g>

              {/* Cabeça do Garçom Simpático */}
              <circle cx="78" cy="70" r="30" fill="#FCD5B5" />
              {/* Cabelo Social Penteado */}
              <path d="M 50 65 C 50 32 106 32 106 60 C 95 50 65 50 50 65 Z" fill="#1E293B" />
              <circle cx="68" cy="68" r="3.5" fill="#0F172A" />
              <path d="M 62 82 Q 72 90 80 82" fill="none" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          {/* Letreiro e Card Informativo Inferior */}
          <div
            style={{
              position: 'absolute',
              top: '245px',
              left: '60px',
              right: '60px',
              padding: '16px 24px',
              borderRadius: '20px',
              backgroundColor: 'rgba(39, 18, 6, 0.92)',
              border: '3px solid #D97706',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              color: '#FEF08A',
              fontSize: '32px',
              fontWeight: 900,
              letterSpacing: '3px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <Utensils size={36} color="#FDE047" />
            BISTRÔ GASTRONOMIA
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: '220px',
              left: '60px',
              right: '60px',
              padding: '24px 32px',
              borderRadius: '24px',
              backgroundColor: 'rgba(27, 12, 5, 0.95)',
              border: '2px solid #D97706',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ fontSize: '18px', color: '#F59E0B', fontWeight: 800 }}>RESTAURANTE LOCAL • CAMPANHA GASTRONÔMICA</div>
            <h3 style={{ margin: '6px 0', fontSize: '32px', color: '#FFFFFF', fontWeight: 900 }}>Mesas Cheias Todos os Dias</h3>
            <p style={{ margin: 0, fontSize: '20px', color: '#E2E8F0' }}>Anúncios certeiros quando as pessoas pesquisam onde comer bem.</p>
          </div>
        </div>
      )}

      {/* =========================================================================
          2. CLÍNICA MÉDICA & SAÚDE (Frames 960–1080 — FRAME 1020 DE REFERÊNCIA)
          ========================================================================= */}
      {activeIndex === 1 && (
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A1926' }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="clinicWall" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0F2B42" />
                <stop offset="60%" stopColor="#0A1E30" />
                <stop offset="100%" stopColor="#061320" />
              </linearGradient>
            </defs>

            {/* Parede do Consultório Clean e Moderna */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#clinicWall)" />

            {/* Diploma / Certificado emoldurado na parede */}
            <g transform="translate(180, 480)">
              <rect x="0" y="0" width="120" height="85" rx="6" fill="#F8FAFC" stroke="#0284C7" strokeWidth="4" />
              <rect x="15" y="15" width="90" height="55" fill="none" stroke="#38BDF8" strokeWidth="2" />
              <circle cx="60" cy="42" r="12" fill="#D97706" />
            </g>

            {/* Gráfico de Monitor de Saúde com Batimentos Cardíacos */}
            <g transform="translate(760, 480)">
              <rect x="0" y="0" width="150" height="90" rx="10" fill="#020617" stroke="#0284C7" strokeWidth="3" />
              <path d="M 15 45 L 45 45 L 55 25 L 70 70 L 85 35 L 95 45 L 135 45" fill="none" stroke="#22C55E" strokeWidth="3.5" />
            </g>

            {/* Piso do Consultório em Granilite Nobre com Rodapé */}
            <polygon points="0,1180 1080,1180 1080,1920 0,1920" fill="#0F172A" />
            <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#38BDF8" strokeWidth="5" />
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i} x1="0" y1={1180 + i * 85} x2="1080" y2={1180 + i * 85} stroke="#1E293B" strokeWidth="2.5" />
            ))}

            {/* MESA DE CONSULTA MÉDICA CLEAN COM COMPUTADOR */}
            <g transform="translate(300, 1080)">
              {/* Sombra no piso */}
              <ellipse cx="240" cy="300" rx="260" ry="35" fill="rgba(0,0,0,0.6)" filter="blur(6px)" />
              {/* Pés de Aço Escovado */}
              <rect x="60" y="100" width="24" height="190" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
              <rect x="400" y="100" width="24" height="190" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
              {/* Tampo Branco da Mesa */}
              <rect x="20" y="40" width="440" height="40" rx="10" fill="#F8FAFC" stroke="#0284C7" strokeWidth="4" />

              {/* Computador / Monitor All-in-One com Agenda Médica */}
              <g transform="translate(200, -70)">
                <rect x="0" y="0" width="110" height="85" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
                <rect x="10" y="10" width="90" height="65" fill="#0284C7" />
                <line x1="20" y1="30" x2="60" y2="30" stroke="#FFFFFF" strokeWidth="4" />
                <line x1="20" y1="45" x2="80" y2="45" stroke="#FFFFFF" strokeWidth="3" />
                <circle cx="75" cy="30" r="5" fill="#22C55E" />
                {/* Haste do monitor */}
                <rect x="48" y="85" width="14" height="25" fill="#94A3B8" />
                <ellipse cx="55" cy="110" rx="30" ry="8" fill="#64748B" />
              </g>

              {/* Prontuário e Caneta sobre a mesa */}
              <rect x="90" y="25" width="55" height="30" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <line x1="160" y1="35" x2="185" y2="28" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
            </g>

            {/* PACIENTE SENTADO À ESQUERDA (Em Consulta Tranquila) */}
            <g transform="translate(130, 930)">
              {/* Cadeira Confortável */}
              <rect x="40" y="100" width="24" height="190" rx="8" fill="#1E293B" stroke="#0284C7" strokeWidth="3" />
              <rect x="40" y="210" width="95" height="25" rx="8" fill="#1E293B" />
              <line x1="50" y1="235" x2="45" y2="350" stroke="#020617" strokeWidth="12" strokeLinecap="round" />
              <line x1="125" y1="235" x2="130" y2="350" stroke="#020617" strokeWidth="12" strokeLinecap="round" />

              {/* Corpo do Paciente */}
              <path d="M 70 120 L 125 120 L 130 220 L 65 220 Z" fill="#059669" />
              <line x1="120" y1="135" x2="165" y2="175" stroke="#059669" strokeWidth="16" strokeLinecap="round" />
              <circle cx="170" cy="175" r="10" fill="#FCD5B5" />

              {/* Cabeça do Paciente */}
              <circle cx="95" cy="75" r="30" fill="#FCD5B5" />
              <path d="M 68 70 C 68 38 122 38 122 68 Z" fill="#92400E" />
              <circle cx="106" cy="74" r="3.5" fill="#0F172A" />
              <path d="M 100 88 Q 108 96 116 88" fill="none" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* MÉDICA COM JALECO BRANCO E ESTETOSCÓPIO À DIREITA (Atendendo Ativamente) */}
            <g transform={`translate(710, ${820 + breathe})`}>
              {/* Calça Clara e Sapatos Médicos Brancos */}
              <line x1="60" y1="270" x2="55" y2="440" stroke="#E2E8F0" strokeWidth="22" strokeLinecap="round" />
              <line x1="100" y1="270" x2="105" y2="440" stroke="#E2E8F0" strokeWidth="22" strokeLinecap="round" />
              <ellipse cx="50" cy="450" rx="16" ry="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
              <ellipse cx="110" cy="450" rx="16" ry="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />

              {/* Jaleco Branco Impecável */}
              <path d="M 40 120 L 120 120 L 128 280 L 32 280 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
              {/* Gola da Camisa Azul por baixo */}
              <polygon points="72,120 62,155 72,155" fill="#0284C7" />
              <polygon points="88,120 98,155 88,155" fill="#0284C7" />

              {/* Estetoscópio Preto com Oliva e Campânula Prateada */}
              <path d="M 58 130 C 58 185 102 185 102 130" fill="none" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
              <circle cx="80" cy="190" r="7" fill="#94A3B8" stroke="#0F172A" strokeWidth="2" />

              {/* Braço Direito Segurando a Prancheta Médica */}
              <g transform="translate(42, 135) rotate(-20)">
                <line x1="0" y1="0" x2="-35" y2="40" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
                <line x1="-35" y1="40" x2="-65" y2="25" stroke="#FCD5B5" strokeWidth="16" strokeLinecap="round" />
                {/* Prancheta */}
                <rect x="-95" y="10" width="45" height="60" rx="5" fill="#78350F" stroke="#451A03" strokeWidth="2" />
                <rect x="-90" y="16" width="35" height="48" fill="#FFFFFF" />
                <line x1="-85" y1="26" x2="-62" y2="26" stroke="#0284C7" strokeWidth="3" />
                <line x1="-85" y1="36" x2="-68" y2="36" stroke="#64748B" strokeWidth="2" />
                <line x1="-85" y1="46" x2="-70" y2="46" stroke="#64748B" strokeWidth="2" />
              </g>

              {/* Braço Esquerdo Apontando para o Paciente com Gesto Acolhedor */}
              <g transform="translate(118, 135) rotate(-35)">
                <line x1="0" y1="0" x2="35" y2="30" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
                <line x1="35" y1="30" x2="65" y2="15" stroke="#FCD5B5" strokeWidth="16" strokeLinecap="round" />
              </g>

              {/* Cabeça e Cabelos Presos com Coque Elegante */}
              <circle cx="80" cy="70" r="30" fill="#FCD5B5" />
              <path d="M 52 65 C 52 30 108 30 108 60 C 100 50 70 50 52 65 Z" fill="#78350F" />
              <circle cx="56" cy="50" r="16" fill="#78350F" /> {/* Coque */}
              <circle cx="70" cy="68" r="3.5" fill="#0F172A" />
              <path d="M 64 82 Q 74 90 82 82" fill="none" stroke="#BE123C" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          {/* Letreiro Superior */}
          <div
            style={{
              position: 'absolute',
              top: '245px',
              left: '60px',
              right: '60px',
              padding: '16px 24px',
              borderRadius: '20px',
              backgroundColor: 'rgba(7, 24, 38, 0.92)',
              border: '3px solid #0284C7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              color: '#F0F9FF',
              fontSize: '32px',
              fontWeight: 900,
              letterSpacing: '3px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <HeartPulse size={40} color="#38BDF8" />
            CLÍNICA SAÚDE &amp; BEM-ESTAR
          </div>

          {/* Card Informativo Inferior */}
          <div
            style={{
              position: 'absolute',
              bottom: '220px',
              left: '60px',
              right: '60px',
              padding: '24px 32px',
              borderRadius: '24px',
              backgroundColor: 'rgba(8, 23, 37, 0.95)',
              border: '2px solid #0284C7',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ fontSize: '18px', color: '#38BDF8', fontWeight: 800 }}>CLÍNICA MÉDICA • AGENDAMENTOS DIÁRIOS</div>
            <h3 style={{ margin: '6px 0', fontSize: '32px', color: '#FFFFFF', fontWeight: 900 }}>Novos Pacientes Agendando</h3>
            <p style={{ margin: 0, fontSize: '20px', color: '#E2E8F0' }}>Presença de confiança para pacientes que buscam especialistas.</p>
          </div>
        </div>
      )}

      {/* =========================================================================
          3. BOUTIQUE DE MODA & VAREJO (Frames 1080–1200)
          ========================================================================= */}
      {activeIndex === 2 && (
        <div style={{ position: 'absolute', inset: 0, backgroundColor: '#210C1C' }}>
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
            <defs>
              <linearGradient id="boutiqueWall" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B1232" />
                <stop offset="60%" stopColor="#240B1F" />
                <stop offset="100%" stopColor="#12050F" />
              </linearGradient>
            </defs>

            {/* Parede Sofisticada Rosa Queimado / Ameixa */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#boutiqueWall)" />

            {/* Piso Espelhado em Mármore Branco */}
            <polygon points="0,1180 1080,1180 1080,1920 0,1920" fill="#180715" />
            <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#EC4899" strokeWidth="5" />
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i} x1="0" y1={1180 + i * 85} x2="1080" y2={1180 + i * 85} stroke="#371030" strokeWidth="2.5" />
            ))}

            {/* Arara Dourada com Vestidos Exclusivos à Esquerda */}
            <g transform="translate(100, 720)">
              {/* Estrutura Dourada da Arara */}
              <line x1="20" y1="20" x2="260" y2="20" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
              <line x1="30" y1="20" x2="15" y2="460" stroke="#D97706" strokeWidth="8" strokeLinecap="round" />
              <line x1="250" y1="20" x2="265" y2="460" stroke="#D97706" strokeWidth="8" strokeLinecap="round" />
              <line x1="0" y1="460" x2="50" y2="460" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />
              <line x1="240" y1="460" x2="290" y2="460" stroke="#F59E0B" strokeWidth="8" strokeLinecap="round" />

              {/* Três Vestidos Pendurados */}
              {/* Vestido 1: Magenta */}
              <path d="M 60 50 L 95 50 L 115 280 L 40 280 Z" fill="#DB2777" />
              {/* Vestido 2: Esmeralda */}
              <path d="M 120 50 L 155 50 L 175 290 L 100 290 Z" fill="#059669" />
              {/* Vestido 3: Roxo */}
              <path d="M 180 50 L 215 50 L 235 280 L 160 280 Z" fill="#7C3AED" />
            </g>

            {/* CLIENTE FELIZ À ESQUERDA (Segurando Sacola de Compras) */}
            <g transform="translate(380, 840)">
              {/* Calça e Sapatos Elegantes */}
              <line x1="50" y1="260" x2="45" y2="430" stroke="#1E293B" strokeWidth="20" strokeLinecap="round" />
              <line x1="85" y1="260" x2="90" y2="430" stroke="#1E293B" strokeWidth="20" strokeLinecap="round" />
              <ellipse cx="40" cy="440" rx="14" ry="8" fill="#EC4899" />
              <ellipse cx="95" cy="440" rx="14" ry="8" fill="#EC4899" />

              {/* Casaco Amarelo Mostarda */}
              <path d="M 35 120 L 100 120 L 105 265 L 30 265 Z" fill="#F59E0B" />

              {/* Braço Esquerdo Segurando a Sacola da LinkStudio */}
              <g transform="translate(35, 135) rotate(15)">
                <line x1="0" y1="0" x2="-25" y2="50" stroke="#F59E0B" strokeWidth="16" strokeLinecap="round" />
                <circle cx="-25" cy="55" r="9" fill="#FCD5B5" />
                {/* Sacola de Compras de Luxo */}
                <rect x="-55" y="60" width="60" height="75" rx="6" fill="#FDF2F8" stroke="#EC4899" strokeWidth="3" />
                <path d="M -40 60 C -40 35 -10 35 -10 60" fill="none" stroke="#DB2777" strokeWidth="3" />
                <text x="-25" y="105" textAnchor="middle" fill="#BE185D" fontSize="13" fontWeight="900">MODA</text>
              </g>

              {/* Cabeça da Cliente */}
              <circle cx="68" cy="70" r="28" fill="#FCD5B5" />
              <path d="M 40 65 C 40 30 96 30 96 65 C 90 95 95 120 85 130 C 70 120 40 90 40 65 Z" fill="#451A03" />
              <circle cx="75" cy="68" r="3.5" fill="#0F172A" />
              <path d="M 70 82 Q 78 90 86 82" fill="none" stroke="#BE123C" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* VENDEDORA ELEGANTE À DIREITA (Entregando Nova Compra) */}
            <g transform={`translate(740, ${820 + breathe})`}>
              {/* Calça Preta e Salto Alto */}
              <line x1="55" y1="270" x2="50" y2="445" stroke="#0F172A" strokeWidth="20" strokeLinecap="round" />
              <line x1="95" y1="270" x2="100" y2="445" stroke="#0F172A" strokeWidth="20" strokeLinecap="round" />
              <ellipse cx="45" cy="455" rx="14" ry="7" fill="#831843" />
              <ellipse cx="105" cy="455" rx="14" ry="7" fill="#831843" />

              {/* Vestido Rosé Sofisticado */}
              <path d="M 40 125 L 115 125 L 125 270 L 30 270 Z" fill="#F472B6" stroke="#DB2777" strokeWidth="3" />

              {/* Braço Estendido Entregando Sacola de Presente com Fita Dourada */}
              <g transform="translate(38, 140) rotate(-35)">
                <line x1="0" y1="0" x2="-45" y2="25" stroke="#F472B6" strokeWidth="16" strokeLinecap="round" />
                <line x1="-45" y1="25" x2="-75" y2="10" stroke="#FCD5B5" strokeWidth="14" strokeLinecap="round" />
                {/* Sacola de Presente */}
                <rect x="-115" y="15" width="55" height="70" rx="6" fill="#0F172A" stroke="#F59E0B" strokeWidth="3" />
                <path d="M -98 15 C -98 -5 -78 -5 -78 15" fill="none" stroke="#F59E0B" strokeWidth="3" />
                <circle cx="-88" cy="45" r="10" fill="#F59E0B" />
              </g>

              {/* Cabeça e Penteado Sofisticado */}
              <circle cx="78" cy="70" r="28" fill="#FCD5B5" />
              <path d="M 50 65 C 50 30 106 30 106 65 C 100 45 60 45 50 65 Z" fill="#831843" />
              <circle cx="68" cy="68" r="3.5" fill="#0F172A" />
              <path d="M 64 82 Q 72 90 80 82" fill="none" stroke="#DB2777" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>

          {/* Letreiro Superior */}
          <div
            style={{
              position: 'absolute',
              top: '245px',
              left: '60px',
              right: '60px',
              padding: '16px 24px',
              borderRadius: '20px',
              backgroundColor: 'rgba(45, 16, 42, 0.92)',
              border: '3px solid #EC4899',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              color: '#FDF2F8',
              fontSize: '32px',
              fontWeight: 900,
              letterSpacing: '3px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <ShoppingBag size={40} color="#F472B6" />
            BOUTIQUE MODA &amp; ESTILO
          </div>

          {/* Card Informativo Inferior */}
          <div
            style={{
              position: 'absolute',
              bottom: '220px',
              left: '60px',
              right: '60px',
              padding: '24px 32px',
              borderRadius: '24px',
              backgroundColor: 'rgba(32, 12, 30, 0.95)',
              border: '2px solid #EC4899',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <div style={{ fontSize: '18px', color: '#F472B6', fontWeight: 800 }}>VAREJO DE MODA • VENDAS RECORRENTES</div>
            <h3 style={{ margin: '6px 0', fontSize: '32px', color: '#FFFFFF', fontWeight: 900 }}>Clientes Entrando na Loja</h3>
            <p style={{ margin: 0, fontSize: '20px', color: '#E2E8F0' }}>Campanhas que geram desejo imediato e atraem clientes qualificados.</p>
          </div>
        </div>
      )}
    </div>
  );
};

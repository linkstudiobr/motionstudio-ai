/**
 * CartoonTechRoom.tsx — Ambiente de Escritório Tecnológico Cartoon
 * MotionStudio AI — Módulo de Cenário Cartoon
 *
 * Quarto/escritório tecnológico aconchegante em estilo cartoon 2D/3D:
 * Parede azul profunda com grade de neon suave, luminária de mesa cartoon emitindo cone de luz,
 * prateleira flutuante com planta cartoon e pôster decorativo de segurança digital.
 */

import React from 'react';

interface CartoonTechRoomProps {
  frame: number;
  style?: React.CSSProperties;
}

export const CartoonTechRoom: React.FC<CartoonTechRoomProps> = ({ frame, style }) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#090D1A',
        overflow: 'hidden',
        zIndex: 0,
        ...style,
      }}
    >
      {/* 1. Gradiente de Fundo e Luz Ambiente */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 50% 45%, #172554 0%, #090D1A 75%)',
        }}
      />

      {/* 2. Grade de Linhas Tecnológicas Sutis na Parede */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* 3. Pôster Cartoon na Parede (Esquerda) */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 100,
          width: 180,
          height: 240,
          backgroundColor: '#1E293B',
          border: '6px solid #334155',
          borderRadius: 16,
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.5)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          transform: 'rotate(-3deg)',
        }}
      >
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: '50%',
            backgroundColor: '#3B82F6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Símbolo de Escudo no Pôster */}
          <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#FFFFFF" strokeWidth="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
        <span
          style={{
            fontSize: 14,
            fontWeight: 800,
            color: '#93C5FD',
            fontFamily: 'monospace',
            textAlign: 'center',
          }}
        >
          SEGURANÇA<br />DIGITAL
        </span>
      </div>

      {/* 4. Prateleira com Planta Cartoon (Direita) */}
      <div
        style={{
          position: 'absolute',
          top: 300,
          right: 90,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Planta Cartoon */}
        <div style={{ position: 'relative', width: 90, height: 90 }}>
          {/* Folhas da planta cartoon */}
          <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ overflow: 'visible' }}>
            {/* Folhas verdes ovais */}
            <ellipse cx="50" cy="35" rx="14" ry="24" fill="#22C55E" stroke="#15803D" strokeWidth="3" transform="rotate(-20 50 35)" />
            <ellipse cx="65" cy="40" rx="14" ry="22" fill="#4ADE80" stroke="#15803D" strokeWidth="3" transform="rotate(35 65 40)" />
            <ellipse cx="35" cy="42" rx="12" ry="20" fill="#16A34A" stroke="#15803D" strokeWidth="3" transform="rotate(-50 35 42)" />
            {/* Vaso de barro cartoon */}
            <polygon points="30,55 70,55 64,95 36,95" fill="#EA580C" stroke="#9A3412" strokeWidth="4" />
            <rect x="26" y="50" width="48" height="10" rx="4" fill="#F97316" stroke="#9A3412" strokeWidth="3" />
          </svg>
        </div>

        {/* Prateleira de Madeira Cartoon */}
        <div
          style={{
            width: 180,
            height: 18,
            backgroundColor: '#78350F',
            borderRadius: 6,
            borderBottom: '4px solid #451A03',
            boxShadow: '0 8px 16px rgba(0, 0, 0, 0.4)',
          }}
        />
      </div>

      {/* 5. Luminária de Mesa Cartoon Emitindo Luz (Direita Inferior) */}
      <div
        style={{
          position: 'absolute',
          bottom: 460,
          right: 140,
          zIndex: 4,
        }}
      >
        {/* Cone de Luz Amarela Suave */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: -120,
            width: 240,
            height: 380,
            background: 'linear-gradient(135deg, rgba(254, 240, 138, 0.22) 0%, rgba(254, 240, 138, 0) 70%)',
            clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Estrutura da Luminária em SVG */}
        <svg viewBox="0 0 100 160" width="90" height="144" style={{ overflow: 'visible' }}>
          {/* Cúpula amarela */}
          <path d="M 20 50 L 80 50 L 95 90 L 5 90 Z" fill="#FACC15" stroke="#78350F" strokeWidth="4" />
          {/* Lâmpada brilhante */}
          <circle cx="50" cy="90" r="14" fill="#FEF08A" />
          {/* Braço articulado */}
          <path d="M 50 50 L 50 20 L 85 40 L 85 140" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          {/* Base */}
          <ellipse cx="85" cy="145" rx="20" ry="8" fill="#334155" stroke="#1E293B" strokeWidth="3" />
        </svg>
      </div>

      {/* 6. Partículas Flutuantes Sutis */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: (i * 180 + 80) % 1000,
            top: (800 - ((frame * (1 + i * 0.3)) % 700)),
            width: 8 + (i % 3) * 3,
            height: 8 + (i % 3) * 3,
            borderRadius: '50%',
            backgroundColor: i % 2 === 0 ? '#38BDF8' : '#FDE047',
            opacity: 0.25 + Math.sin(frame * 0.05 + i) * 0.15,
            boxShadow: '0 0 8px currentColor',
          }}
        />
      ))}
    </div>
  );
};


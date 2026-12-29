import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ACADEMIC_META } from '../data';

export const Background: React.FC<{ activePartNumber?: string; totalParts?: number }> = ({
  activePartNumber,
  totalParts = 10,
}) => {
  const frame = useCurrentFrame();

  // Movimento orgânico sutil das ondas de fundo
  const orb1X = interpolate(Math.sin(frame * 0.015), [-1, 1], [100, 260]);
  const orb1Y = interpolate(Math.cos(frame * 0.012), [-1, 1], [80, 220]);
  const orb2X = interpolate(Math.cos(frame * 0.018), [-1, 1], [1600, 1780]);
  const orb2Y = interpolate(Math.sin(frame * 0.014), [-1, 1], [700, 900]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1920,
        height: 1080,
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)',
        overflow: 'hidden',
        fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
      }}
    >
      {/* Luz ambiente volumétrica sutil (orbes difusos em azul e esmeralda) */}
      <div
        style={{
          position: 'absolute',
          left: orb1X,
          top: orb1Y,
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.07) 0%, rgba(37, 99, 235, 0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: orb2X,
          top: orb2Y,
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.06) 0%, rgba(16, 185, 129, 0) 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* Grade tecnológica vetorial muito sutil */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="academicGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            <circle cx="60" cy="60" r="1.5" fill="#94a3b8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#academicGrid)" />
      </svg>

      {/* Barra superior acadêmica permanente */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 70,
          padding: '0 60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(255, 255, 255, 0.75)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          zIndex: 50,
        }}
      >
        {/* Identificação do Projeto */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: 20,
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
            }}
          >
            M
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
              Mentor IA
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#64748b' }}>
              {ACADEMIC_META.projectSubtitle}
            </div>
          </div>
        </div>

        {/* Informações da Disciplina e Professor */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#1e293b' }}>
              {ACADEMIC_META.universitySubject}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#2563eb' }}>
              Orientação: {ACADEMIC_META.professor}
            </div>
          </div>

          {activePartNumber && (
            <div
              style={{
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#1d4ed8',
                padding: '6px 14px',
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.04em',
              }}
            >
              PARTE {activePartNumber} / {totalParts < 10 ? `0${totalParts}` : totalParts}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


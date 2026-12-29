/**
 * CyberShieldSecurity2D3D.tsx — Escudo 2.5D e Interface de Blindagem Digital
 * MotionStudio AI — Módulo de Segurança Digital
 *
 * Apresenta:
 * 1. Escudo 3D translúcido com cadeado biomecânico fechando
 * 2. Módulo de Autenticação em Duas Etapas (2FA) com código dinâmico e smartphone
 * 3. Checklist dos 3 Pilares da Proteção Digital com selos verdes animados
 *
 * 100% livre de emojis Unicode (apenas Lucide Icons).
 */

import React from 'react';
import { interpolate, spring } from 'remotion';
import {
  ShieldCheck,
  Lock,
  Smartphone,
  KeyRound,
  CheckCircle2,
  Sparkles,
  Fingerprint,
  Zap,
} from 'lucide-react';

interface CyberShieldSecurity2D3DProps {
  frame: number;
  show2FA?: boolean;
  showChecklist?: boolean;
  checklistItemsCount?: number;
  scale?: number;
  style?: React.CSSProperties;
}

export const CyberShieldSecurity2D3D: React.FC<CyberShieldSecurity2D3DProps> = ({
  frame,
  show2FA = true,
  showChecklist = false,
  checklistItemsCount = 3,
  scale = 1.0,
  style,
}) => {
  // Pulso holográfico suave
  const pulse = Math.sin(frame * 0.1) * 0.05 + 1.0;
  const hoverY = Math.sin(frame * 0.08) * 6;
  const rotY = 5 + Math.sin(frame * 0.06) * 3;

  // Código 2FA determinístico
  const digits = '849 201';

  return (
    <div
      style={{
        position: 'relative',
        width: 640 * scale,
        perspective: '1200px',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          transform: `translateY(${hoverY}px) rotateY(${rotY}deg)`,
        }}
      >
        {/* ============================================================== */}
        {/* 1. ESCUDO 3D TRANSLÚCIDO COM CADEADO CENTRAL                   */}
        {/* ============================================================== */}
        <div
          style={{
            position: 'relative',
            width: 280,
            height: 320,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${pulse})`,
          }}
        >
          {/* SVG do Escudo de Alta Fidelidade */}
          <svg
            viewBox="0 0 280 320"
            width="100%"
            height="100%"
            style={{
              overflow: 'visible',
              filter: 'drop-shadow(0 0 35px rgba(16, 185, 129, 0.45))',
            }}
          >
            <defs>
              <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#059669" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#047857" stopOpacity="0.9" />
              </linearGradient>

              <linearGradient id="shieldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>

              <radialGradient id="shieldCore" cx="50%" cy="40%" r="50%">
                <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Formato Geométrico do Escudo Medieval/Cibernético */}
            <path
              d="M 140 20 
                 C 220 20, 260 50, 260 120 
                 C 260 220, 180 270, 140 300 
                 C 100 270, 20 220, 20 120 
                 C 20 50, 60 20, 140 20 Z"
              fill="url(#shieldGrad)"
              stroke="url(#shieldBorder)"
              strokeWidth="6"
            />
            {/* Núcleo de brilho especular */}
            <path
              d="M 140 35 
                 C 205 35, 240 60, 240 120 
                 C 240 205, 175 250, 140 280 
                 C 105 250, 40 205, 40 120 
                 C 40 60, 75 35, 140 35 Z"
              fill="url(#shieldCore)"
            />
          </svg>

          {/* Cadeado Central Dourado em Relevo */}
          <div
            style={{
              position: 'absolute',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#1e293b',
              width: 110,
              height: 110,
              borderRadius: 28,
              border: '3px solid #38bdf8',
              boxShadow: '0 0 25px rgba(56, 189, 248, 0.6), inset 0 0 15px rgba(56, 189, 248, 0.3)',
            }}
          >
            <Lock size={56} color="#38bdf8" />
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. CARD HOLOGRÁFICO DE VERIFICAÇÃO EM DUAS ETAPAS (2FA)         */}
        {/* ============================================================== */}
        {show2FA && (
          <div
            style={{
              width: '100%',
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              borderRadius: 20,
              border: '2px solid rgba(56, 189, 248, 0.4)',
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  backgroundColor: 'rgba(56, 189, 248, 0.15)',
                  padding: 12,
                  borderRadius: 14,
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                }}
              >
                <Smartphone size={32} color="#38bdf8" />
              </div>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f8fafc' }}>
                  Autenticação 2FA Ativa
                </div>
                <div style={{ fontSize: '0.95rem', color: '#94a3b8', fontWeight: 600 }}>
                  Código temporário de segurança
                </div>
              </div>
            </div>

            {/* Código de 6 dígitos brilhante */}
            <div
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid #10b981',
                padding: '8px 18px',
                borderRadius: 12,
                fontFamily: 'monospace',
                fontSize: '1.4rem',
                fontWeight: 900,
                color: '#34d399',
                letterSpacing: '0.12em',
                boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)',
              }}
            >
              {digits}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 3. CHECKLIST DOS 3 HÁBITOS DE SEGURANÇA                         */}
        {/* ============================================================== */}
        {showChecklist && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {[
              { title: '1. Desconfie de Urgência', desc: 'Golpistas tentam te fazer agir sem pensar.' },
              { title: '2. Cheque o Remetente Real', desc: 'Verifique se o e-mail bate com o site oficial.' },
              { title: '3. Ative o 2FA em Tudo', desc: 'Dupla camada contra roubo de senhas.' },
            ]
              .slice(0, checklistItemsCount)
              .map((item, idx) => (
                <div
                  key={`habit-${idx}`}
                  style={{
                    backgroundColor: 'rgba(6, 78, 59, 0.4)',
                    border: '1.5px solid #10b981',
                    borderRadius: 16,
                    padding: '14px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  <CheckCircle2 size={32} color="#34d399" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '0.95rem', color: '#a7f3d0' }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};


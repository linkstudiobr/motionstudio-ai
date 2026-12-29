/**
 * CartoonDeskComputer.tsx — Computador, Monitor, Teclado e Interface Cartoon
 * MotionStudio AI — Módulo de Cenário e Interfaces Cartoon
 *
 * Contém a mesa cartoon, monitor estilizado com bordas arredondadas e webcam,
 * teclado mecânico cartoon com teclas que afundam fisicamente na digitação,
 * mouse cartoon com cabo ondulado e tela de navegador com formulário interativo de login.
 */

import React from 'react';
import { interpolate, spring } from 'remotion';
import { Shield, ShieldAlert, ShieldCheck, Lock, Unlock, Check, AlertTriangle } from 'lucide-react';
import { CartoonLock3D } from './CartoonLock3D';

export type ComputerScreenMode = 'weak_login' | 'strong_login' | 'tips_overview' | 'screen_locked';

interface CartoonDeskComputerProps {
  frame: number;
  fps?: number;
  mode?: ComputerScreenMode;
  scale?: number;
  cameraZoom?: number;
  style?: React.CSSProperties;
}

export const CartoonDeskComputer: React.FC<CartoonDeskComputerProps> = ({
  frame,
  fps = 60,
  mode = 'weak_login',
  scale = 1,
  cameraZoom = 1,
  style,
}) => {
  // 1. Digitação animada na Cena 1 ("123456")
  // 6 teclas entre os frames 120 e 240
  const weakChars = ['1', '2', '3', '4', '5', '6'];
  const weakTypingStart = 100;
  const weakTypingInterval = 20; // 1 caractere a cada 20 frames (~0.33s)
  
  let weakTypedCount = 0;
  if (mode === 'weak_login') {
    if (frame >= weakTypingStart) {
      weakTypedCount = Math.min(6, Math.floor((frame - weakTypingStart) / weakTypingInterval) + 1);
    }
  }

  // 2. Digitação animada na Cena 3 ("Vento!83_Lua#R7p")
  // 15 caracteres entre os frames 40 e 220
  const strongPassword = "Vento!83_Lua#R7p";
  const strongTypingStart = 30;
  const strongTypingInterval = 12; // 1 caractere a cada 12 frames (0.2s)

  let strongTypedCount = 0;
  if (mode === 'strong_login') {
    if (frame >= strongTypingStart) {
      strongTypedCount = Math.min(strongPassword.length, Math.floor((frame - strongTypingStart) / strongTypingInterval) + 1);
    }
  }

  // 3. Barra de segurança dinâmica para senha forte (Vermelho -> Amarelo -> Verde)
  const strongProgress = Math.min(100, Math.floor((strongTypedCount / strongPassword.length) * 100));
  const securityColor =
    mode === 'weak_login'
      ? '#EF4444' // Vermelho
      : strongProgress < 40
      ? '#EF4444' // Vermelho
      : strongProgress < 75
      ? '#F59E0B' // Amarelo
      : '#10B981'; // Verde Esmeralda

  // 4. Animação de tecla pressionada (squash da tecla ativa)
  const activeKeyIndex =
    mode === 'weak_login' && weakTypedCount > 0 && weakTypedCount <= 6
      ? (frame - weakTypingStart) % weakTypingInterval < 8 ? weakTypedCount : -1
      : -1;

  return (
    <div
      style={{
        position: 'relative',
        width: 860 * scale,
        height: 720 * scale,
        transform: `scale(${cameraZoom})`,
        transformOrigin: 'center center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        ...style,
      }}
    >
      {/* ========================================================================= */}
      {/* MONITOR CARTOON GIGANTE (CHUNKY BEVEL) */}
      {/* ========================================================================= */}
      <div
        style={{
          position: 'relative',
          width: 760,
          height: 480,
          backgroundColor: '#0F172A',
          border: '14px solid #1E293B',
          borderRadius: 36,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        {/* Webcam Cartoon no topo do monitor */}
        <div
          style={{
            position: 'absolute',
            top: 4,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            zIndex: 30,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#020617',
              border: '2px solid #334155',
            }}
          />
          {/* LED Verde da webcam piscando */}
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: frame % 60 < 45 ? '#22C55E' : '#15803D',
              boxShadow: '0 0 6px #22C55E',
            }}
          />
        </div>

        {/* ========================================================================= */}
        {/* BARRA SUPERIOR DO NAVEGADOR CARTOON */}
        {/* ========================================================================= */}
        <div
          style={{
            height: 52,
            backgroundColor: '#1E293B',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: 12,
            borderBottom: '3px solid #0F172A',
          }}
        >
          {/* Botões Semáforo do Mac/Navegador */}
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#10B981' }} />
          </div>

          {/* Campo de URL com Cadeado SSL */}
          <div
            style={{
              flex: 1,
              height: 32,
              backgroundColor: '#0F172A',
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              padding: '0 14px',
              gap: 8,
              border: '1.5px solid #334155',
            }}
          >
            <Lock size={14} color="#10B981" />
            <span
              style={{
                fontSize: 13,
                fontFamily: 'monospace',
                color: '#94A3B8',
                letterSpacing: 0.5,
              }}
            >
              https://meuacesso.seguro/login
            </span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* CONTEÚDO DA TELA: FORMULÁRIO DE LOGIN CARTOON */}
        {/* ========================================================================= */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0B1120',
            backgroundImage: 'radial-gradient(#1E293B 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px 40px',
            position: 'relative',
          }}
        >
          {/* Card de Login Flutuante */}
          <div
            style={{
              width: '100%',
              maxWidth: 580,
              backgroundColor: 'rgba(30, 41, 59, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255, 255, 255, 0.1)',
              borderRadius: 24,
              padding: '24px 32px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              boxShadow: '0 16px 36px rgba(0, 0, 0, 0.4)',
            }}
          >
            {/* Cabeçalho do Card */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    backgroundColor: '#3B82F6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.4)',
                  }}
                >
                  <Lock size={20} color="#FFFFFF" />
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#FFFFFF', letterSpacing: -0.3 }}>
                    Portal de Acesso Seguro
                  </div>
                  <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>
                    Identificação de Usuário
                  </div>
                </div>
              </div>

              {/* Status Pill */}
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  backgroundColor: `${securityColor}22`,
                  border: `1.5px solid ${securityColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: securityColor,
                    boxShadow: `0 0 8px ${securityColor}`,
                  }}
                />
                <span style={{ fontSize: 13, fontWeight: 700, color: securityColor }}>
                  {mode === 'weak_login'
                    ? (weakTypedCount > 0 ? 'VULNERÁVEL' : 'DIGITANDO...')
                    : strongProgress >= 100
                    ? '100% BLINDADA'
                    : 'ANALISANDO...'}
                </span>
              </div>
            </div>

            {/* Campo 1: Usuário */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#CBD5E1' }}>Nome de Usuário</span>
              <div
                style={{
                  height: 42,
                  backgroundColor: '#0F172A',
                  borderRadius: 12,
                  border: '1.5px solid #334155',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 16px',
                  color: '#38BDF8',
                  fontSize: 15,
                  fontWeight: 600,
                  fontFamily: 'monospace',
                }}
              >
                @alex_cartoon
              </div>
            </div>

            {/* Campo 2: Senha */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#CBD5E1' }}>Chave de Acesso (Senha)</span>
                {mode === 'weak_login' && weakTypedCount >= 6 && (
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#EF4444' }}>SENHA MUITO FRACA!</span>
                )}
                {mode === 'strong_login' && strongTypedCount >= strongPassword.length && (
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#10B981' }}>MUITO FORTE & SEGURA!</span>
                )}
              </div>

              {/* Input da Senha com caracteres saltando */}
              <div
                style={{
                  height: 46,
                  backgroundColor: '#0F172A',
                  borderRadius: 12,
                  border: `2px solid ${securityColor}`,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 16px',
                  gap: 4,
                  boxShadow: `0 0 16px ${securityColor}33`,
                  position: 'relative',
                }}
              >
                {/* Exibição da senha fraca digitada na Cena 1 */}
                {mode === 'weak_login' && (
                  <>
                    {weakChars.slice(0, weakTypedCount).map((char, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: 20,
                          fontWeight: 800,
                          color: '#F87171',
                          fontFamily: 'monospace',
                          display: 'inline-block',
                          transform: `scale(${i === weakTypedCount - 1 ? 1.25 : 1})`,
                          transition: 'transform 0.1s ease',
                        }}
                      >
                        {char}
                      </span>
                    ))}
                    {weakTypedCount < 6 && (
                      <div
                        style={{
                          width: 3,
                          height: 22,
                          backgroundColor: '#38BDF8',
                          opacity: frame % 30 < 15 ? 1 : 0,
                        }}
                      />
                    )}
                  </>
                )}

                {/* Exibição da senha forte digitada na Cena 3 */}
                {mode === 'strong_login' && (
                  <>
                    {strongPassword.slice(0, strongTypedCount).split('').map((char, i) => {
                      const isSymbol = /[!_#]/.test(char);
                      const isNumber = /[0-9]/.test(char);
                      const charColor = isSymbol ? '#F43F5E' : isNumber ? '#FACC15' : '#38BDF8';
                      return (
                        <span
                          key={i}
                          style={{
                            fontSize: 18,
                            fontWeight: 800,
                            color: charColor,
                            fontFamily: 'monospace',
                            display: 'inline-block',
                            transform: `scale(${i === strongTypedCount - 1 ? 1.25 : 1})`,
                          }}
                        >
                          {char}
                        </span>
                      );
                    })}
                    {strongTypedCount < strongPassword.length && (
                      <div
                        style={{
                          width: 3,
                          height: 22,
                          backgroundColor: '#10B981',
                          opacity: frame % 30 < 15 ? 1 : 0,
                        }}
                      />
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Barra de Progresso / Força da Senha */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
              <div
                style={{
                  height: 10,
                  width: '100%',
                  backgroundColor: '#0F172A',
                  borderRadius: 6,
                  overflow: 'hidden',
                  border: '1px solid #334155',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width:
                      mode === 'weak_login'
                        ? `${(weakTypedCount / 6) * 20}%` // Fica em no máximo 20%
                        : `${strongProgress}%`,
                    backgroundColor: securityColor,
                    boxShadow: `0 0 10px ${securityColor}`,
                    transition: 'width 0.1s ease-out, background-color 0.2s',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SUPORTE / HASTE DO MONITOR CARTOON */}
      {/* ========================================================================= */}
      <div
        style={{
          width: 70,
          height: 55,
          backgroundColor: '#334155',
          borderLeft: '4px solid #475569',
          borderRight: '4px solid #1E293B',
          zIndex: 5,
        }}
      />
      {/* Base redonda do suporte */}
      <div
        style={{
          width: 220,
          height: 18,
          borderRadius: 12,
          backgroundColor: '#1E293B',
          border: '3px solid #475569',
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.4)',
          zIndex: 6,
        }}
      />

      {/* ========================================================================= */}
      {/* TECLADO MECÂNICO CARTOON (COM TECLAS SALIENTES QUE AFUNDAM) */}
      {/* ========================================================================= */}
      <div
        style={{
          position: 'relative',
          width: 520,
          height: 110,
          backgroundColor: '#1E293B',
          border: '5px solid #0F172A',
          borderRadius: 20,
          boxShadow: '0 16px 28px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 6,
          marginTop: -6,
          zIndex: 12,
          perspective: 600,
          transform: 'rotateX(18deg)',
        }}
      >
        {/* Linha Numérica de Teclas Cartoon (1, 2, 3, 4, 5, 6, ...) */}
        <div style={{ display: 'flex', gap: 8 }}>
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((num, idx) => {
            const isPressed = activeKeyIndex === idx + 1;
            return (
              <div
                key={num}
                style={{
                  width: 36,
                  height: 32,
                  backgroundColor: isPressed ? '#F43F5E' : '#334155',
                  border: isPressed ? '2px solid #FFE4E6' : '2px solid #475569',
                  borderBottom: isPressed ? '2px solid #881337' : '6px solid #0F172A',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isPressed ? '#FFFFFF' : '#CBD5E1',
                  fontSize: 14,
                  fontWeight: 800,
                  transform: isPressed ? 'translateY(4px)' : 'none',
                  boxShadow: isPressed ? '0 0 10px #F43F5E' : 'none',
                }}
              >
                {num}
              </div>
            );
          })}
        </div>

        {/* Linha QWERTY Cartoon */}
        <div style={{ display: 'flex', gap: 7 }}>
          {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((key) => (
            <div
              key={key}
              style={{
                width: 38,
                height: 28,
                backgroundColor: '#283548',
                border: '1.5px solid #475569',
                borderBottom: '5px solid #0F172A',
                borderRadius: 7,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#94A3B8',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {key}
            </div>
          ))}
        </div>

        {/* Barra de Espaço Cartoon */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div
            style={{
              width: 180,
              height: 22,
              backgroundColor: '#38BDF8',
              borderRadius: 6,
              borderBottom: '4px solid #0284C7',
            }}
          />
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOUSE CARTOON COM CABO ONDULADO */}
      {/* ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          right: 80,
          bottom: 25,
          width: 50,
          height: 80,
          backgroundColor: '#334155',
          borderRadius: '24px 24px 20px 20px',
          border: '3px solid #0F172A',
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.4)',
          zIndex: 14,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 8,
        }}
      >
        {/* Roda de Scroll iluminada */}
        <div
          style={{
            width: 8,
            height: 18,
            borderRadius: 4,
            backgroundColor: '#38BDF8',
            boxShadow: '0 0 6px #38BDF8',
          }}
        />
        {/* Cabo Cartoon */}
        <svg
          style={{
            position: 'absolute',
            top: -30,
            left: 20,
            overflow: 'visible',
            width: 40,
            height: 35,
          }}
        >
          <path d="M 5 35 Q 20 15 5 0 Q -10 -15 0 -30" fill="none" stroke="#64748B" strokeWidth="3" />
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* SUPERFÍCIE DA MESA CARTOON */}
      {/* ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: 75,
          backgroundColor: '#78350F',
          backgroundImage: 'linear-gradient(to right, #78350F, #92400E, #78350F)',
          borderTop: '6px solid #D97706',
          borderRadius: '16px 16px 0 0',
          boxShadow: '0 -8px 24px rgba(0, 0, 0, 0.3)',
          zIndex: 2,
        }}
      />
    </div>
  );
};


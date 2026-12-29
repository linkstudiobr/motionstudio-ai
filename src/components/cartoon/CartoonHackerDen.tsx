/**
 * CartoonHackerDen.tsx — Covil Neon do Hacker Cartoon & Terminal de Quebra de Senha
 * MotionStudio AI — Módulo de Cenário Hacker e Telas Cibernéticas
 *
 * Apresenta monitores neon múltiplos, chuva de códigos matriciais,
 * terminal de ataque de força bruta fictício, relógio cartoon com ponteiros girando rápido
 * e banners de resultado ("SENHA DESCOBERTA!" e "Tentativa não concluída").
 */

import React from 'react';
import { interpolate, spring } from 'remotion';
import { Terminal, AlertOctagon, CheckCircle2, Clock, Zap, Cpu, Flame } from 'lucide-react';
import { CartoonShield3D } from './CartoonShield3D';

export type HackerDenMode = 'cracking_weak' | 'cracking_strong_stalled';

interface CartoonHackerDenProps {
  frame: number;
  fps?: number;
  mode?: HackerDenMode;
  scale?: number;
  style?: React.CSSProperties;
}

export const CartoonHackerDen: React.FC<CartoonHackerDenProps> = ({
  frame,
  fps = 60,
  mode = 'cracking_weak',
  scale = 1,
  style,
}) => {
  // 1. Progresso na quebra de senha fraca (Cena 2):
  // Rápido: de 0% a 100% entre os frames 40 e 180 (aprox. 2.3 segundos)
  const weakCrackProgress = Math.min(100, Math.floor(interpolate(frame, [40, 180], [0, 100], { extrapolateRight: 'clamp' })));
  const isWeakCracked = weakCrackProgress >= 100;

  // 2. Progresso na quebra de senha forte (Cena 4):
  // Lento e trava em 8% aos 120 frames
  const strongCrackProgress = Math.min(8, Math.floor(interpolate(frame, [30, 120], [0, 8], { extrapolateRight: 'clamp' })));
  const isStalled = frame >= 140;

  // 3. Ponteiros do relógio cartoon girando velozmente na Cena 4
  const clockHourRotation = mode === 'cracking_strong_stalled' ? (frame * 18) % 360 : 0;
  const clockMinuteRotation = mode === 'cracking_strong_stalled' ? (frame * 72) % 360 : 0;

  // 4. Efeito de deflexão do escudo na Cena 4
  const showShieldDeflection = mode === 'cracking_strong_stalled' && frame >= 180;

  return (
    <div
      style={{
        position: 'relative',
        width: 1080 * scale,
        height: 1920 * scale,
        backgroundColor: '#050711',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        ...style,
      }}
    >
      {/* ========================================================================= */}
      {/* FUNDO CYBER COM CHUVA DE CÓDIGOS MATRIX & NEON */}
      {/* ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 50% 30%, #1E1B4B 0%, #050711 70%)',
          zIndex: 1,
        }}
      />

      {/* Partículas / Colunas de código caindo */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.15, zIndex: 2 }}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
          <div
            key={col}
            style={{
              position: 'absolute',
              left: col * 140 + 20,
              top: ((frame * (2 + col)) % 900) - 400,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              color: col % 2 === 0 ? '#10B981' : '#06B6D4',
              fontFamily: 'monospace',
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            <span>010110</span>
            <span>HASH_X</span>
            <span>TRY_KEY</span>
            <span>MD5_99</span>
            <span>0xFF4A</span>
            <span>CRACK</span>
          </div>
        ))}
      </div>

      {/* Cabos Neon pendurados nas laterais */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 600,
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        <path d="M 0 40 Q 180 180 320 220" fill="none" stroke="#06B6D4" strokeWidth="5" opacity="0.6" />
        <path d="M 1080 30 Q 900 190 760 210" fill="none" stroke="#A855F7" strokeWidth="6" opacity="0.6" />
        <path d="M 0 110 Q 220 280 400 310" fill="none" stroke="#10B981" strokeWidth="4" opacity="0.5" />
      </svg>

      {/* ========================================================================= */}
      {/* MONITORES AUXILIARES FLUTUANTES NO TOPO */}
      {/* ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          width: 960,
          display: 'flex',
          justifyContent: 'space-between',
          zIndex: 6,
        }}
      >
        {/* Monitor Lateral Esquerdo */}
        <div
          style={{
            width: 260,
            height: 190,
            backgroundColor: '#0F172A',
            border: '4px solid #1E293B',
            borderRadius: 18,
            boxShadow: '0 12px 30px rgba(0, 240, 255, 0.2)',
            padding: 12,
            transform: 'rotate(-6deg)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Cpu size={14} color="#06B6D4" />
            <span style={{ fontSize: 11, fontFamily: 'monospace', color: '#38BDF8', fontWeight: 700 }}>
              GPU_CLUSTERS [ACTIVE]
            </span>
          </div>
          <div style={{ fontSize: 10, fontFamily: 'monospace', color: '#94A3B8', lineHeight: 1.5 }}>
            SPEED: 18.4 B/sec<br />
            ALGO: DICTIONARY<br />
            STATUS: RUNNING
          </div>
          {/* Ondas sonoras / bar charts cartoon */}
          <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 40, marginTop: 'auto' }}>
            {[30, 80, 50, 95, 60, 40, 90, 70, 85].map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${(h + Math.sin(frame * 0.4 + i) * 20)}%`,
                  backgroundColor: '#06B6D4',
                  borderRadius: 2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Relógio Cartoon com Ponteiros Girando Rápido (Se na Cena 4) */}
        {mode === 'cracking_strong_stalled' && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: -30,
              transform: 'translateX(-50%)',
              width: 140,
              height: 140,
              borderRadius: '50%',
              backgroundColor: '#1E293B',
              border: '6px solid #F59E0B',
              boxShadow: '0 0 24px rgba(245, 158, 11, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 15,
            }}
          >
            {/* Mostrador do Relógio */}
            <div style={{ position: 'relative', width: 110, height: 110 }}>
              {/* Marcações */}
              <div style={{ position: 'absolute', top: 4, left: 52, width: 6, height: 10, backgroundColor: '#CBD5E1' }} />
              <div style={{ position: 'absolute', bottom: 4, left: 52, width: 6, height: 10, backgroundColor: '#CBD5E1' }} />
              <div style={{ position: 'absolute', left: 4, top: 52, width: 10, height: 6, backgroundColor: '#CBD5E1' }} />
              <div style={{ position: 'absolute', right: 4, top: 52, width: 10, height: 6, backgroundColor: '#CBD5E1' }} />

              {/* Ponteiro das Horas */}
              <div
                style={{
                  position: 'absolute',
                  top: 55,
                  left: 55,
                  width: 32,
                  height: 6,
                  backgroundColor: '#EF4444',
                  borderRadius: 3,
                  transformOrigin: '0% 50%',
                  transform: `rotate(${clockHourRotation}deg)`,
                }}
              />
              {/* Ponteiro dos Minutos */}
              <div
                style={{
                  position: 'absolute',
                  top: 55,
                  left: 55,
                  width: 44,
                  height: 4,
                  backgroundColor: '#FACC15',
                  borderRadius: 2,
                  transformOrigin: '0% 50%',
                  transform: `rotate(${clockMinuteRotation}deg)`,
                }}
              />
              {/* Pino Central */}
              <div
                style={{
                  position: 'absolute',
                  top: 51,
                  left: 51,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 0 6px #FFFFFF',
                }}
              />
            </div>
            {/* Badge de Tempo Passando */}
            <div
              style={{
                position: 'absolute',
                bottom: -28,
                backgroundColor: '#78350F',
                padding: '4px 10px',
                borderRadius: 12,
                border: '1.5px solid #F59E0B',
                fontSize: 11,
                fontWeight: 800,
                color: '#FEF3C7',
                whiteSpace: 'nowrap',
              }}
            >
              TEMPO INDETERMINADO!
            </div>
          </div>
        )}

        {/* Monitor Lateral Direito */}
        <div
          style={{
            width: 260,
            height: 190,
            backgroundColor: '#0F172A',
            border: '4px solid #1E293B',
            borderRadius: 18,
            boxShadow: '0 12px 30px rgba(168, 85, 247, 0.2)',
            padding: 12,
            transform: 'rotate(6deg)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Zap size={14} color="#A855F7" />
            <span style={{ fontSize: 11, fontFamily: 'monospace', color: '#C084FC', fontWeight: 700 }}>
              DICTIONARY_STREAM
            </span>
          </div>
          <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#E2E8F0', lineHeight: 1.6 }}>
            &gt; qwerty (FAIL)<br />
            &gt; brasil2024 (FAIL)<br />
            &gt; admin123 (FAIL)<br />
            &gt; {mode === 'cracking_weak' && isWeakCracked ? '123456 (FOUND!)' : 'testing...'}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MONITOR PRINCIPAL GIGANTE DO HACKER (CENTRO) */}
      {/* ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          top: 400,
          width: 880,
          height: 520,
          backgroundColor: '#0B0F19',
          border: '10px solid #1E293B',
          borderRadius: 32,
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 40px rgba(6, 182, 212, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          zIndex: 8,
        }}
      >
        {/* Barra de Título do Terminal Hacker */}
        <div
          style={{
            height: 48,
            backgroundColor: '#161F30',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            justifyContent: 'space-between',
            borderBottom: '2px solid #0B0F19',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={18} color="#06B6D4" />
            <span style={{ fontSize: 13, fontFamily: 'monospace', fontWeight: 800, color: '#38BDF8' }}>
              CRACKER_AI_TOOLKIT v4.9 — TARGET: @alex_cartoon
            </span>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
          </div>
        </div>

        {/* Área Central do Terminal Hacker */}
        <div
          style={{
            flex: 1,
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          {/* Status e Linhas de Tentativa */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 18px',
                backgroundColor: '#1E293B',
                borderRadius: 14,
              }}
            >
              <span style={{ fontSize: 14, fontFamily: 'monospace', color: '#94A3B8', fontWeight: 600 }}>
                ALVO: Conta Web Pessoal
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontFamily: 'monospace',
                  fontWeight: 800,
                  color: mode === 'cracking_weak' && isWeakCracked ? '#EF4444' : '#FACC15',
                }}
              >
                {mode === 'cracking_weak'
                  ? (isWeakCracked ? 'STATUS: INVASÃO BEM-SUCEDIDA' : 'TESTANDO PADRÕES...')
                  : isStalled
                  ? 'STATUS: BLOQUEADO POR ENTROPIA'
                  : 'PROGRESSO INTERROMPIDO'}
              </span>
            </div>

            {/* Simulação de Linhas de Combinação Passando */}
            <div
              style={{
                height: 100,
                backgroundColor: '#020617',
                borderRadius: 14,
                border: '1.5px solid #1E293B',
                padding: 14,
                fontFamily: 'monospace',
                fontSize: 14,
                color: '#34D399',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <div>[+] Gerando matriz combinatória... OK</div>
              <div>
                [+] Candidato atual: &nbsp;
                <span style={{ color: '#FACC15', fontWeight: 800 }}>
                  {mode === 'cracking_weak'
                    ? (isWeakCracked ? '123456 [SENHA ENCONTRADA!]' : `12345${(frame % 9) + 1}`)
                    : `Vento!83_Lua#R7p [IMPROVÁVEL]`}
                </span>
              </div>
              <div style={{ color: '#94A3B8' }}>
                {mode === 'cracking_weak'
                  ? 'Entropia da senha: 12 bits (Vulnerabilidade extrema)'
                  : 'Entropia da senha: 88 bits (Complexidade de alto nível)'}
              </div>
            </div>
          </div>

          {/* Barra de Progresso do Hacker */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#E2E8F0', fontFamily: 'monospace' }}>
                PROGRESSO DO ATAQUE:
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 900,
                  fontFamily: 'monospace',
                  color: mode === 'cracking_weak' ? '#EF4444' : '#F59E0B',
                }}
              >
                {mode === 'cracking_weak' ? `${weakCrackProgress}%` : `${strongCrackProgress}%`}
              </span>
            </div>

            {/* Barra */}
            <div
              style={{
                height: 24,
                backgroundColor: '#1E293B',
                borderRadius: 12,
                overflow: 'hidden',
                border: '2px solid #334155',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: mode === 'cracking_weak' ? `${weakCrackProgress}%` : `${strongCrackProgress}%`,
                  backgroundColor: mode === 'cracking_weak' ? '#EF4444' : '#F59E0B',
                  boxShadow: `0 0 16px ${mode === 'cracking_weak' ? '#EF4444' : '#F59E0B'}`,
                }}
              />
            </div>
          </div>

          {/* ========================================================================= */}
          {/* POPUP DE CONFIRMAÇÃO CENA 2: "SENHA DESCOBERTA!" */}
          {/* ========================================================================= */}
          {mode === 'cracking_weak' && isWeakCracked && (
            <div
              style={{
                position: 'absolute',
                inset: 20,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '6px solid #EF4444',
                borderRadius: 24,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                boxShadow: '0 0 40px rgba(239, 68, 68, 0.6)',
                zIndex: 20,
                animation: 'pulse 0.5s infinite alternate',
              }}
            >
              <div
                style={{
                  padding: '8px 24px',
                  borderRadius: 24,
                  backgroundColor: '#7F1D1D',
                  color: '#FEE2E2',
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: 2,
                }}
              >
                ALERTA CRÍTICO
              </div>
              <div
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textAlign: 'center',
                  textShadow: '0 4px 20px rgba(239, 68, 68, 0.8)',
                  letterSpacing: -1,
                }}
              >
                SENHA DESCOBERTA!
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontFamily: 'monospace',
                  color: '#FCA5A5',
                  backgroundColor: '#450A0A',
                  padding: '8px 28px',
                  borderRadius: 14,
                  border: '2px solid #EF4444',
                  fontWeight: 800,
                }}
              >
                "123456" — QUEBRADA EM 2 SEGUNDOS
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* POPUP DE FRUSTRAÇÃO CENA 4: "TENTATIVA NÃO CONCLUÍDA" */}
          {/* ========================================================================= */}
          {mode === 'cracking_strong_stalled' && isStalled && (
            <div
              style={{
                position: 'absolute',
                inset: 20,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '6px solid #F59E0B',
                borderRadius: 24,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                boxShadow: '0 0 40px rgba(245, 158, 11, 0.5)',
                zIndex: 20,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  backgroundColor: '#78350F',
                  border: '3px solid #F59E0B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <AlertOctagon size={34} color="#FDE047" />
              </div>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  textAlign: 'center',
                  letterSpacing: -0.5,
                }}
              >
                Tentativa não concluída.
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontFamily: 'monospace',
                  color: '#FEF08A',
                  textAlign: 'center',
                  maxWidth: 500,
                  lineHeight: 1.4,
                }}
              >
                A complexidade desta senha exige trilhões de tentativas. Acesso bloqueado.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ESCUDO DE DEFLEXÃO GIGANTE (CENA 4) */}
      {/* ========================================================================= */}
      {showShieldDeflection && (
        <div
          style={{
            position: 'absolute',
            top: 450,
            zIndex: 35,
          }}
        >
          <CartoonShield3D frame={frame - 180} isDeflecting={true} scale={1.3} />
        </div>
      )}
    </div>
  );
};


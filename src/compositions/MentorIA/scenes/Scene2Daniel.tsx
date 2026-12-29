import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AlertTriangle, Clock, Target, Wifi, Frown, LogOut, BookOpen, Layers } from 'lucide-react';

export const Scene2Daniel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 1080: O Problema das Plataformas Tradicionais
  // 1080 - 2220: Os 3 Perfis Prejudicados (Iniciante, Experiente, Evasão)
  // 2220 - 3256: Fatores Desconsiderados & O Desafio

  const phase = frame < 1080 ? 1 : frame < 2220 ? 2 : 3;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 1080, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2220, fps, config: { damping: 14, stiffness: 100 } });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1920,
        height: 1080,
        padding: '110px 100px 120px 100px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
      }}
    >
      {/* Cabeçalho */}
      <div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            background: '#fee2e2',
            color: '#b91c1c',
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <AlertTriangle size={16} />
          CONTEXTUALIZAÇÃO E DIAGNÓSTICO DO PROBLEMA
        </div>
        <h1
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: '#0f172a',
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          O problema: trilhas iguais para estudantes diferentes
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Plataformas on-line tradicionais oferecem a mesma sequência linear ignorando contextos individuais.
        </p>
      </div>

      {/* Conteúdo Central */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {phase === 1 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              gap: 40,
              opacity: interpolate(spring1, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(spring1, [0, 1], [30, 0])}px)`,
            }}
          >
            {/* Box 1: A Promessa das Plataformas */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '40px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: '#eff6ff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <BookOpen size={30} />
              </div>
              <h3 style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', margin: '0 0 12px 0' }}>
                Educação On-line em Expansão
              </h3>
              <p style={{ fontSize: 18, color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Crucial para quem busca aprender tecnologia, mudar de carreira ou atualizar conhecimentos em um mercado veloz.
              </p>
            </div>

            {/* Box 2: O Gargalo Crítico */}
            <div
              style={{
                flex: 1.2,
                background: '#fff1f2',
                borderRadius: 24,
                padding: '40px',
                border: '2px solid #fecdd3',
                boxShadow: '0 12px 36px rgba(225, 29, 72, 0.08)',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: '#ffe4e6',
                  color: '#e11d48',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <AlertTriangle size={30} />
              </div>
              <h3 style={{ fontSize: 26, fontWeight: 800, color: '#9f1239', margin: '0 0 12px 0' }}>
                Sequência Rígida e Padronizada
              </h3>
              <p style={{ fontSize: 18, color: '#881337', lineHeight: 1.6, margin: 0 }}>
                A mesma ordem de aulas é imposta para todos, desconsiderando se a pessoa tem 1 hora ou 8 horas por dia, se já programa ou se nunca viu código.
              </p>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              gap: 32,
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            {/* Estudante 1: Iniciante Sobrecarregado */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '36px',
                border: '2px solid #ef4444',
                boxShadow: '0 12px 30px rgba(239, 68, 68, 0.1)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  background: '#fee2e2',
                  color: '#b91c1c',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}
              >
                PERFIL INICIANTE
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    background: '#fef2f2',
                    color: '#dc2626',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <AlertTriangle size={26} />
                </div>
                <h4 style={{ fontSize: 22, fontWeight: 800, color: '#991b1b', margin: 0 }}>
                  Sobrecarga Cognitiva
                </h4>
              </div>
              <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                Conteúdos avançados sem etapas intermediárias geram ansiedade e sentimento de incapacidade precoce.
              </p>
            </div>

            {/* Estudante 2: Experiente Entediado */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '36px',
                border: '2px solid #f97316',
                boxShadow: '0 12px 30px rgba(249, 115, 22, 0.1)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  background: '#ffedd5',
                  color: '#c2410c',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}
              >
                PERFIL EXPERIENTE
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    background: '#fff7ed',
                    color: '#ea580c',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Frown size={26} />
                </div>
                <h4 style={{ fontSize: 22, fontWeight: 800, color: '#9a3412', margin: 0 }}>
                  Desmotivação & Tédio
                </h4>
              </div>
              <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                Atividades excessivamente básicas e lentas obrigam o estudante a rever o que já domina, matando o engajamento.
              </p>
            </div>

            {/* Estudante 3: Abandono / Evasão */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '36px',
                border: '2px solid #b91c1c',
                boxShadow: '0 12px 30px rgba(185, 28, 28, 0.12)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 14px',
                  background: '#fef2f2',
                  color: '#991b1b',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}
              >
                DESFECHO CRÍTICO
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    background: '#fee2e2',
                    color: '#b91c1c',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <LogOut size={26} />
                </div>
                <h4 style={{ fontSize: 22, fontWeight: 800, color: '#7f1d1d', margin: 0 }}>
                  Evasão do Curso
                </h4>
              </div>
              <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                A falta de flexibilidade gera frustração acumulada, resultando no abandono definitivo da capacitação.
              </p>
            </div>
          </div>
        )}

        {phase === 3 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              opacity: interpolate(spring3, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                fontSize: 24,
                fontWeight: 800,
                color: '#0f172a',
                textAlign: 'center',
              }}
            >
              Quatro Dimensões Individuais Negligenciadas
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <Layers size={28} color="#2563eb" style={{ margin: '0 auto 10px' }} />
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Nível Prévio</div>
                <div style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Bagagem de conceitos já adquirida</div>
              </div>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <Clock size={28} color="#059669" style={{ margin: '0 auto 10px' }} />
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Ritmo de Tempo</div>
                <div style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Velocidade de absorção e rotina</div>
              </div>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <Target size={28} color="#ea580c" style={{ margin: '0 auto 10px' }} />
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Objetivo Específico</div>
                <div style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Foco profissional ou acadêmico</div>
              </div>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <Wifi size={28} color="#7c3aed" style={{ margin: '0 auto 10px' }} />
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Acesso & Conexão</div>
                <div style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>Disponibilidade de rede e dispositivo</div>
              </div>
            </div>

            {/* Banner de Conclusão */}
            <div
              style={{
                background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
                borderRadius: 20,
                padding: '22px 36px',
                border: '1px solid #bfdbfe',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: 19, fontWeight: 700, color: '#1e3a8a' }}>
                O desafio central: Personalizar para incluir e apoiar, sem criar barreiras ou limitar o futuro!
              </span>
              <div
                style={{
                  background: '#2563eb',
                  color: '#ffffff',
                  padding: '8px 20px',
                  borderRadius: 12,
                  fontWeight: 800,
                  fontSize: 14,
                }}
              >
                Missão do Mentor IA
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Análise de Necessidades
        </span>
      </div>
    </div>
  );
};


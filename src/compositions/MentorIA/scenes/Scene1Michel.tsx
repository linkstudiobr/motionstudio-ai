import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Compass, Users, CheckCircle2, Split, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';

export const Scene1Michel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases da cena (em frames):
  // 0 - 700: Abertura do Projeto Mentor IA e Contexto da Disciplina
  // 700 - 1800: Animação das trilhas iguais se dividindo em caminhos personalizados
  // 1800 - 3710: Os 3 Princípios Centrais (Apoio, Sem Rótulos, Autonomia)

  const phase = frame < 800 ? 1 : frame < 2000 ? 2 : 3;

  // Molas de animação
  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 800, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2000, fps, config: { damping: 14, stiffness: 100 } });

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
      {/* Cabeçalho da Cena */}
      <div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            background: '#dbeafe',
            color: '#1e40af',
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <Compass size={16} />
          ABERTURA E OBJETIVO DO PROJETO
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
          Mentor IA — Educação personalizada, inclusiva e responsável
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Inteligência Artificial aplicada como instrumento de apoio pedagógico e autonomia estudantil.
        </p>
      </div>

      {/* Conteúdo Central Dinâmico */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {phase === 1 && (
          <div
            style={{
              display: 'flex',
              gap: 40,
              width: '100%',
              opacity: interpolate(spring1, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(spring1, [0, 1], [30, 0])}px)`,
            }}
          >
            {/* Card 1: O Desafio */}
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
                <Users size={30} />
              </div>
              <h3 style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', margin: '0 0 12px 0' }}>
                Estudantes Diferentes
              </h3>
              <p style={{ fontSize: 18, color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Cada estudante possui trajetórias, ritmos de assimilação, objetivos profissionais e condições de acesso particulares.
              </p>
            </div>

            {/* Card 2: A Proposta */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '40px',
                border: '1px solid #bfdbfe',
                boxShadow: '0 12px 36px rgba(37, 99, 235, 0.08)',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: '#dbeafe',
                  color: '#1d4ed8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <Split size={30} />
              </div>
              <h3 style={{ fontSize: 26, fontWeight: 800, color: '#1e3a8a', margin: '0 0 12px 0' }}>
                Trilhas Personalizadas
              </h3>
              <p style={{ fontSize: 18, color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Em vez de impor uma sequência rígida e padronizada, o Mentor IA gera alternativas flexíveis respeitando o perfil individual.
              </p>
            </div>

            {/* Card 3: O Compromisso */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '40px',
                border: '1px solid #d1fae5',
                boxShadow: '0 12px 36px rgba(16, 185, 129, 0.08)',
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: '#ecfdf5',
                  color: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                <ShieldCheck size={30} />
              </div>
              <h3 style={{ fontSize: 26, fontWeight: 800, color: '#065f46', margin: '0 0 12px 0' }}>
                Uso Responsável
              </h3>
              <p style={{ fontSize: 18, color: '#475569', lineHeight: 1.6, margin: 0 }}>
                IA transparente, explicável e com supervisão pedagógica ativa, sem jamais substituir professores ou criar rótulos permanentes.
              </p>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                background: '#ffffff',
                borderRadius: 28,
                padding: '45px 60px',
                width: '100%',
                border: '1px solid #e2e8f0',
                boxShadow: '0 15px 40px rgba(15, 23, 42, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                gap: 30,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    A Ruptura do Modelo Tradicional
                  </h3>
                  <p style={{ fontSize: 18, color: '#64748b', margin: '6px 0 0 0' }}>
                    De trilhas lineares padronizadas para trajetórias modulares e ramificadas.
                  </p>
                </div>
                <div
                  style={{
                    background: '#eff6ff',
                    color: '#2563eb',
                    padding: '8px 20px',
                    borderRadius: 20,
                    fontWeight: 700,
                    fontSize: 15,
                  }}
                >
                  Evolução do Design Instrucional
                </div>
              </div>

              {/* Diagrama de Linhas que se Dividem */}
              <div
                style={{
                  height: 220,
                  width: '100%',
                  background: '#f8fafc',
                  borderRadius: 20,
                  border: '1px dashed #cbd5e1',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 40px',
                  overflow: 'hidden',
                }}
              >
                {/* Ponto de Início Comum */}
                <div
                  style={{
                    width: 140,
                    height: 90,
                    borderRadius: 16,
                    background: '#1e293b',
                    color: '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: 16,
                    zIndex: 2,
                  }}
                >
                  <span>Ponto de</span>
                  <span style={{ color: '#93c5fd' }}>Partida</span>
                </div>

                {/* Linhas SVG conectando e ramificando */}
                <svg
                  style={{
                    position: 'absolute',
                    left: 170,
                    top: 0,
                    width: 'calc(100% - 360px)',
                    height: '100%',
                  }}
                >
                  {/* Linha 1: Trilha Acelerada (Azul) */}
                  <path
                    d="M 0 110 C 120 110, 180 45, 340 45 L 800 45"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                  />
                  {/* Linha 2: Trilha Prática com Projetos (Esmeralda) */}
                  <path
                    d="M 0 110 C 140 110, 200 110, 340 110 L 800 110"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="5"
                  />
                  {/* Linha 3: Trilha com Reforço & Acessibilidade (Roxo) */}
                  <path
                    d="M 0 110 C 120 110, 180 175, 340 175 L 800 175"
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                  />
                </svg>

                {/* 3 Destinos Personalizados */}
                <div
                  style={{
                    position: 'absolute',
                    right: 40,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16,
                  }}
                >
                  <div
                    style={{
                      padding: '10px 24px',
                      background: '#eff6ff',
                      border: '1px solid #bfdbfe',
                      color: '#1d4ed8',
                      borderRadius: 12,
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    Trilha Aprofundada & Desafios
                  </div>
                  <div
                    style={{
                      padding: '10px 24px',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      color: '#065f46',
                      borderRadius: 12,
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    Trilha Prática Modular (Ritmo Médio)
                  </div>
                  <div
                    style={{
                      padding: '10px 24px',
                      background: '#f5f3ff',
                      border: '1px solid #ddd6fe',
                      color: '#6d28d9',
                      borderRadius: 12,
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    Trilha Passo a Passo com Recursos Inclusivos
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 3 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              width: '100%',
              opacity: interpolate(spring3, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: '#0f172a',
                textAlign: 'center',
                marginBottom: 8,
              }}
            >
              Os Três Pilares Centrais do Mentor IA
            </div>

            <div style={{ display: 'flex', gap: 32 }}>
              {/* Pilar 1 */}
              <div
                style={{
                  flex: 1,
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '36px',
                  border: '2px solid #2563eb',
                  boxShadow: '0 10px 25px rgba(37, 99, 235, 0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#eff6ff',
                      color: '#2563eb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <HeartHandshake size={24} />
                  </div>
                  <h4 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    Apoio Pedagógico
                  </h4>
                </div>
                <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  A IA atua como ferramenta de assistência contínua, sem jamais substituir professores ou tutores humanos.
                </p>
              </div>

              {/* Pilar 2 */}
              <div
                style={{
                  flex: 1,
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '36px',
                  border: '2px solid #059669',
                  boxShadow: '0 10px 25px rgba(5, 150, 105, 0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#ecfdf5',
                      color: '#059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ShieldCheck size={24} />
                  </div>
                  <h4 style={{ fontSize: 20, fontWeight: 800, color: '#065f46', margin: 0 }}>
                    Sem Rótulos Permanentes
                  </h4>
                </div>
                <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Dificuldades pontuais em atividades não se transformam em julgamentos fixos ou limitações de capacidade.
                </p>
              </div>

              {/* Pilar 3 */}
              <div
                style={{
                  flex: 1,
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '36px',
                  border: '2px solid #7c3aed',
                  boxShadow: '0 10px 25px rgba(124, 58, 237, 0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#f5f3ff',
                      color: '#7c3aed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 style={{ fontSize: 20, fontWeight: 800, color: '#5b21b6', margin: 0 }}>
                    Direito de Escolha
                  </h4>
                </div>
                <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  O estudante preserva total autonomia para aceitar, recusar ou customizar sua jornada de aprendizagem.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé interno com indicador de navegação conceitual */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Proposta de Inovação Pedagógica
        </span>
      </div>
    </div>
  );
};


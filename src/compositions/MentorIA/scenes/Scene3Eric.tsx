import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Users, GraduationCap, Briefcase, RefreshCw, Eye, WifiOff, HeartHandshake, ShieldCheck, Target } from 'lucide-react';

export const Scene3Eric: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 1950: Os 5 Públicos Atendidos
  // 1950 - 3130: Frase de Destaque: "Pouco acesso não significa falta de interesse"
  // 3130 - 4591: O Princípio de Equidade: Apoio sem reduzir expectativas

  const phase = frame < 1950 ? 1 : frame < 3130 ? 2 : 3;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 1950, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 3130, fps, config: { damping: 14, stiffness: 100 } });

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
            background: '#ede9fe',
            color: '#6d28d9',
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <Users size={16} />
          PÚBLICO AFETADO E DIVERSIDADE DE REALIDADES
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
          Educação inclusiva: acolher múltiplas trajetórias de vida
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          O sistema adapta-se às condições do estudante, nunca o contrário.
        </p>
      </div>

      {/* Conteúdo Central */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {phase === 1 && (
          <div
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: 20,
              opacity: interpolate(spring1, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(spring1, [0, 1], [30, 0])}px)`,
            }}
          >
            {/* 1. Universitários */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 20,
                padding: '30px 22px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: '#eff6ff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <GraduationCap size={28} />
              </div>
              <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                Estudantes Universitários
              </h4>
              <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                Equilíbrio entre disciplinas, projetos práticos e estágio acadêmico.
              </p>
            </div>

            {/* 2. Transição de Carreira */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 20,
                padding: '30px 22px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: '#ecfdf5',
                  color: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <Briefcase size={28} />
              </div>
              <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                Transição de Carreira
              </h4>
              <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                Profissionais migrando de área que precisam de foco nas competências-chave.
              </p>
            </div>

            {/* 3. Requalificação */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 20,
                padding: '30px 22px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: '#fff7ed',
                  color: '#ea580c',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <RefreshCw size={28} />
              </div>
              <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                Requalificação
              </h4>
              <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                Atualização profissional contínua para acompanhar novas tecnologias.
              </p>
            </div>

            {/* 4. Usuários com Deficiência (Roxo) */}
            <div
              style={{
                background: '#faf5ff',
                borderRadius: 20,
                padding: '30px 22px',
                border: '2px solid #c084fc',
                boxShadow: '0 8px 24px rgba(124, 58, 237, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: '#f3e8ff',
                  color: '#7c3aed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <Eye size={28} />
              </div>
              <h4 style={{ fontSize: 18, fontWeight: 800, color: '#581c87', margin: '0 0 8px 0' }}>
                Usuários com Deficiência
              </h4>
              <p style={{ fontSize: 14, color: '#6b21a8', lineHeight: 1.5, margin: 0 }}>
                Acessibilidade nativa: leitores de tela, legendas, alto contraste e formatos alternativos.
              </p>
            </div>

            {/* 5. Acesso Limitado */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 20,
                padding: '30px 22px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: '#f1f5f9',
                  color: '#475569',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <WifiOff size={28} />
              </div>
              <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                Conexão Limitada
              </h4>
              <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                Estudo em intervalos de trabalho, dados móveis restritos e tempos fragmentados.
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
            {/* Card com a Frase de Impacto Mandatória */}
            <div
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                color: '#ffffff',
                borderRadius: 28,
                padding: '50px 70px',
                maxWidth: 1300,
                textAlign: 'center',
                boxShadow: '0 20px 50px rgba(30, 58, 138, 0.25)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'rgba(255, 255, 255, 0.15)',
                  padding: '6px 20px',
                  borderRadius: 20,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  marginBottom: 20,
                }}
              >
                DIRETRIZ ÉTICA FUNDAMENTAL
              </div>

              <h2
                style={{
                  fontSize: 46,
                  fontWeight: 800,
                  lineHeight: 1.25,
                  margin: '0 0 24px 0',
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                }}
              >
                “Pouco acesso à plataforma não significa falta de interesse.”
              </h2>

              <p
                style={{
                  fontSize: 22,
                  color: '#bfdbfe',
                  lineHeight: 1.6,
                  maxWidth: 980,
                  margin: '0 auto',
                  fontWeight: 500,
                }}
              >
                A pessoa pode estar trabalhando em turnos duplos, cuidando de familiares ou enfrentando instabilidades de infraestrutura. O sistema não deve punir, rotular ou desmerecer ninguém.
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
              gap: 32,
              opacity: interpolate(spring3, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: '#0f172a',
                textAlign: 'center',
              }}
            >
              Caminhos Diferentes, o Mesmo Objetivo de Aprendizagem
            </div>

            <div style={{ display: 'flex', gap: 32 }}>
              <div
                style={{
                  flex: 1,
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '34px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 25px rgba(15, 23, 42, 0.05)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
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
                    Oferecer Apoio Ativo
                  </h4>
                </div>
                <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                  Adaptar a distribuição temporal e os formatos de aula para se encaixar na realidade do estudante.
                </p>
              </div>

              <div
                style={{
                  flex: 1,
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '34px',
                  border: '1px solid #d1fae5',
                  boxShadow: '0 10px 25px rgba(16, 185, 129, 0.05)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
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
                    Sem Reduzir Expectativas
                  </h4>
                </div>
                <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Personalizar o caminho não significa diminuir o rigor nem criar uma educação de segunda classe.
                </p>
              </div>

              <div
                style={{
                  flex: 1,
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '34px',
                  border: '1px solid #bfdbfe',
                  boxShadow: '0 10px 25px rgba(37, 99, 235, 0.05)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#dbeafe',
                      color: '#1d4ed8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Target size={24} />
                  </div>
                  <h4 style={{ fontSize: 20, fontWeight: 800, color: '#1e3a8a', margin: 0 }}>
                    Mesmo Destino de Excelência
                  </h4>
                </div>
                <p style={{ fontSize: 16, color: '#475569', lineHeight: 1.55, margin: 0 }}>
                  Garantir que todos tenham as condições necessárias para atingir o domínio pleno das competências.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Princípios de Equidade
        </span>
      </div>
    </div>
  );
};


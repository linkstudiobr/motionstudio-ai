import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Layout, CheckCircle, ShieldCheck, Eye, Type, FileText, UserCheck, MessageSquare } from 'lucide-react';

export const Scene6Victor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 1530: Apresentação das 3 Telas
  // 1530 - 2550: Foco detalhado nas Telas de Acessibilidade & Privacidade
  // 2550 - 3199: Síntese: "O estudante mantém o controle da experiência" (Zero Vigilância)

  const phase = frame < 1530 ? 1 : frame < 2550 ? 2 : 3;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 1530, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2550, fps, config: { damping: 14, stiffness: 100 } });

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
            background: '#dbeafe',
            color: '#1d4ed8',
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <Layout size={16} />
          DEMONSTRAÇÃO VISUAL E EXPERIÊNCIA DO USUÁRIO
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
          A jornada do estudante em três telas conceituais
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Interface limpa, acessível e focada em transparência integral.
        </p>
      </div>

      {/* Conteúdo Central */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {phase === 1 && (
          <div
            style={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 28,
              opacity: interpolate(spring1, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(spring1, [0, 1], [30, 0])}px)`,
            }}
          >
            {/* Tela 1: Diagnóstico Inicial */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 24,
                padding: '34px 28px',
                border: '1px solid #bfdbfe',
                boxShadow: '0 12px 30px rgba(37, 99, 235, 0.08)',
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
                  background: '#eff6ff',
                  color: '#1d4ed8',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}
              >
                TELA 1
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '0 0 16px 0' }}>
                Diagnóstico Inicial
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>OBJETIVO DE CARREIRA</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Desenvolvedor Full Stack</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>NÍVEL AUTODECLARADO</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#2563eb' }}>Conhecimentos Básicos</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>FORMATO PREFERIDO</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#059669' }}>Projetos Guiados & Exercícios</div>
                </div>
              </div>
            </div>

            {/* Tela 2: Recomendação Explicável */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 24,
                padding: '34px 28px',
                border: '1px solid #a7f3d0',
                boxShadow: '0 12px 30px rgba(16, 185, 129, 0.08)',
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
                  background: '#ecfdf5',
                  color: '#047857',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}
              >
                TELA 2
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '0 0 16px 0' }}>
                Recomendação Explicável
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ background: '#ecfdf5', padding: '12px 16px', borderRadius: 12, border: '1px solid #a7f3d0' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#047857' }}>CONTEÚDO SUGERIDO</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#065f46' }}>Reforço em Manipulação do DOM</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: 12, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b' }}>MOTIVO TRANSPARENTE</div>
                  <div style={{ fontSize: 13, color: '#334155', lineHeight: 1.4 }}>Dificuldade identificada em 2 testes recentes</div>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: '6px 12px', background: '#2563eb', color: '#fff', borderRadius: 8 }}>Aceitar</span>
                  <span style={{ fontSize: 12, fontWeight: 700, padding: '6px 12px', background: '#f1f5f9', color: '#475569', borderRadius: 8 }}>Outra Opção</span>
                </div>
              </div>
            </div>

            {/* Tela 3: Acessibilidade & Privacidade */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: 24,
                padding: '34px 28px',
                border: '1px solid #ddd6fe',
                boxShadow: '0 12px 30px rgba(124, 58, 237, 0.08)',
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
                  background: '#f5f3ff',
                  color: '#6d28d9',
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 800,
                  marginBottom: 16,
                  alignSelf: 'flex-start',
                }}
              >
                TELA 3
              </div>
              <h3 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '0 0 16px 0' }}>
                Acessibilidade & Privacidade
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: '#f8fafc', borderRadius: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Legendas & Transcrição</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#059669', background: '#dcfce7', padding: '2px 8px', borderRadius: 6 }}>ATIVO</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: '#f8fafc', borderRadius: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Fonte Ampliada & Alto Contraste</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#059669', background: '#dcfce7', padding: '2px 8px', borderRadius: 6 }}>ATIVO</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: '#f8fafc', borderRadius: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Visualização de Dados Usados</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#2563eb', background: '#dbeafe', padding: '2px 8px', borderRadius: 6 }}>VER</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: '#f8fafc', borderRadius: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>Apoio de Tutor Humano</span>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#7c3aed', background: '#f3e8ff', padding: '2px 8px', borderRadius: 6 }}>DISPONÍVEL</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 2 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              gap: 36,
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            {/* Bloco 1: Recursos de Acessibilidade */}
            <div
              style={{
                flex: 1,
                background: '#faf5ff',
                borderRadius: 24,
                padding: '38px',
                border: '2px solid #c084fc',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <Eye size={28} color="#7c3aed" />
                <h3 style={{ fontSize: 24, fontWeight: 800, color: '#581c87', margin: 0 }}>
                  Acessibilidade Inclusiva (WCAG)
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ background: '#ffffff', padding: '16px', borderRadius: 14, border: '1px solid #e9d5ff' }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#581c87' }}>Legendas em Tempo Real & Transcrição</div>
                  <div style={{ fontSize: 14, color: '#6b21a8', marginTop: 4 }}>Para pessoas com deficiência auditiva ou ambientes ruidosos.</div>
                </div>
                <div style={{ background: '#ffffff', padding: '16px', borderRadius: 14, border: '1px solid #e9d5ff' }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#581c87' }}>Tipografia Dinâmica & Alto Contraste</div>
                  <div style={{ fontSize: 14, color: '#6b21a8', marginTop: 4 }}>Leitura confortável para baixa visão e neurodivergentes.</div>
                </div>
              </div>
            </div>

            {/* Bloco 2: Painel de Privacidade */}
            <div
              style={{
                flex: 1,
                background: '#eff6ff',
                borderRadius: 24,
                padding: '38px',
                border: '2px solid #93c5fd',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <ShieldCheck size={28} color="#2563eb" />
                <h3 style={{ fontSize: 24, fontWeight: 800, color: '#1e3a8a', margin: 0 }}>
                  Transparência de Dados
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ background: '#ffffff', padding: '16px', borderRadius: 14, border: '1px solid #bfdbfe' }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#1e3a8a' }}>Auditoria dos Dados Utilizados</div>
                  <div style={{ fontSize: 14, color: '#334155', marginTop: 4 }}>O estudante sabe exatamente o que a IA usou para cada recomendação.</div>
                </div>
                <div style={{ background: '#ffffff', padding: '16px', borderRadius: 14, border: '1px solid #bfdbfe' }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#1e3a8a' }}>Apoio de Tutor Pedagógico</div>
                  <div style={{ fontSize: 14, color: '#334155', marginTop: 4 }}>Mediação humana disponível quando a tecnologia não for suficiente.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === 3 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 30,
              opacity: interpolate(spring3, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                color: '#ffffff',
                borderRadius: 28,
                padding: '50px 70px',
                maxWidth: 1250,
                textAlign: 'center',
                boxShadow: '0 25px 60px rgba(15, 23, 42, 0.25)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'rgba(255, 255, 255, 0.1)',
                  padding: '6px 20px',
                  borderRadius: 20,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  marginBottom: 20,
                  color: '#93c5fd',
                }}
              >
                PRINCÍPIO DE DESIGN
              </div>

              <h2
                style={{
                  fontSize: 46,
                  fontWeight: 800,
                  lineHeight: 1.25,
                  margin: '0 0 20px 0',
                  color: '#ffffff',
                }}
              >
                “O estudante mantém o controle da experiência.”
              </h2>

              <p
                style={{
                  fontSize: 22,
                  color: '#cbd5e1',
                  lineHeight: 1.6,
                  maxWidth: 900,
                  margin: '0 auto',
                  fontWeight: 500,
                }}
              >
                O Mentor IA não é uma ferramenta de vigilância ou ranqueamento. Ele é concebido para ser simples, acessível e transparente, capacitando o aluno a decidir o seu próprio caminho.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Design de Experiência
        </span>
      </div>
    </div>
  );
};


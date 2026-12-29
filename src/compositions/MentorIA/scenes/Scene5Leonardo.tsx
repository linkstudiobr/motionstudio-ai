import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Workflow, User, Database, Search, Sparkles, CheckCircle2, XCircle, RotateCw, HelpCircle, ArrowRight } from 'lucide-react';

export const Scene5Leonardo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases do protótipo (4086 frames total = 68.1s):
  // 0 - 3000: O Fluxograma de 5 Etapas Sincronizado Passo a Passo com a fala do Leonardo
  // 3000 - 4086: Simulação da Recomendação Explicável em Tempo Real e Botões de Decisão

  const phase = frame < 3000 ? 1 : 2;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 3000, fps, config: { damping: 14, stiffness: 100 } });

  // Etapa ativa no fluxograma da fase 1 sincronizada com o discurso:
  // Etapa 1: 0 - 780 frames (Objetivos e nível)
  // Etapa 2: 780 - 1260 frames (Dados mínimos e progresso)
  // Etapa 3: 1260 - 1740 frames (Identificação de dificuldades)
  // Etapa 4: 1740 - 2550 frames (Recomendação personalizada)
  // Etapa 5: 2550 - 3000 frames (Escolha do estudante)
  const activeStep =
    frame < 780
      ? 1
      : frame < 1260
      ? 2
      : frame < 1740
      ? 3
      : frame < 2550
      ? 4
      : 5;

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
            background: '#e0e7ff',
            color: '#3730a3',
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <Workflow size={16} />
          ENGENHARIA E FUNCIONAMENTO DO PROTÓTIPO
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
          O fluxo operacional em cinco etapas sequenciais
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Da coleta estrita de dados mínimos até a recomendação transparente e escolha discente.
        </p>
      </div>

      {/* Conteúdo Central */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {phase === 1 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 36,
              opacity: interpolate(spring1, [0, 1], [0, 1]),
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Ciclo de Vida do Aprendizado Adaptativo
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                Fluxograma do Protótipo Funcional
              </h3>
            </div>

            {/* As 5 Etapas em Linha com Conexão Visual */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18, position: 'relative' }}>
              {/* Etapa 1 */}
              <div
                style={{
                  background: activeStep >= 1 ? '#ffffff' : '#f8fafc',
                  borderRadius: 20,
                  padding: '28px 18px',
                  border: activeStep === 1 ? '2px solid #2563eb' : '1px solid #e2e8f0',
                  boxShadow: activeStep === 1 ? '0 12px 30px rgba(37, 99, 235, 0.15)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transform: activeStep === 1 ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: activeStep >= 1 ? '#eff6ff' : '#f1f5f9',
                    color: activeStep >= 1 ? '#2563eb' : '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                    fontWeight: 800,
                  }}
                >
                  <User size={24} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#2563eb', marginBottom: 4 }}>ETAPA 1</div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                  Objetivo & Nível
                </h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Estudante informa o que quer aprender e seu nível inicial.
                </p>
              </div>

              {/* Etapa 2 */}
              <div
                style={{
                  background: activeStep >= 2 ? '#ffffff' : '#f8fafc',
                  borderRadius: 20,
                  padding: '28px 18px',
                  border: activeStep === 2 ? '2px solid #059669' : '1px solid #e2e8f0',
                  boxShadow: activeStep === 2 ? '0 12px 30px rgba(5, 150, 105, 0.15)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transform: activeStep === 2 ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: activeStep >= 2 ? '#ecfdf5' : '#f1f5f9',
                    color: activeStep >= 2 ? '#059669' : '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                    fontWeight: 800,
                  }}
                >
                  <Database size={24} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#059669', marginBottom: 4 }}>ETAPA 2</div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                  Dados Mínimos
                </h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Observa exercícios feitos e módulos concluídos (sem invasão).
                </p>
              </div>

              {/* Etapa 3 */}
              <div
                style={{
                  background: activeStep >= 3 ? '#ffffff' : '#f8fafc',
                  borderRadius: 20,
                  padding: '28px 18px',
                  border: activeStep === 3 ? '2px solid #ea580c' : '1px solid #e2e8f0',
                  boxShadow: activeStep === 3 ? '0 12px 30px rgba(234, 88, 12, 0.15)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transform: activeStep === 3 ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: activeStep >= 3 ? '#fff7ed' : '#f1f5f9',
                    color: activeStep >= 3 ? '#ea580c' : '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                    fontWeight: 800,
                  }}
                >
                  <Search size={24} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#ea580c', marginBottom: 4 }}>ETAPA 3</div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                  Identifica Dificuldades
                </h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Sem criar diagnósticos ou rótulos fixos de capacidade.
                </p>
              </div>

              {/* Etapa 4 */}
              <div
                style={{
                  background: activeStep >= 4 ? '#ffffff' : '#f8fafc',
                  borderRadius: 20,
                  padding: '28px 18px',
                  border: activeStep === 4 ? '2px solid #7c3aed' : '1px solid #e2e8f0',
                  boxShadow: activeStep === 4 ? '0 12px 30px rgba(124, 58, 237, 0.15)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transform: activeStep === 4 ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: activeStep >= 4 ? '#f5f3ff' : '#f1f5f9',
                    color: activeStep >= 4 ? '#7c3aed' : '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                    fontWeight: 800,
                  }}
                >
                  <Sparkles size={24} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#7c3aed', marginBottom: 4 }}>ETAPA 4</div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                  Recomendação
                </h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Revisão explicada, reforço ou desafio gradual complementar.
                </p>
              </div>

              {/* Etapa 5 */}
              <div
                style={{
                  background: activeStep >= 5 ? '#ffffff' : '#f8fafc',
                  borderRadius: 20,
                  padding: '28px 18px',
                  border: activeStep === 5 ? '2px solid #0891b2' : '1px solid #e2e8f0',
                  boxShadow: activeStep === 5 ? '0 12px 30px rgba(8, 145, 178, 0.15)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transform: activeStep === 5 ? 'scale(1.03)' : 'scale(1)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: activeStep >= 5 ? '#ecfeff' : '#f1f5f9',
                    color: activeStep >= 5 ? '#0891b2' : '#94a3b8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 14,
                    fontWeight: 800,
                  }}
                >
                  <CheckCircle2 size={24} />
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#0891b2', marginBottom: 4 }}>ETAPA 5</div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                  Escolha Discente
                </h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  O estudante analisa e decide livremente o que deseja fazer.
                </p>
              </div>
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
              gap: 32,
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            {/* Card de Simulação da Recomendação Explicável */}
            <div
              style={{
                width: 1100,
                background: '#ffffff',
                borderRadius: 28,
                padding: '40px 50px',
                border: '2px solid #bfdbfe',
                boxShadow: '0 20px 45px rgba(37, 99, 235, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#2563eb' }}>RECOMENDAÇÃO EXPLICÁVEL DO MENTOR IA</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Revisão de Fundamentos: Escopo e Variáveis</div>
                  </div>
                </div>
                <div style={{ background: '#ecfdf5', color: '#059669', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
                  Transparência Algorítmica
                </div>
              </div>

              {/* Justificativa Transparente */}
              <div
                style={{
                  background: '#f8fafc',
                  borderRadius: 16,
                  padding: '22px 28px',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: '#64748b', marginBottom: 6 }}>
                  POR QUE ESTA RECOMENDAÇÃO FOI INDICADA?
                </div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', lineHeight: 1.5 }}>
                  “Esta revisão foi indicada porque você teve dificuldade em dois exercícios sobre variáveis no módulo anterior.”
                </div>
              </div>

              {/* 4 Botões Interativos de Ação */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                <button
                  style={{
                    background: '#2563eb',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: 14,
                    padding: '14px 18px',
                    fontSize: 16,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)',
                  }}
                >
                  <CheckCircle2 size={18} />
                  Aceitar
                </button>
                <button
                  style={{
                    background: '#ffffff',
                    color: '#dc2626',
                    border: '1px solid #fecaca',
                    borderRadius: 14,
                    padding: '14px 18px',
                    fontSize: 16,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <XCircle size={18} />
                  Recusar
                </button>
                <button
                  style={{
                    background: '#ffffff',
                    color: '#475569',
                    border: '1px solid #cbd5e1',
                    borderRadius: 14,
                    padding: '14px 18px',
                    fontSize: 16,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <RotateCw size={18} />
                  Ver outra opção
                </button>
                <button
                  style={{
                    background: '#ffffff',
                    color: '#0891b2',
                    border: '1px solid #a5f3fc',
                    borderRadius: 14,
                    padding: '14px 18px',
                    fontSize: 16,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  <HelpCircle size={18} />
                  Solicitar ajuda
                </button>
              </div>
            </div>

            <p style={{ fontSize: 18, color: '#475569', fontWeight: 600, margin: 0, textAlign: 'center' }}>
              Essa explicação permite que o estudante compreenda a razão didática e exerça pensamento crítico.
            </p>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Mecânica do Protótipo
        </span>
      </div>
    </div>
  );
};


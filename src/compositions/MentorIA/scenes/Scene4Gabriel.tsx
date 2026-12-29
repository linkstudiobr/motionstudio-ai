import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Cpu, CheckCircle2, RotateCw, Edit3, HelpCircle, UserCheck, Shield, Sparkles } from 'lucide-react';

export const Scene4Gabriel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 1420: Interface Conceitual do Mentor IA & Coleta de Preferências
  // 1420 - 2580: Os 4 Botões de Autonomia Discente
  // 2580 - 3181: Os 4 Pilares da Inovação Responsável

  const phase = frame < 1420 ? 1 : frame < 2580 ? 2 : 3;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 1420, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2580, fps, config: { damping: 14, stiffness: 100 } });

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
          <Cpu size={16} />
          PROPOSTA E ARQUITETURA DE VALOR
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
          Mentor IA: O assistente de aprendizagem personalizado
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Combinação pioneira entre personalização algorítmica e autonomia com responsabilidade.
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
            {/* Mockup da Interface Conceitual */}
            <div
              style={{
                flex: 1.3,
                background: '#ffffff',
                borderRadius: 24,
                padding: '36px',
                border: '1px solid #cbd5e1',
                boxShadow: '0 15px 35px rgba(15, 23, 42, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }} />
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#64748b', marginLeft: 8 }}>
                    Mentor IA Studio • Painel do Estudante
                  </span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, background: '#eff6ff', color: '#2563eb', padding: '4px 12px', borderRadius: 8 }}>
                  Modo Adaptativo Ativo
                </div>
              </div>

              {/* Parâmetros informados */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: 14, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>Objetivo Declarado</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', marginTop: 4 }}>Desenvolvimento Web</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: 14, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>Nível Inicial</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#2563eb', marginTop: 4 }}>Intermediário Prático</div>
                </div>
                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: 14, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>Preferência de Formato</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#059669', marginTop: 4 }}>Projetos + Texto Curto</div>
                </div>
              </div>

              <div style={{ background: '#eff6ff', padding: '20px 24px', borderRadius: 16, border: '1px solid #bfdbfe' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#1e3a8a', marginBottom: 6 }}>
                  Sugestão Adaptativa em Tempo Real:
                </div>
                <p style={{ fontSize: 15, color: '#334155', margin: 0, lineHeight: 1.5 }}>
                  Com base no desempenho no módulo de Funções Assíncronas, recomendamos um exercício prático de API antes de avançar para React.
                </p>
              </div>
            </div>

            {/* Explicação Lateral */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
              <div style={{ background: '#ffffff', padding: '28px', borderRadius: 20, border: '1px solid #e2e8f0' }}>
                <h4 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>
                  Decisão Informada
                </h4>
                <p style={{ fontSize: 16, color: '#64748b', lineHeight: 1.55, margin: 0 }}>
                  A solução sugere conteúdos, revisões e desafios adequados exatamente ao momento atual de aprendizagem.
                </p>
              </div>

              <div style={{ background: '#ecfdf5', padding: '28px', borderRadius: 20, border: '1px solid #a7f3d0' }}>
                <h4 style={{ fontSize: 20, fontWeight: 800, color: '#065f46', margin: '0 0 8px 0' }}>
                  Zero Imposição Algorítmica
                </h4>
                <p style={{ fontSize: 16, color: '#047857', lineHeight: 1.55, margin: 0 }}>
                  O estudante não é refém do algoritmo: toda recomendação é explicada e aberta para modificação.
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
              gap: 30,
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Autonomia Total: Os 4 Controles do Estudante
              </h3>
              <p style={{ fontSize: 18, color: '#64748b', margin: '6px 0 0 0' }}>
                O estudante decide o destino de cada indicação feita pela inteligência artificial.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, width: '100%' }}>
              {/* Botão 1 */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '30px 24px',
                  border: '2px solid #2563eb',
                  boxShadow: '0 10px 25px rgba(37, 99, 235, 0.1)',
                  textAlign: 'center',
                }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 16, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <CheckCircle2 size={30} />
                </div>
                <h4 style={{ fontSize: 19, fontWeight: 800, color: '#1e3a8a', margin: '0 0 8px 0' }}>
                  Aceitar recomendação
                </h4>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Incorpora o conteúdo ou revisão indicada à trilha atual.
                </p>
              </div>

              {/* Botão 2 */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '30px 24px',
                  border: '2px solid #059669',
                  boxShadow: '0 10px 25px rgba(5, 150, 105, 0.1)',
                  textAlign: 'center',
                }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 16, background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <RotateCw size={30} />
                </div>
                <h4 style={{ fontSize: 19, fontWeight: 800, color: '#065f46', margin: '0 0 8px 0' }}>
                  Ver outra opção
                </h4>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Solicita abordagens didáticas alternativas (vídeo, texto, projeto).
                </p>
              </div>

              {/* Botão 3 */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '30px 24px',
                  border: '2px solid #7c3aed',
                  boxShadow: '0 10px 25px rgba(124, 58, 237, 0.1)',
                  textAlign: 'center',
                }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 16, background: '#f5f3ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <Edit3 size={30} />
                </div>
                <h4 style={{ fontSize: 19, fontWeight: 800, color: '#5b21b6', margin: '0 0 8px 0' }}>
                  Editar minha trilha
                </h4>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Reordena tópicos ou pula assuntos já consolidados livremente.
                </p>
              </div>

              {/* Botão 4 */}
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 20,
                  padding: '30px 24px',
                  border: '2px solid #0891b2',
                  boxShadow: '0 10px 25px rgba(8, 145, 178, 0.1)',
                  textAlign: 'center',
                }}
              >
                <div style={{ width: 56, height: 56, borderRadius: 16, background: '#ecfeff', color: '#0891b2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <HelpCircle size={30} />
                </div>
                <h4 style={{ fontSize: 19, fontWeight: 800, color: '#155e75', margin: '0 0 8px 0' }}>
                  Pedir ajuda a tutor
                </h4>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Aciona supervisão pedagógica humana para mediação direta.
                </p>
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
              gap: 28,
              opacity: interpolate(spring3, [0, 1], [0, 1]),
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: 30, fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Os Quatro Pilares Estruturantes
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '30px 22px', border: '2px solid #2563eb', textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#1e3a8a', marginBottom: 8 }}>Personalização</div>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Ajuste fino de ritmo, tópicos e nível às necessidades reais.
                </p>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 20, padding: '30px 22px', border: '2px solid #059669', textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#065f46', marginBottom: 8 }}>Autonomia</div>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  O usuário é o sujeito e protagonista das próprias escolhas.
                </p>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 20, padding: '30px 22px', border: '2px solid #4f46e5', textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#3730a3', marginBottom: 8 }}>Explicabilidade</div>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Toda recomendação apresenta justificativa clara e compreensível.
                </p>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 20, padding: '30px 22px', border: '2px solid #0d9488', textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#115e59', marginBottom: 8 }}>Responsabilidade</div>
                <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Uso ético, seguro e em conformidade estrita com a privacidade.
                </p>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
                color: '#ffffff',
                borderRadius: 20,
                padding: '24px 40px',
                textAlign: 'center',
                boxShadow: '0 10px 25px rgba(37, 99, 235, 0.2)',
              }}
            >
              <span style={{ fontSize: 20, fontWeight: 700 }}>
                “A tecnologia não decide o futuro do usuário; ela oferece possibilidades para que ele aprenda melhor e tenha mais autonomia.”
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Arquitetura Centrada no Estudante
        </span>
      </div>
    </div>
  );
};


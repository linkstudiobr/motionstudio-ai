import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Wrench, Sparkles, FileCode, Terminal, Film, Volume2, ArrowRight, ShieldCheck, CheckCheck } from 'lucide-react';

export const Scene8Paulo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 1000: Ferramentas Tecnológicas Utilizadas
  // 1000 - 2200: Fluxo Rigoroso de Verificação Acadêmica
  // 2200 - 3398: Fontes Oficiais & Conclusão de Responsabilidade Humana

  const phase = frame < 1000 ? 1 : frame < 2200 ? 2 : 3;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 1000, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2200, fps, config: { damping: 14, stiffness: 100 } });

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
          <Wrench size={16} />
          METODOLOGIA E FERRAMENTAS UTILIZADAS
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
          Ferramentas e o uso responsável da IA pelo grupo
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          A inteligência artificial como acelerador produtivo, subordinada ao crivo crítico humano.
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
              gap: 30,
              opacity: interpolate(spring1, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(spring1, [0, 1], [30, 0])}px)`,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Stack Técnica do Trabalho
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                Ferramentas de Pesquisa, Redação e Produção
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
              {/* IA Generativa */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 20px', border: '1px solid #bfdbfe', boxShadow: '0 8px 24px rgba(37,99,235,0.06)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Sparkles size={26} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#1e3a8a', margin: '0 0 6px 0' }}>IA Generativa</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Organização de ideias, ideação de prompts e estruturação do roteiro.
                </p>
              </div>

              {/* Editor de Texto & Python */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 20px', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <FileCode size={26} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#065f46', margin: '0 0 6px 0' }}>Editor & python-docx</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Documentação acadêmica e compilação de relatórios técnicos.
                </p>
              </div>

              {/* Pillow & FFmpeg */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 20px', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#fff7ed', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Film size={26} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#9a3412', margin: '0 0 6px 0' }}>Pillow & FFmpeg</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Processamento visual, tratamento de mídia e renderização determinística.
                </p>
              </div>

              {/* Síntese de Voz & Áudio */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 20px', border: '1px solid #e2e8f0', boxShadow: '0 8px 24px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#f5f3ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Volume2 size={26} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#5b21b6', margin: '0 0 6px 0' }}>Síntese & Áudio</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Prototipagem de falas e masterização de áudio para o pitch.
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
              gap: 32,
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Protocolo Anti-Alucinação
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                Fluxo Rigoroso de Verificação do Conteúdo
              </h3>
            </div>

            {/* O Fluxo: Resposta da IA -> Fontes Oficiais -> Revisão do Grupo -> Versão Final */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#ffffff',
                borderRadius: 24,
                padding: '36px 40px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 15px 35px rgba(15,23,42,0.06)',
              }}
            >
              {/* Etapa 1 */}
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#64748b', marginBottom: 6 }}>ETAPA 1</div>
                <div style={{ padding: '14px', background: '#f1f5f9', borderRadius: 14, fontWeight: 800, fontSize: 16, color: '#334155' }}>
                  Resposta da IA
                </div>
                <div style={{ fontSize: 12, color: '#64748b', marginTop: 8 }}>Ideação preliminar</div>
              </div>

              <ArrowRight size={28} color="#94a3b8" style={{ margin: '0 12px' }} />

              {/* Etapa 2 */}
              <div style={{ flex: 1.2, textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#2563eb', marginBottom: 6 }}>ETAPA 2</div>
                <div style={{ padding: '14px', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 14, fontWeight: 800, fontSize: 16, color: '#1e3a8a' }}>
                  Conferência Oficial
                </div>
                <div style={{ fontSize: 12, color: '#2563eb', marginTop: 8 }}>Checagem contra fontes</div>
              </div>

              <ArrowRight size={28} color="#94a3b8" style={{ margin: '0 12px' }} />

              {/* Etapa 3 */}
              <div style={{ flex: 1.2, textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#ea580c', marginBottom: 6 }}>ETAPA 3</div>
                <div style={{ padding: '14px', background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 14, fontWeight: 800, fontSize: 16, color: '#9a3412' }}>
                  Revisão Crítica do Grupo
                </div>
                <div style={{ fontSize: 12, color: '#ea580c', marginTop: 8 }}>Simplificação e corte de excessos</div>
              </div>

              <ArrowRight size={28} color="#94a3b8" style={{ margin: '0 12px' }} />

              {/* Etapa 4 */}
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#059669', marginBottom: 6 }}>ETAPA 4</div>
                <div style={{ padding: '14px', background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 14, fontWeight: 800, fontSize: 16, color: '#065f46' }}>
                  Versão Final
                </div>
                <div style={{ fontSize: 12, color: '#059669', marginTop: 8 }}>Conteúdo aprovado</div>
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
              <h3 style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Fontes Oficiais de Referência Utilizadas
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>LGPD</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 6 }}>Legislação Brasileira de Proteção de Dados</div>
              </div>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>UNESCO</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 6 }}>Recomendações Globais sobre Ética da IA</div>
              </div>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>AI Act (UE)</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 6 }}>Marco Europeu de Classificação de Riscos</div>
              </div>
              <div style={{ background: '#ffffff', padding: '24px', borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#0f172a' }}>Microsoft AI</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 6 }}>Diretrizes de Inteligência Artificial Responsável</div>
              </div>
            </div>

            {/* Declaração de Compromisso Ético */}
            <div
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%)',
                color: '#ffffff',
                borderRadius: 20,
                padding: '24px 40px',
                textAlign: 'center',
                boxShadow: '0 12px 30px rgba(30,58,138,0.2)',
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 700, color: '#93c5fd', textTransform: 'uppercase', marginBottom: 4 }}>
                A IA FOI UTILIZADA COMO APOIO
              </div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                “A análise e a decisão final permaneceram sob responsabilidade do grupo.”
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Metodologia Acadêmica
        </span>
      </div>
    </div>
  );
};


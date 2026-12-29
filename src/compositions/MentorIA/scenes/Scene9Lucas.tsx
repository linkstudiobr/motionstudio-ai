import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TrendingUp, Award, Globe, CheckCircle2, BarChart3, UserCheck, Heart } from 'lucide-react';

export const Scene9Lucas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 1200: Resultados Esperados (Menor Desmotivação, Menor Abandono, Mais Autonomia)
  // 1200 - 2400: Alinhamento com os ODS da ONU (ODS 4 e ODS 8)
  // 2400 - 3860: Indicadores de Avaliação do Piloto

  const phase = frame < 1200 ? 1 : frame < 2400 ? 2 : 3;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 1200, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2400, fps, config: { damping: 14, stiffness: 100 } });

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
            background: '#ffedd5',
            color: '#c2410c',
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <TrendingUp size={16} />
          IMPACTO ESPERADO E AGENDA 2030 (ONU)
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
          Resultados esperados e conexão com os ODS
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Como a personalização responsável promove permanência, equidade e qualificação contínua.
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
              <div style={{ fontSize: 15, fontWeight: 700, color: '#ea580c', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Metas Pedagógicas
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                Os Cinco Vetores de Transformação Discente
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
              {/* Card 1: Menor Desmotivação */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 18px', border: '1px solid #fed7aa', boxShadow: '0 8px 24px rgba(234,88,12,0.06)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#fff7ed', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <TrendingUp size={24} />
                </div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#9a3412', margin: '0 0 6px 0' }}>Menor Desmotivação</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Conteúdos calibrados que mantêm o aluno na zona de aprendizado ideal.
                </p>
              </div>

              {/* Card 2: Menor Abandono */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 18px', border: '1px solid #fed7aa', boxShadow: '0 8px 24px rgba(234,88,12,0.06)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#fff7ed', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Heart size={24} />
                </div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#9a3412', margin: '0 0 6px 0' }}>Menor Abandono</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Redução substancial da evasão escolar em cursos virtuais.
                </p>
              </div>

              {/* Card 3: Melhor Desempenho */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 18px', border: '1px solid #bfdbfe', boxShadow: '0 8px 24px rgba(37,99,235,0.06)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Award size={24} />
                </div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#1e3a8a', margin: '0 0 6px 0' }}>Melhor Desempenho</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Fixação consistente de conceitos sem lacunas formativas.
                </p>
              </div>

              {/* Card 4: Mais Autonomia */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 18px', border: '1px solid #a7f3d0', boxShadow: '0 8px 24px rgba(5,150,105,0.06)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <UserCheck size={24} />
                </div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#065f46', margin: '0 0 6px 0' }}>Mais Autonomia</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Estudante como gestor ativo e consciente da sua formação.
                </p>
              </div>

              {/* Card 5: Mais Acessibilidade */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '28px 18px', border: '1px solid #ddd6fe', boxShadow: '0 8px 24px rgba(124,58,237,0.06)', textAlign: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: '#f5f3ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                  <Globe size={24} />
                </div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#5b21b6', margin: '0 0 6px 0' }}>Mais Acessibilidade</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Inclusão real para diferentes perfis sensoriais e cognitivos.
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
              gap: 36,
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            {/* ODS 4: Educação de Qualidade */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '40px',
                border: '2px solid #ea580c',
                boxShadow: '0 12px 35px rgba(234, 88, 12, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: '#c53a27',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: 26,
                  }}
                >
                  4
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#c53a27', letterSpacing: '0.06em' }}>
                    OBJETIVO DE DESENVOLVIMENTO SUSTENTÁVEL
                  </div>
                  <h3 style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
                    Educação de Qualidade
                  </h3>
                </div>
              </div>
              <p style={{ fontSize: 17, color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Assegurar a educação inclusiva e equitativa de qualidade, promovendo oportunidades de aprendizagem ao longo da vida para todas as pessoas.
              </p>
              <div style={{ background: '#fff7ed', padding: '14px 18px', borderRadius: 12, border: '1px solid #ffedd5', fontSize: 14, fontWeight: 700, color: '#9a3412' }}>
                Alinhamento: Trilhas flexíveis que respeitam contextos sociais diversos.
              </div>
            </div>

            {/* ODS 8: Trabalho Decente e Crescimento Econômico */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '40px',
                border: '2px solid #8f1838',
                boxShadow: '0 12px 35px rgba(143, 24, 56, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: '#8f1838',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: 26,
                  }}
                >
                  8
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#8f1838', letterSpacing: '0.06em' }}>
                    OBJETIVO DE DESENVOLVIMENTO SUSTENTÁVEL
                  </div>
                  <h3 style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', margin: '2px 0 0 0' }}>
                    Trabalho Decente e Crescimento
                  </h3>
                </div>
              </div>
              <p style={{ fontSize: 17, color: '#475569', lineHeight: 1.6, margin: 0 }}>
                Promover o crescimento econômico sustentado, inclusivo e sustentável, emprego pleno e produtivo e trabalho decente para todas e todos.
              </p>
              <div style={{ background: '#fdf2f8', padding: '14px 18px', borderRadius: 12, border: '1px solid #fce7f3', fontSize: 14, fontWeight: 700, color: '#9d174d' }}>
                Alinhamento: Requalificação ágil e qualificação para a economia digital.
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
              <div style={{ fontSize: 14, fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Validação Científica do Protótipo
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                Métricas e Indicadores para Testes Empíricos
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
              <div style={{ background: '#ffffff', padding: '22px 18px', borderRadius: 18, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <BarChart3 size={24} color="#2563eb" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Taxa de Conclusão</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Aderência até o término dos módulos</div>
              </div>
              <div style={{ background: '#ffffff', padding: '22px 18px', borderRadius: 18, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <CheckCircle2 size={24} color="#059669" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Satisfação do Aluno</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Percepção de utilidade e autonomia</div>
              </div>
              <div style={{ background: '#ffffff', padding: '22px 18px', borderRadius: 18, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <Globe size={24} color="#7c3aed" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Uso de Acessibilidade</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Engajamento com recursos inclusivos</div>
              </div>
              <div style={{ background: '#ffffff', padding: '22px 18px', borderRadius: 18, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <TrendingUp size={24} color="#ea580c" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Equidade entre Grupos</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Ausência de disparidade entre perfis</div>
              </div>
              <div style={{ background: '#ffffff', padding: '22px 18px', borderRadius: 18, border: '1px solid #e2e8f0', textAlign: 'center' }}>
                <UserCheck size={24} color="#0891b2" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: 16, fontWeight: 800, color: '#0f172a' }}>Correções por Tutores</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Monitoramento da precisão pedagógica</div>
              </div>
            </div>

            <p style={{ fontSize: 17, color: '#475569', textAlign: 'center', margin: 0, fontWeight: 600 }}>
              Resultados honestos e verificáveis: o Mentor IA é concebido como protótipo em validação permanente.
            </p>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Impacto Social e ODS
        </span>
      </div>
    </div>
  );
};


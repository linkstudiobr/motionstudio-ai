import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ShieldCheck, Lock, Scale, XCircle, CheckCircle2, UserCheck, EyeOff, FileText } from 'lucide-react';

export const Scene7Andre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 1100: Os 5 Princípios da LGPD & Minimização de Dados
  // 1100 - 2300: O que NÃO usamos (Sem reconhecimento facial, sem biometria)
  // 2300 - 3608: Supervisão Humana & Balança Tecnologia + Direitos

  const phase = frame < 1100 ? 1 : frame < 2300 ? 2 : 3;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 1100, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2300, fps, config: { damping: 14, stiffness: 100 } });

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
            background: '#ecfdf5',
            color: '#065f46',
            borderRadius: 20,
            fontSize: 14,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          <ShieldCheck size={16} />
          CONFORMIDADE LEGAL, LGPD E ÉTICA DIGITAL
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
          Ética, privacidade e a indispensável supervisão humana
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Alinhamento integral com a Lei Geral de Proteção de Dados (LGPD) e direitos fundamentais.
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
              gap: 32,
              opacity: interpolate(spring1, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(spring1, [0, 1], [30, 0])}px)`,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#059669', fontWeight: 800, fontSize: 16 }}>
                <Lock size={20} />
                PILAR REGULATÓRIO BRASILEIRO (LEI 13.709/2018)
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '6px 0 0 0' }}>
                Os 5 Princípios da LGPD Aplicados ao Mentor IA
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
              {/* 1. Finalidade */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '26px 18px', border: '1px solid #e2e8f0', boxShadow: '0 8px 20px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <FileText size={22} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>Finalidade</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Dados coletados exclusivamente para apoio pedagógico ao estudante.
                </p>
              </div>

              {/* 2. Necessidade */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '26px 18px', border: '1px solid #e2e8f0', boxShadow: '0 8px 20px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <ShieldCheck size={22} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>Necessidade</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Minimização estrita: apenas o estritamente necessário para aprender.
                </p>
              </div>

              {/* 3. Transparência */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '26px 18px', border: '1px solid #e2e8f0', boxShadow: '0 8px 20px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#f5f3ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <CheckCircle2 size={22} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>Transparência</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Informações claras sobre o tratamento e funcionamento da IA.
                </p>
              </div>

              {/* 4. Segurança */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '26px 18px', border: '1px solid #e2e8f0', boxShadow: '0 8px 20px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#eff6ff', color: '#1d4ed8', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <Lock size={22} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>Segurança</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Proteção técnica contra acessos não autorizados e vazamentos.
                </p>
              </div>

              {/* 5. Não Discriminação */}
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '26px 18px', border: '1px solid #e2e8f0', boxShadow: '0 8px 20px rgba(15,23,42,0.05)', textAlign: 'center' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#ecfdf5', color: '#047857', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <Scale size={22} />
                </div>
                <h4 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>Não Discriminação</h4>
                <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                  Proibição expressa de decisões automatizadas abusivas ou enviesadas.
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
            {/* O que NÃO fazemos (Red/Caution) */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '38px',
                border: '2px solid #ef4444',
                boxShadow: '0 12px 30px rgba(239, 68, 68, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fee2e2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <XCircle size={24} />
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: '#991b1b', margin: 0 }}>
                  Sem Vigilância Invasiva
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ background: '#fef2f2', padding: '16px 20px', borderRadius: 14, border: '1px solid #fecaca' }}>
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#991b1b' }}>Sem Reconhecimento Facial</div>
                  <div style={{ fontSize: 14, color: '#7f1d1d', marginTop: 4 }}>Câmeras e biometria facial são desnecessárias para personalizar trilhas.</div>
                </div>
                <div style={{ background: '#fef2f2', padding: '16px 20px', borderRadius: 14, border: '1px solid #fecaca' }}>
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#991b1b' }}>Sem Coleta de Voz ou Biometria</div>
                  <div style={{ fontSize: 14, color: '#7f1d1d', marginTop: 4 }}>Não há rastreamento comportamental, ocular ou biométrico invasivo.</div>
                </div>
              </div>
            </div>

            {/* O que GARANTIMOS (Green/Safe) */}
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 24,
                padding: '38px',
                border: '2px solid #059669',
                boxShadow: '0 12px 30px rgba(5, 150, 105, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: '#ecfdf5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle2 size={24} />
                </div>
                <h3 style={{ fontSize: 24, fontWeight: 800, color: '#065f46', margin: 0 }}>
                  Garantias do Estudante
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ background: '#ecfdf5', padding: '16px 20px', borderRadius: 14, border: '1px solid #a7f3d0' }}>
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#065f46' }}>Direito de Contestação</div>
                  <div style={{ fontSize: 14, color: '#047857', marginTop: 4 }}>O estudante pode discordar e rejeitar qualquer sugestão algorítmica.</div>
                </div>
                <div style={{ background: '#ecfdf5', padding: '16px 20px', borderRadius: 14, border: '1px solid #a7f3d0' }}>
                  <div style={{ fontSize: 17, fontWeight: 800, color: '#065f46' }}>Revisão de Preferências a Qualquer Momento</div>
                  <div style={{ fontSize: 14, color: '#047857', marginTop: 4 }}>Acesso livre ao painel de dados para retificar, apagar ou alterar configurações.</div>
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
              gap: 32,
              opacity: interpolate(spring3, [0, 1], [0, 1]),
            }}
          >
            {/* Balança Conceitual: Tecnologia + Direitos & Tutoria Humana */}
            <div
              style={{
                width: 1100,
                background: '#ffffff',
                borderRadius: 28,
                padding: '40px 50px',
                border: '2px solid #bfdbfe',
                boxShadow: '0 20px 45px rgba(37, 99, 235, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: 40,
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: 24,
                  background: '#eff6ff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <UserCheck size={48} />
              </div>

              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#2563eb', marginBottom: 6 }}>
                  SUPERVISÃO PEDAGÓGICA INDISPENSÁVEL
                </div>
                <h3 style={{ fontSize: 26, fontWeight: 800, color: '#0f172a', margin: '0 0 12px 0' }}>
                  Professores e Tutores no Centro da Tomada de Decisão
                </h3>
                <p style={{ fontSize: 17, color: '#475569', lineHeight: 1.6, margin: 0 }}>
                  A IA não compreende nuances emocionais, contextos de vida complexos ou bloqueios extracurriculares. Por isso, a mediação humana é essencial para corrigir rotas, mediar dúvidas e oferecer suporte afetivo e pedagógico.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 24 }}>
              <div style={{ background: '#f8fafc', padding: '14px 28px', borderRadius: 16, border: '1px solid #e2e8f0', fontSize: 16, fontWeight: 700, color: '#1e293b' }}>
                Tecnologia como Meio
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#2563eb', display: 'flex', alignItems: 'center' }}>+</div>
              <div style={{ background: '#f8fafc', padding: '14px 28px', borderRadius: 16, border: '1px solid #e2e8f0', fontSize: 16, fontWeight: 700, color: '#1e293b' }}>
                Direitos Fundamentais
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#2563eb', display: 'flex', alignItems: 'center' }}>=</div>
              <div style={{ background: '#eff6ff', padding: '14px 28px', borderRadius: 16, border: '1px solid #bfdbfe', fontSize: 16, fontWeight: 800, color: '#1e3a8a' }}>
                Educação Ética e Responsável
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Governança Ética e LGPD
        </span>
      </div>
    </div>
  );
};


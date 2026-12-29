import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Sparkles, AlertTriangle, ShieldCheck, CheckCircle2, GraduationCap, Heart, HelpCircle } from 'lucide-react';
import { ACADEMIC_META } from '../data';

export const Scene10Kevin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fases:
  // 0 - 900: Os 4 Pilares da Síntese Conceitual
  // 900 - 2000: Limites Transparentes e Cuidados Éticos
  // 2000 - 3062: O Principal Aprendizado do Grupo
  // 3062 - 3242 (180 frames finais): Tela Final de Encerramento e Agradecimento

  const phase = frame < 900 ? 1 : frame < 2000 ? 2 : frame < 3062 ? 3 : 4;

  const spring1 = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const spring2 = spring({ frame: frame - 900, fps, config: { damping: 14, stiffness: 100 } });
  const spring3 = spring({ frame: frame - 2000, fps, config: { damping: 14, stiffness: 100 } });
  const spring4 = spring({ frame: frame - 3062, fps, config: { damping: 14, stiffness: 100 } });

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
          <GraduationCap size={16} />
          SÍNTESE FINAL E CONSIDERAÇÕES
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
          Conclusão, limites e a ética do futuro
        </h1>
        <p style={{ fontSize: 22, color: '#475569', margin: '8px 0 0 0', fontWeight: 500 }}>
          Uma boa solução de IA não é apenas eficiente: ela precisa ser justa, explicável e inclusiva.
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
              <div style={{ fontSize: 15, fontWeight: 700, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Síntese Conceitual
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                A Integração dos Quatro Vetores Fundamentais
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
              <div style={{ background: '#ffffff', borderRadius: 20, padding: '34px 24px', border: '2px solid #2563eb', textAlign: 'center', boxShadow: '0 10px 25px rgba(37,99,235,0.08)' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#1e3a8a', marginBottom: 8 }}>Personalização</div>
                <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Apoio ajustado às necessidades reais de cada perfil.
                </p>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 20, padding: '34px 24px', border: '2px solid #7c3aed', textAlign: 'center', boxShadow: '0 10px 25px rgba(124,58,237,0.08)' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#5b21b6', marginBottom: 8 }}>Acessibilidade</div>
                <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Inclusão integral para diferentes condições de acesso.
                </p>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 20, padding: '34px 24px', border: '2px solid #059669', textAlign: 'center', boxShadow: '0 10px 25px rgba(5,150,105,0.08)' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#065f46', marginBottom: 8 }}>Privacidade</div>
                <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Minimização de dados e conformidade estrita com a LGPD.
                </p>
              </div>

              <div style={{ background: '#ffffff', borderRadius: 20, padding: '34px 24px', border: '2px solid #ea580c', textAlign: 'center', boxShadow: '0 10px 25px rgba(234,88,12,0.08)' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#9a3412', marginBottom: 8 }}>Supervisão Humana</div>
                <p style={{ fontSize: 15, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  Professores e tutores como mediadores indispensáveis.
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
              gap: 28,
              opacity: interpolate(spring2, [0, 1], [0, 1]),
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#dc2626', fontWeight: 800, fontSize: 15 }}>
                <AlertTriangle size={18} />
                TRANSPARÊNCIA E HUMILDADE CIENTÍFICA
              </div>
              <h3 style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', margin: '4px 0 0 0' }}>
                Reconhecimento dos Limites e Riscos da IA
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
              <div style={{ background: '#fef2f2', padding: '22px 16px', borderRadius: 16, border: '1px solid #fecaca', textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#991b1b' }}>A IA Pode Errar</div>
                <div style={{ fontSize: 13, color: '#7f1d1d', marginTop: 6 }}>Modelos probabilísticos estão sujeitos a alucinações.</div>
              </div>
              <div style={{ background: '#fef2f2', padding: '22px 16px', borderRadius: 16, border: '1px solid #fecaca', textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#991b1b' }}>Pode Reproduzir Vieses</div>
                <div style={{ fontSize: 13, color: '#7f1d1d', marginTop: 6 }}>Risco de refletir assimetrias presentes nos dados.</div>
              </div>
              <div style={{ background: '#fef2f2', padding: '22px 16px', borderRadius: 16, border: '1px solid #fecaca', textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#991b1b' }}>Não Substitui Docentes</div>
                <div style={{ fontSize: 13, color: '#7f1d1d', marginTop: 6 }}>A relação professor-aluno é insubstituível.</div>
              </div>
              <div style={{ background: '#fef2f2', padding: '22px 16px', borderRadius: 16, border: '1px solid #fecaca', textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#991b1b' }}>Sem Rótulos Fixos</div>
                <div style={{ fontSize: 13, color: '#7f1d1d', marginTop: 6 }}>Proibição de classificar estudantes definitivamente.</div>
              </div>
              <div style={{ background: '#fef2f2', padding: '22px 16px', borderRadius: 16, border: '1px solid #fecaca', textAlign: 'center' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#991b1b' }}>Avaliação Contínua</div>
                <div style={{ fontSize: 13, color: '#7f1d1d', marginTop: 6 }}>Exigência de canais transparentes de contestação.</div>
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
            {/* O Grande Aprendizado */}
            <div
              style={{
                background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
                color: '#ffffff',
                borderRadius: 28,
                padding: '50px 70px',
                maxWidth: 1250,
                textAlign: 'center',
                boxShadow: '0 25px 60px rgba(37, 99, 235, 0.25)',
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
                  color: '#93c5fd',
                }}
              >
                APRENDIZADO CENTRAL DO GRUPO
              </div>

              <h2
                style={{
                  fontSize: 42,
                  fontWeight: 800,
                  lineHeight: 1.3,
                  margin: '0 0 20px 0',
                  color: '#ffffff',
                }}
              >
                “Uma boa solução de IA não é apenas eficiente: ela precisa ser justa, explicável e inclusiva.”
              </h2>

              <p style={{ fontSize: 20, color: '#dbeafe', margin: 0, fontWeight: 500 }}>
                A tecnologia deve servir à dignidade humana e à emancipação do estudante.
              </p>
            </div>
          </div>
        )}

        {phase === 4 && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: 28,
              opacity: interpolate(spring4, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: 26,
                background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: 44,
                boxShadow: '0 15px 35px rgba(37, 99, 235, 0.3)',
              }}
            >
              M
            </div>

            <div>
              <h1 style={{ fontSize: 64, fontWeight: 900, color: '#0f172a', margin: '0 0 8px 0', letterSpacing: '-0.03em' }}>
                Mentor IA
              </h1>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#2563eb' }}>
                Aprender melhor, sem deixar ninguém para trás.
              </div>
            </div>

            <div
              style={{
                background: '#ffffff',
                padding: '20px 48px',
                borderRadius: 20,
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <span style={{ fontSize: 16, fontWeight: 700, color: '#1e293b' }}>
                {ACADEMIC_META.universitySubject}
              </span>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#64748b' }}>
                Orientação: {ACADEMIC_META.professor}
              </span>
            </div>

            <div
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span>Obrigado pela atenção!</span>
              <span style={{ color: '#2563eb' }}>Estamos disponíveis para perguntas.</span>
            </div>
          </div>
        )}
      </div>

      {/* Rodapé */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <span style={{ fontSize: 14, fontWeight: 600, color: '#94a3b8' }}>
          Mentor IA • Conclusão
        </span>
      </div>
    </div>
  );
};


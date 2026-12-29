import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Sparkles, Cpu, Zap, MessageSquare, Bot, Play, CheckCircle2 } from 'lucide-react';
import { KineticText } from '../components/typography/KineticText';
import { AnimatedCounter } from '../components/typography/AnimatedCounter';
import { RadialBackdrop } from '../components/ui/RadialBackdrop';
import { MotionShapes } from '../components/shapes/MotionShapes';
import { DynamicGrid } from '../components/backgrounds/DynamicGrid';
import { FloatingPills } from '../components/ui/FloatingPills';
import { FlowNodes } from '../components/ui/FlowNodes';
import { SaaSWindow } from '../components/ui/SaaSWindow';
import { BlueprintGraphic } from '../components/ui/BlueprintGraphic';
import { CreditCard3D } from '../components/three/CreditCard3D';

export const ProceduralMotionReel: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#050713', overflow: 'hidden' }}>
      {/* Background Dinâmico e Grid Cibernético */}
      <DynamicGrid color="rgba(0, 242, 254, 0.15)" horizonColor="#00f2fe" speed={1.5} />
      <MotionShapes accentColor="#00f2fe" color="rgba(0, 242, 254, 0.2)" />

      {/* CENA 1: ABERTURA PROCEDURAL / DASHBOARD SAAS (0 a 4s | Frames 0 a 120) */}
      <Sequence from={0} durationInFrames={120} name="Abertura SaaS & Métricas">
        <RadialBackdrop variant="emerald" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '100px 50px 70px 50px',
            zIndex: 10,
          }}
        >
          {/* Header Superior: Tag do Agente & Cronômetro */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              fontFamily: 'monospace',
              fontSize: '1.25rem',
              color: '#34d399',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            <span>&gt; procedural.js</span>
            <span>00:04.00 · f {String(frame).padStart(4, '0')}/1740</span>
          </div>

          {/* Título Principal Tipográfico Estilo Centrato */}
          <div style={{ maxWidth: '960px', textAlign: 'center' }}>
            <KineticText
              text="painéis."
              startFrame={4}
              durationInFrames={20}
              fontSize="6.2rem"
              fontWeight={900}
              mode="fade-up"
              color="#ffffff"
              accentColor="#34d399"
              glow
              glowColor="rgba(52, 211, 153, 0.6)"
            />
            <p
              style={{
                margin: '10px 0 0 0',
                fontSize: '1.45rem',
                fontWeight: 700,
                color: '#94a3b8',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              CADA FRAME DESENHADO EM JAVASCRIPT · 0 IMAGENS
            </p>
          </div>

          {/* Janela de Dashboard SaaS Animada */}
          <SaaSWindow
            title="painel.centrato.ai"
            subtitle="visão geral · 30 dias"
            accentColor="#10b981"
            stats={[
              { label: 'visitas', value: 12480 },
              { label: 'cliques', value: 3214 },
              { label: 'pedidos', value: 187 },
            ]}
            chartProgress={0.72}
          />

          {/* Rodapé: Pílula de Confirmação */}
          <div
            style={{
              padding: '12px 32px',
              borderRadius: '30px',
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              border: '1.5px solid #10b981',
              color: '#a7f3d0',
              fontSize: '1.25rem',
              fontWeight: 800,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              boxShadow: '0 0 25px rgba(16, 185, 129, 0.3)',
            }}
          >
            &gt; CRIADO COM ANTIGRAVITY MOTIONSTUDIO
          </div>
        </div>
      </Sequence>

      {/* CENA 2: BLUEPRINT VETORIAL E PRECISÃO (4s a 7.5s | Frames 120 a 225) */}
      <Sequence from={120} durationInFrames={105} name="Blueprint & Geometria">
        <RadialBackdrop variant="cyber" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '100px 50px 70px 50px',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              fontFamily: 'monospace',
              fontSize: '1.25rem',
              color: '#38bdf8',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            <span>// GEOMETRIA PURA</span>
            <span>f {String(frame).padStart(4, '0')}</span>
          </div>

          <div style={{ maxWidth: '960px', textAlign: 'center' }}>
            <KineticText
              text="PRECISÃO MATEMÁTICA"
              startFrame={4}
              durationInFrames={20}
              fontSize="5.2rem"
              fontWeight={900}
              mode="word"
              color="#ffffff"
              accentColor="#34d399"
              glow
            />
          </div>

          <BlueprintGraphic color="#10b981" accentColor="#34d399" />

          {/* Pílulas Flutuantes com Lucide Icons */}
          <FloatingPills
            pills={[
              { id: '1', text: 'PASSO 02', Icon: Sparkles, color: '#6ee7b7' },
              { id: '2', text: 'precisão matemática', Icon: Cpu, color: '#fef08a' },
              { id: '3', text: 'vetor puro', Icon: Zap, color: '#67e8f9' },
            ]}
          />
        </div>
      </Sequence>

      {/* CENA 3: 3D FINTECH FOTORREALISTA / FLUXO DE AUTOMAÇÃO (7.5s a 11.5s | Frames 225 a 345) */}
      <Sequence from={225} durationInFrames={120} name="Cena 3D & Automação">
        <RadialBackdrop variant="blue" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '110px 60px 90px 60px',
            gap: '24px',
            zIndex: 10,
          }}
        >
          <div
            style={{
              position: 'relative',
              textAlign: 'center',
              maxWidth: '920px',
            }}
          >
            <span
              style={{
                fontSize: '1.4rem',
                fontWeight: 900,
                color: '#94a3b8',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '10px',
              }}
            >
              RENDERIZAÇÃO 3D REAL
            </span>
            <KineticText
              text="FLEXIBILIDADE TOTAL"
              startFrame={5}
              durationInFrames={22}
              fontSize="5.2rem"
              fontWeight={900}
              mode="char"
              color="#ffffff"
              accentColor="#38bdf8"
              glow
            />
          </div>

          {/* Cartão 3D Three.js Giratório */}
          <div
            style={{
              width: '100%',
              height: '560px',
              position: 'relative',
            }}
          >
            <CreditCard3D
              bankName="MOTIONSTUDIO"
              cardholderName="PRO LEVEL"
            />
          </div>

          {/* Destaque Numérico com AnimatedCounter */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '14px',
            }}
          >
            <span style={{ fontSize: '2.8rem', fontWeight: 900, color: '#38bdf8' }}>FPS</span>
            <AnimatedCounter from={0} to={60} fontSize="5.5rem" color="#ffffff" />
            <span style={{ fontSize: '2rem', fontWeight: 700, color: '#94a3b8' }}>DETERMINÍSTICO</span>
          </div>
        </div>
      </Sequence>

      {/* CENA 4: AUTOMAÇÕES E NÓS CONECTADOS (11.5s a 15s | Frames 345 a 450) */}
      <Sequence from={345} durationInFrames={105} name="Automação & Conexão">
        <RadialBackdrop variant="emerald" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '100px 50px 80px 50px',
            zIndex: 10,
          }}
        >
          <div style={{ maxWidth: '960px', textAlign: 'center' }}>
            <KineticText
              text="AUTOMAÇÃO SEM LIMITES"
              startFrame={4}
              durationInFrames={20}
              fontSize="5.2rem"
              fontWeight={900}
              mode="elastic-punch"
              color="#ffffff"
              accentColor="#34d399"
              glow
            />
          </div>

          {/* Nós de Fluxo Animados com Lucide Icons */}
          <FlowNodes
            steps={[
              { id: '1', label: 'prompt do cliente', sub: '"crie um vídeo de 15s"', Icon: MessageSquare },
              { id: '2', label: 'agente programa', sub: 'Remotion + GSAP + Three.js', Icon: Bot },
              { id: '3', label: 'renderiza MP4', sub: 'frame-a-frame determinístico', Icon: Play },
              { id: '4', label: 'vídeo entregue', sub: '100% pronto para postar', Icon: CheckCircle2 },
            ]}
            accentColor="#10b981"
          />

          {/* CTA Final */}
          <div
            style={{
              padding: '16px 42px',
              borderRadius: '40px',
              backgroundColor: 'rgba(16, 185, 129, 0.25)',
              border: '2.5px solid #10b981',
              color: '#a7f3d0',
              fontSize: '1.6rem',
              fontWeight: 900,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              boxShadow: '0 0 35px rgba(16, 185, 129, 0.45)',
              marginTop: '10px',
            }}
          >
            MOTIONSTUDIO AI // 100% CÓDIGO
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

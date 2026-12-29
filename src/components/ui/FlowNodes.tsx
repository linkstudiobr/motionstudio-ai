import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { MessageSquare, Bot, Send, CheckCircle2, LucideIcon } from 'lucide-react';
import { EASINGS } from '../../utilities/easing';

export interface FlowStep {
  id: string;
  label: string;
  sub?: string;
  Icon?: LucideIcon;
  iconNode?: React.ReactNode;
}

interface FlowNodesProps {
  steps?: FlowStep[];
  accentColor?: string;
}

export const FlowNodes: React.FC<FlowNodesProps> = ({
  steps = [
    { id: '1', label: 'novo comentário', sub: '"quero" • 14:02', Icon: MessageSquare },
    { id: '2', label: 'IA entende', sub: 'intenção de compra', Icon: Bot },
    { id: '3', label: 'responde', sub: 'no tom da marca', Icon: Send },
    { id: '4', label: 'DM enviada', sub: 'link direto para checkout', Icon: CheckCircle2 },
  ],
  accentColor = '#10b981',
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0px',
        width: '100%',
        maxWidth: '680px',
        position: 'relative',
      }}
    >
      {steps.map((step, idx) => {
        const start = idx * 10;
        const progress = interpolate(frame, [start, start + 20], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASINGS.easeOutExpo,
        });

        // Pulso na linha de conexão
        const pulse = ((frame * 0.08) + idx * 0.25) % 1;
        const StepIcon = step.Icon;

        return (
          <React.Fragment key={step.id}>
            {/* O Nó / Pílula */}
            <div
              style={{
                width: '100%',
                padding: '20px 32px',
                borderRadius: '45px',
                backgroundColor: '#0a1e15',
                border: `2.5px solid ${accentColor}`,
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                boxShadow: `0 12px 35px rgba(0, 0, 0, 0.6), 0 0 25px ${accentColor}44`,
                opacity: progress,
                transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])}) translateY(${interpolate(progress, [0, 1], [25, 0])}px)`,
                zIndex: 2,
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `1.5px solid ${accentColor}88`,
                  flexShrink: 0,
                }}
              >
                {StepIcon && <StepIcon size={28} color={accentColor} strokeWidth={2.4} />}
                {step.iconNode}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span
                  style={{
                    fontSize: '1.65rem',
                    fontWeight: 900,
                    color: '#ffffff',
                    letterSpacing: '0.03em',
                    lineHeight: 1.1,
                  }}
                >
                  {step.label}
                </span>
                {step.sub && (
                  <span
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 600,
                      color: '#a7f3d0',
                    }}
                  >
                    {step.sub}
                  </span>
                )}
              </div>
            </div>

            {/* Linha Curva de Conexão com Ponto de Luz Viajando */}
            {idx < steps.length - 1 && (
              <div
                style={{
                  width: '60px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <svg width="60" height="40" viewBox="0 0 60 40">
                  <path
                    d="M 30 0 Q 30 20 30 40"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="3"
                    strokeDasharray="4,4"
                    opacity="0.5"
                  />
                  <circle
                    cx="30"
                    cy={pulse * 40}
                    r="4.5"
                    fill="#ffffff"
                    filter="drop-shadow(0 0 6px #10b981)"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

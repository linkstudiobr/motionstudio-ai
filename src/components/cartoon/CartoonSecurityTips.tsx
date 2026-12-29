/**
 * CartoonSecurityTips.tsx — 5 Dicas de Segurança em Animação Cartoon
 * MotionStudio AI — Módulo de Dicas e Boas Práticas
 *
 * Apresenta 5 cartões flutuantes animados com física de mola escalonada (staggered spring):
 * 1. Cadeado fechado: "Use senhas longas."
 * 2. Duas chaves diferentes: "Não reutilize senhas."
 * 3. Cartão com símbolos: "Evite senhas óbvias."
 * 4. Escudo 2FA: "Ative a verificação em duas etapas."
 * 5. Cofre digital: "Use um gerenciador de senhas."
 *
 * Em conformidade estrita com as regras do AGENTS.md:
 * - Fontes >= 28px (títulos de cards em 34px-36px, badges em 28px)
 * - Zero Emojis (apenas Lucide SVG)
 * - Flexbox vertical com gap explícito para Zero Overlap.
 */

import React from 'react';
import { spring } from 'remotion';
import {
  Lock,
  KeyRound,
  Ban,
  ShieldCheck,
  Vault,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface CartoonSecurityTipsProps {
  frame: number;
  fps?: number;
  style?: React.CSSProperties;
}

export const CartoonSecurityTips: React.FC<CartoonSecurityTipsProps> = ({
  frame,
  fps = 60,
  style,
}) => {
  // 5 Dicas com tempos de início escalonados (a cada 24 frames entra um card com elasticidade)
  const tips = [
    {
      id: 'tip1',
      title: 'Use senhas longas.',
      subtitle: 'Com no mínimo 12 a 16 caracteres',
      icon: Lock,
      color: '#3B82F6',
      badge: 'TAMANHO IMPORTA',
      startFrame: 10,
    },
    {
      id: 'tip2',
      title: 'Não reutilize senhas.',
      subtitle: 'Uma chave exclusiva para cada conta',
      icon: KeyRound,
      color: '#8B5CF6',
      badge: 'SENHAS ÚNICAS',
      startFrame: 36,
    },
    {
      id: 'tip3',
      title: 'Evite senhas óbvias.',
      subtitle: 'Sem datas de aniversário ou sequências',
      icon: Ban,
      color: '#EF4444',
      badge: 'ZERO SEQUÊNCIAS',
      startFrame: 62,
    },
    {
      id: 'tip4',
      title: 'Ative a verificação em duas etapas.',
      subtitle: 'Camada dupla com confirmação no celular',
      icon: ShieldCheck,
      color: '#10B981',
      badge: '2FA ESSENCIAL',
      startFrame: 88,
    },
    {
      id: 'tip5',
      title: 'Use um gerenciador de senhas.',
      subtitle: 'Guarde todas com segurança em um só lugar',
      icon: Vault,
      color: '#F59E0B',
      badge: 'COFRE DIGITAL',
      startFrame: 114,
    },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
        width: '100%',
        maxWidth: 960,
        ...style,
      }}
    >
      {tips.map((tip, index) => {
        const localFrame = Math.max(0, frame - tip.startFrame);
        const cardSpring = spring({
          frame: localFrame,
          fps,
          config: { damping: 11, mass: 0.7, stiffness: 120 },
        });

        if (frame < tip.startFrame) return null;

        const IconComponent = tip.icon;

        return (
          <div
            key={tip.id}
            style={{
              transform: `scale(${cardSpring}) translateX(${(1 - cardSpring) * 60}px)`,
              opacity: Math.min(1, cardSpring * 1.5),
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              backdropFilter: 'blur(12px)',
              border: `3px solid ${tip.color}55`,
              borderRadius: 28,
              padding: '20px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              boxShadow: `0 14px 32px rgba(0, 0, 0, 0.4), 0 0 20px ${tip.color}22`,
            }}
          >
            {/* Ícone Cartoon Moldurado em Balão */}
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 22,
                backgroundColor: `${tip.color}22`,
                border: `3px solid ${tip.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 16px ${tip.color}44`,
                flexShrink: 0,
              }}
            >
              <IconComponent size={40} color={tip.color} strokeWidth={2.4} />
            </div>

            {/* Conteúdo Tipográfico — Padrão Pro 60 FPS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: '#FFFFFF',
                    letterSpacing: -0.5,
                  }}
                >
                  {tip.title}
                </span>

                {/* Badge de Destaque */}
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 800,
                    color: tip.color,
                    backgroundColor: `${tip.color}18`,
                    border: `1.5px solid ${tip.color}`,
                    borderRadius: 14,
                    padding: '4px 12px',
                    letterSpacing: 0.5,
                  }}
                >
                  {tip.badge}
                </span>
              </div>

              <span
                style={{
                  fontSize: 28,
                  fontWeight: 600,
                  color: '#94A3B8',
                  lineHeight: 1.3,
                }}
              >
                {tip.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};


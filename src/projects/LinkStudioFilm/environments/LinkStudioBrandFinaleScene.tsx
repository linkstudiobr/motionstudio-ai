/**
 * src/projects/LinkStudioFilm/environments/LinkStudioBrandFinaleScene.tsx
 *
 * Cenário 2D/3D — Apresentação da Marca LinkStudio & CTA (Cena 6)
 * - Ambiente escuro, minimalista, sofisticado e cinematográfico
 * - Preto predominante e dourado nobre em iluminação volumétrica suave
 * - Tipografia moderna, legível e elegante
 * - Mensagens centrais da marca LinkStudio e Call To Action discreto
 */

import React from 'react';
import { interpolate, spring, Img, staticFile } from 'remotion';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export interface LinkStudioBrandFinaleSceneProps {
  frame: number;
}

export const LinkStudioBrandFinaleScene: React.FC<LinkStudioBrandFinaleSceneProps> = ({ frame }) => {
  // frame local da cena 6 (de 0 a 300, equivalentes aos frames 1500 a 1800 no filme)
  const localFrame = frame - 1500;

  // Entrada suave da marca
  const logoSpring = spring({
    frame: localFrame,
    fps: 30,
    config: { damping: 16, stiffness: 80 },
  });

  // Fade dos textos secundários
  const taglineOpacity = interpolate(localFrame, [30, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ctaOpacity = interpolate(localFrame, [90, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Luz volumétrica dourada sutil em respiração
  const glowPulse = 0.25 + Math.sin(localFrame * 0.06) * 0.08;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#05070B',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '80px 48px',
        overflow: 'hidden',
        color: '#FFFFFF',
      }}
    >
      {/* Luz Dourada Volumétrica Suave no Centro */}
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '850px',
          height: '850px',
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(217, 119, 6, ${glowPulse}) 0%, rgba(245, 158, 11, 0.1) 40%, transparent 75%)`,
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Grid de Linhas Sutis Tecnológicas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255, 215, 0, 0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255, 215, 0, 0.03) 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      />

      {/* Logo Oficial da LinkStudio (referencias/logo.jpg) com Moldura Dourada Nobre */}
      <div
        style={{
          marginBottom: '36px',
          transform: `scale(${logoSpring})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Glow dourado pulsante atrás da logo */}
        <div
          style={{
            position: 'absolute',
            width: '260px',
            height: '260px',
            borderRadius: '40px',
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.45) 0%, transparent 70%)',
            filter: 'blur(20px)',
          }}
        />

        {/* Imagem Oficial da Logo LinkStudio */}
        <div
          style={{
            width: '200px',
            height: '200px',
            borderRadius: '36px',
            padding: '8px',
            background: 'linear-gradient(135deg, #FDE68A 0%, #D97706 50%, #78350F 100%)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(245, 158, 11, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Img
            src={staticFile('images/logo.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '28px',
            }}
          />
        </div>
      </div>

      {/* Nome da Marca: LINKSTUDIO */}
      <h1
        style={{
          fontSize: '84px',
          fontWeight: 900,
          letterSpacing: '14px',
          textTransform: 'uppercase',
          margin: 0,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #FEF08A 50%, #D97706 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: '0 0 50px rgba(245, 158, 11, 0.3)',
          transform: `scale(${logoSpring})`,
        }}
      >
        LINKSTUDIO
      </h1>

      {/* Subtítulo: MARKETING DIGITAL • SISTEMAS • AUTOMAÇÃO */}
      <div
        style={{
          marginTop: '20px',
          fontSize: '24px',
          fontWeight: 700,
          letterSpacing: '5px',
          textTransform: 'uppercase',
          color: '#E2E8F0',
          textAlign: 'center',
          opacity: taglineOpacity,
          borderBottom: '2px solid rgba(245, 158, 11, 0.4)',
          paddingBottom: '16px',
          width: 'fit-content',
        }}
      >
        MARKETING DIGITAL • SISTEMAS • AUTOMAÇÃO
      </div>

      {/* Frase Central de Posicionamento */}
      <div
        style={{
          marginTop: '48px',
          textAlign: 'center',
          maxWidth: '820px',
          opacity: taglineOpacity,
        }}
      >
        <p
          style={{
            fontSize: '44px',
            fontWeight: 800,
            lineHeight: 1.3,
            color: '#FFFFFF',
            margin: '0 0 16px 0',
          }}
        >
          &ldquo;Seu negócio merece ser encontrado.&rdquo;
        </p>
        <p
          style={{
            fontSize: '26px',
            lineHeight: 1.5,
            color: '#94A3B8',
            margin: 0,
          }}
        >
          Transformamos presença digital em oportunidades reais para a sua empresa.
        </p>
      </div>

      {/* Call To Action Visual Discreto & Elegante */}
      <div
        style={{
          marginTop: '64px',
          opacity: ctaOpacity,
          transform: `translateY(${interpolate(localFrame, [90, 140], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '24px 44px',
            borderRadius: '9999px',
            backgroundColor: 'rgba(245, 158, 11, 0.15)',
            border: '2px solid #F59E0B',
            color: '#FEF08A',
            fontSize: '26px',
            fontWeight: 800,
            letterSpacing: '1px',
            boxShadow: '0 0 30px rgba(245, 158, 11, 0.25)',
          }}
        >
          <span>Entre em contato e conheça nossas soluções</span>
          <ArrowRight size={30} color="#F59E0B" />
        </div>
      </div>
    </div>
  );
};


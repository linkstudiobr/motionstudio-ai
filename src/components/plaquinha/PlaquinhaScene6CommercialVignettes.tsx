import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { PlaquinhaSmart3D } from '../three/PlaquinhaSmart3D';
import {
  TrendingUp,
  Scissors,
  Coffee,
  HeartPulse,
  ShoppingBag,
  Sparkles,
  MapPin,
} from 'lucide-react';

export const PlaquinhaScene6CommercialVignettes: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const speed = 840 / 390; // Voz enérgica ZYCQDYoXnl78dNdU6JeG (pausa ~1.25s)
  const frame = Math.round(rawFrame * speed);
  const { fps } = useVideoConfig();

  // Ciclo dos segmentos comerciais a cada 200 frames
  const segments = [
    { title: 'Barbearias & Salões', icon: Scissors, color: '#f59e0b' },
    { title: 'Restaurantes & Cafés', icon: Coffee, color: '#ec4899' },
    { title: 'Clínicas & Consultórios', icon: HeartPulse, color: '#06b6d4' },
    { title: 'Lojas & Boutiques', icon: ShoppingBag, color: '#8b5cf6' },
  ];

  const currentSegIdx = Math.min(segments.length - 1, Math.floor(frame / 200));
  const currentSeg = segments[currentSegIdx];

  const segSpring = spring({
    frame: frame % 200,
    fps,
    config: { damping: 14, stiffness: 100 },
  });
  const segScale = interpolate(segSpring, [0, 1], [0.9, 1.0]);

  // Métricas 3D de Crescimento
  const metricProgress = interpolate(frame, [100, 600], [0, 100], {
    extrapolateRight: 'clamp',
  });
  const reviewCount = Math.floor(interpolate(metricProgress, [0, 100], [42, 385]));

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 30%, #1e1b4b 0%, #0f172a 60%, #030712 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '120px 60px 100px 60px',
        boxSizing: 'border-box',
      }}
    >
      <Audio
        src={staticFile('audio/plaquinha_google/cena6.mp3')}
        startFrom={0}
        volume={1.0}
      />

      {/* Cabeçalho */}
      <div
        style={{
          zIndex: 10,
          textAlign: 'center',
          maxWidth: 960,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 9999,
            background: 'rgba(99, 102, 241, 0.15)',
            border: '1px solid rgba(129, 140, 248, 0.4)',
            color: '#818cf8',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}
        >
          <TrendingUp size={26} color="#818cf8" />
          Indispensável para Todo Comércio
        </div>

        <h1
          style={{
            fontSize: '4.8rem',
            lineHeight: 1.1,
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          MAIS AVALIAÇÕES. <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            MAIS CLIENTES. MAIS VENDAS.
          </span>
        </h1>
      </div>

      {/* Plaquinha 3D Centralizada com Margem Segura */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 5,
        }}
      >
        <PlaquinhaSmart3D
          model="azul"
          position={[0, -0.28, 0]}
          rotation={[0.08, Math.sin(frame * 0.015) * 0.12, 0]}
          scale={0.74}
          cameraZ={11.0}
          lightIntensity={1.4}
        />
      </div>

      {/* Cards Flutuantes de Segmentos Comerciais e Métricas de Crescimento */}
      <div
        style={{
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          width: '100%',
        }}
      >
        {/* Badge do Segmento Atual */}
        <div
          style={{
            transform: `scale(${segScale})`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '16px 36px',
            borderRadius: 9999,
            background: 'rgba(255, 255, 255, 0.12)',
            border: `2px solid ${currentSeg.color}`,
            boxShadow: `0 0 25px ${currentSeg.color}40`,
            backdropFilter: 'blur(16px)',
          }}
        >
          <currentSeg.icon size={36} color={currentSeg.color} />
          <span style={{ fontSize: 32, fontWeight: 800, color: '#ffffff' }}>
            {currentSeg.title}
          </span>
        </div>

        {/* Infográfico 3D de Crescimento no Google Maps */}
        <div
          style={{
            display: 'flex',
            gap: 24,
            width: '100%',
            maxWidth: 960,
            justifyContent: 'center',
          }}
        >
          {/* Card 1: Avaliações */}
          <div
            style={{
              flex: 1,
              padding: '24px 28px',
              borderRadius: 24,
              background: 'rgba(15, 23, 42, 0.88)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#fbbf24' }}>
              <Sparkles size={24} />
              <span style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1' }}>
                Avaliações Google
              </span>
            </div>
            <div style={{ fontSize: '3.4rem', fontWeight: 900, color: '#ffffff', lineHeight: 1 }}>
              {reviewCount}{' '}
              <span style={{ fontSize: '2.0rem', color: '#10b981', fontWeight: 800 }}>
                ★ 5.0
              </span>
            </div>
            <span style={{ fontSize: 18, color: '#94a3b8' }}>
              +380% no último mês
            </span>
          </div>

          {/* Card 2: TOP #1 BUSCA LOCAL (Formatado perfeitamente em duas linhas equilibradas) */}
          <div
            style={{
              flex: 1,
              padding: '24px 28px',
              borderRadius: 24,
              background: 'rgba(15, 23, 42, 0.88)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#60a5fa' }}>
              <MapPin size={24} />
              <span style={{ fontSize: 22, fontWeight: 700, color: '#cbd5e1' }}>
                Google Maps
              </span>
            </div>

            {/* Duas Linhas Claras e Equilibradas: TOP #1 / BUSCA LOCAL */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div
                style={{
                  fontSize: '3.4rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                }}
              >
                TOP #1
              </div>
              <div
                style={{
                  fontSize: '2.2rem',
                  fontWeight: 800,
                  color: '#60a5fa',
                  lineHeight: 1.1,
                  letterSpacing: '0.04em',
                }}
              >
                BUSCA LOCAL
              </div>
            </div>

            <span style={{ fontSize: 18, color: '#94a3b8' }}>
              Mais clientes encontrando sua loja
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

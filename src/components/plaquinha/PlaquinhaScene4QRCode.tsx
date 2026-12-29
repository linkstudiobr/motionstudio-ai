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
import { QrCode, Camera, ExternalLink } from 'lucide-react';

export const PlaquinhaScene4QRCode: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const speed = 720 / 455; // Voz enérgica ZYCQDYoXnl78dNdU6JeG (pausa ~1.22s)
  const frame = Math.round(rawFrame * speed);
  const { fps } = useVideoConfig();

  // Escala e centralização exata do QR Code:
  // O QR Code está posicionado no canto inferior direito da plaquinha (x: +0.85, y: -0.85).
  // Para centralizar o QR Code exatamente no meio da tela (x: 0, y: -0.05),
  // a plaquinha é deslocada para [-0.85 * scale, +0.85 * scale - 0.05].
  const plaqueScale = 0.92;
  const plaquePosX = -0.85 * plaqueScale;
  const plaquePosY = 0.85 * plaqueScale - 0.08;

  // Ativação do Scanner QR a partir do frame 90
  const isQrActive = frame >= 90;
  const qrHighlight = isQrActive
    ? interpolate(frame, [90, 130, 640, 700], [0, 1, 1, 0], { extrapolateRight: 'clamp' })
    : 0;

  // Entrada do Retículo HUD da Câmera do Smartphone (Centralizado no Meio da Tela)
  const hudSpring = spring({
    frame: frame - 110,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const hudOpacity = interpolate(hudSpring, [0, 1], [0, 1]);

  // Balão de Link Identificado (Pop-up do Google Review)
  const linkSpring = spring({
    frame: frame - 240,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const linkScale = interpolate(linkSpring, [0, 1], [0.6, 1]);
  const linkOpacity = interpolate(linkSpring, [0, 1], [0, 1]);

  // Toque de confirmação no link no frame 400
  const tapSpring = spring({
    frame: frame - 400,
    fps,
    config: { damping: 10, stiffness: 150 },
  });
  const tapScale = interpolate(tapSpring, [0, 0.5, 1], [1, 0.92, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 45%, #0f172a 0%, #020617 80%)',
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
        src={staticFile('audio/plaquinha_google/cena4.mp3')}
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
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: '#10b981',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}
        >
          <QrCode size={26} color="#10b981" />
          Compatibilidade Universal
        </div>

        <h1
          style={{
            fontSize: '5.0rem',
            lineHeight: 1.1,
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          QR CODE — <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ESCANEOU, ACESSOU!
          </span>
        </h1>
      </div>

      {/* Renderização 3D com o QR Code perfeitamente centralizado na composição */}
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
          model="preto"
          position={[plaquePosX, plaquePosY, 0]}
          rotation={[0.04, 0.0, 0]}
          scale={plaqueScale}
          cameraZ={10.5}
          qrHighlight={qrHighlight}
          lightIntensity={1.4}
        />
      </div>

      {/* Interface HUD da Câmera: Perfeitamente Centralizada no Meio da Tela */}
      {frame >= 110 && (
        <div
          style={{
            position: 'absolute',
            top: '48%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 500,
            height: 500,
            zIndex: 15,
            opacity: hudOpacity,
            pointerEvents: 'none',
          }}
        >
          {/* 4 Cantoneiras de Foco Inteligente com Cantos Arredondados */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: 55,
              height: 55,
              borderTop: '5px solid #10b981',
              borderLeft: '5px solid #10b981',
              borderRadius: '16px 0 0 0',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: 55,
              height: 55,
              borderTop: '5px solid #10b981',
              borderRight: '5px solid #10b981',
              borderRadius: '0 16px 0 0',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: 55,
              height: 55,
              borderBottom: '5px solid #10b981',
              borderLeft: '5px solid #10b981',
              borderRadius: '0 0 0 16px',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 55,
              height: 55,
              borderBottom: '5px solid #10b981',
              borderRight: '5px solid #10b981',
              borderRadius: '0 0 16px 0',
            }}
          />

          {/* Linha Laser Animada de Leitura */}
          <div
            style={{
              position: 'absolute',
              left: '8%',
              width: '84%',
              height: 3.5,
              background: 'linear-gradient(90deg, transparent, #34d399, transparent)',
              boxShadow: '0 0 18px #10b981',
              top: `${50 + Math.sin(frame * 0.12) * 38}%`,
            }}
          />
        </div>
      )}

      {/* Pop-up do Link Identificado na Câmera (Centralizado abaixo do HUD) */}
      {frame >= 240 && (
        <div
          style={{
            position: 'absolute',
            bottom: '20%',
            left: '50%',
            transform: `translateX(-50%) scale(${linkScale * tapScale})`,
            zIndex: 20,
            opacity: linkOpacity,
            background: 'rgba(15, 23, 42, 0.95)',
            border: '2px solid #10b981',
            borderRadius: 24,
            padding: '20px 32px',
            boxShadow: '0 25px 50px rgba(0,0,0,0.8), 0 0 30px rgba(16, 185, 129, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            whiteSpace: 'nowrap',
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <Camera size={26} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 18, color: '#34d399', fontWeight: 700 }}>
              QR Code Reconhecido
            </span>
            <span style={{ fontSize: 24, color: '#ffffff', fontWeight: 800 }}>
              g.page/linkstudio/avaliar
            </span>
          </div>

          <div
            style={{
              padding: '10px 18px',
              borderRadius: 12,
              background: '#10b981',
              color: '#ffffff',
              fontSize: 20,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginLeft: 8,
            }}
          >
            Abrir <ExternalLink size={18} />
          </div>
        </div>
      )}

      {/* Rodapé Informativo */}
      <div
        style={{
          zIndex: 10,
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          padding: '18px 36px',
          borderRadius: 9999,
          backdropFilter: 'blur(12px)',
        }}
      >
        <span style={{ fontSize: 28, color: '#f8fafc', fontWeight: 600 }}>
          Basta apontar a câmera de qualquer smartphone • Simples e Rápido
        </span>
      </div>
    </div>
  );
};

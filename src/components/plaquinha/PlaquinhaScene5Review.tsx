import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { Star, CheckCircle, Send, ThumbsUp, Wifi, Signal, Lock } from 'lucide-react';

export const PlaquinhaScene5Review: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const speed = 660 / 460; // Voz enérgica ZYCQDYoXnl78dNdU6JeG (pausa ~1.23s)
  const frame = Math.round(rawFrame * speed);
  const { fps } = useVideoConfig();

  // Animação de entrada do smartphone (amplo, iluminado e moderno)
  const phoneSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const phoneScale = interpolate(phoneSpring, [0, 1], [0.90, 1.05]);
  const phoneY = interpolate(phoneSpring, [0, 1], [40, 0]);

  // Toque na 5ª estrela no frame 120
  const isTapped = frame >= 120;
  const starBounce = spring({
    frame: frame - 120,
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  // Digitação do comentário a partir do frame 200
  const fullComment = 'Atendimento impecável! Rápido, prático e excelente.';
  const typeProgress = interpolate(frame, [200, 340], [0, fullComment.length], {
    extrapolateRight: 'clamp',
  });
  const typedText = fullComment.slice(0, Math.floor(typeProgress));

  // Clique no botão Postar no frame 380
  const isSubmitted = frame >= 380;
  const submitSpring = spring({
    frame: frame - 380,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 35%, #1e293b 0%, #0b0f19 80%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '110px 50px 80px 50px',
        boxSizing: 'border-box',
      }}
    >
      <Audio
        src={staticFile('audio/plaquinha_google/cena5.mp3')}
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
            background: 'rgba(251, 191, 36, 0.15)',
            border: '1px solid rgba(251, 191, 36, 0.4)',
            color: '#fbbf24',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          <ThumbsUp size={26} color="#fbbf24" />
          Experiência do Cliente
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
          MAIS FACILIDADE PARA <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            SEUS CLIENTES AVALIAREM
          </span>
        </h1>
      </div>

      {/* Smartphone Moderno Realista Vertical (Proporção Canônica de Smartphone 19.5:9 com Chassi e Detalhes) */}
      <div
        style={{
          position: 'relative',
          zIndex: 15,
          width: 540,
          height: 1040,
          transform: `scale(${phoneScale}) translateY(${phoneY}px)`,
          borderRadius: 54,
          background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 60%, #020617 100%)',
          padding: 12,
          boxShadow: '0 45px 110px rgba(0,0,0,0.92), 0 0 70px rgba(66, 133, 244, 0.28)',
          border: '4px solid #475569',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Botão de Energia Físico (Lado Direito) */}
        <div
          style={{
            position: 'absolute',
            right: -7,
            top: 240,
            width: 4,
            height: 80,
            borderRadius: '0 3px 3px 0',
            background: '#64748b',
          }}
        />
        {/* Botões de Volume Físicos (Lado Esquerdo) */}
        <div
          style={{
            position: 'absolute',
            left: -7,
            top: 200,
            width: 4,
            height: 60,
            borderRadius: '3px 0 0 3px',
            background: '#64748b',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -7,
            top: 275,
            width: 4,
            height: 60,
            borderRadius: '3px 0 0 3px',
            background: '#64748b',
          }}
        />

        {/* Tela do Celular com Luminosidade OLED Realista */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 44,
            background: '#ffffff',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: 'inset 0 0 15px rgba(0,0,0,0.06)',
          }}
        >
          {/* Dynamic Island / Câmera Frontal */}
          <div
            style={{
              position: 'absolute',
              top: 12,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 130,
              height: 30,
              borderRadius: 20,
              background: '#000000',
              zIndex: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: 12,
            }}
          >
            {/* Lente da Câmera */}
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #1e3a8a 30%, #030712 100%)',
                boxShadow: '0 0 4px rgba(59, 130, 246, 0.4)',
              }}
            />
          </div>

          {/* Barra de Status do Sistema */}
          <div
            style={{
              height: 48,
              padding: '12px 24px 0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 25,
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: '#0f172a' }}>9:41</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Signal size={15} color="#0f172a" />
              <Wifi size={15} color="#0f172a" />
              <div
                style={{
                  width: 22,
                  height: 11,
                  borderRadius: 3,
                  border: '1.5px solid #0f172a',
                  padding: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <div style={{ width: '85%', height: '100%', background: '#10b981', borderRadius: 1.5 }} />
              </div>
            </div>
          </div>

          {/* Barra do Navegador Mobile (URL Segura do Google) */}
          <div
            style={{
              padding: '10px 18px',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                flex: 1,
                background: '#ffffff',
                borderRadius: 12,
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                border: '1px solid #cbd5e1',
                fontSize: 15,
                color: '#334155',
                fontWeight: 600,
              }}
            >
              <Lock size={13} color="#10b981" />
              <span>g.page/linkstudio/avaliar</span>
            </div>
          </div>

          {/* Conteúdo Principal da Avaliação no Google */}
          <div
            style={{
              flex: 1,
              padding: '24px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            {/* Cabeçalho do Estabelecimento */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                paddingBottom: 16,
                borderBottom: '1px solid #f1f5f9',
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  background: '#4285f4',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: 26,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(66, 133, 244, 0.3)',
                }}
              >
                G
              </div>
              <div>
                <span style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>
                  Seu Estabelecimento
                </span>
                <div style={{ fontSize: 16, color: '#64748b', fontWeight: 600 }}>
                  Google Avaliações • Perfil Oficial
                </div>
              </div>
            </div>

            {/* Usuário Avaliando */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 9999,
                  background: '#e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  color: '#334155',
                  fontSize: 20,
                }}
              >
                C
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a' }}>
                  Cliente Verificado
                </div>
                <div style={{ fontSize: 15, color: '#64748b' }}>
                  Avaliação pública voluntária
                </div>
              </div>
            </div>

            {/* 5 Estrelas Douradas em Grande Destaque */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 16,
                padding: '12px 0',
              }}
            >
              {[1, 2, 3, 4, 5].map((starNum) => {
                const isSelected = isTapped && starNum <= 5;
                const scaleAnim = isSelected ? 1 + starBounce * 0.18 : 1;
                return (
                  <div
                    key={starNum}
                    style={{
                      transform: `scale(${scaleAnim})`,
                      transition: 'transform 0.15s ease-out',
                      filter: isSelected ? 'drop-shadow(0 0 12px rgba(251, 191, 36, 0.9))' : 'none',
                    }}
                  >
                    <Star
                      size={48}
                      fill={isSelected ? '#fbbf24' : 'none'}
                      color={isSelected ? '#fbbf24' : '#cbd5e1'}
                      strokeWidth={2}
                    />
                  </div>
                );
              })}
            </div>

            {/* Caixa de Texto do Comentário Ampliada e Legível */}
            <div
              style={{
                minHeight: 110,
                borderRadius: 18,
                border: '2px solid #cbd5e1',
                padding: '18px 20px',
                fontSize: 22,
                color: '#1e293b',
                background: '#f8fafc',
                lineHeight: 1.45,
                fontWeight: 500,
              }}
            >
              {typedText}
              {frame < 340 && (
                <span style={{ opacity: Math.sin(frame * 0.25) > 0 ? 1 : 0, color: '#2563eb' }}>|</span>
              )}
            </div>

            {/* Botão de Publicar com Feedback Visual Convincente */}
            <div
              style={{
                padding: '18px 0',
                borderRadius: 16,
                background: isSubmitted ? '#10b981' : '#1a73e8',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                transform: `scale(${isSubmitted ? 1 - submitSpring * 0.04 : 1})`,
                boxShadow: isSubmitted
                  ? '0 10px 25px rgba(16, 185, 129, 0.4)'
                  : '0 10px 25px rgba(26, 115, 232, 0.35)',
              }}
            >
              {isSubmitted ? (
                <>
                  <CheckCircle size={28} /> Publicado com Sucesso!
                </>
              ) : (
                <>
                  <Send size={24} /> Publicar Avaliação
                </>
              )}
            </div>
          </div>

          {/* Barra Home Indicator na Base do Smartphone */}
          <div
            style={{
              height: 22,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#ffffff',
              paddingBottom: 4,
            }}
          >
            <div
              style={{
                width: 130,
                height: 5,
                borderRadius: 3,
                background: '#0f172a',
              }}
            />
          </div>
        </div>
      </div>

      {/* Rodapé Informativo */}
      <div
        style={{
          zIndex: 10,
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          padding: '16px 36px',
          borderRadius: 9999,
          backdropFilter: 'blur(12px)',
        }}
      >
        <span style={{ fontSize: 28, color: '#f8fafc', fontWeight: 600 }}>
          Sem burocracia • Liberdade total para o cliente opinar
        </span>
      </div>
    </div>
  );
};

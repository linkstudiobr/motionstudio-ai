import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Bot, Send, Folder, FileCode, Check, Terminal, Sparkles, Globe, Cpu, CheckCircle2 } from 'lucide-react';
import { computeIsometricCardStyle, computeDeviceSnapPhysics, simulateCodeTyping } from '../../utilities/fableLaunchTrailer';

export const Scene3Codigo: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // 1. Digitação do prompt de texto (frames 20 a 160)
  const fullPrompt = "Crie um site moderno para uma empresa, com página inicial, serviços, formulário de contato e design responsivo.";
  const promptProgress = interpolate(frame, [20, 160], [0, fullPrompt.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const typedText = fullPrompt.slice(0, Math.floor(promptProgress));
  const isTyping = frame >= 20 && frame < 160;

  // 2. Envio da mensagem (frame 175)
  const isSent = frame >= 175;
  const sendScale = spring({
    frame: frame - 175,
    fps,
    config: { damping: 10, mass: 0.4, stiffness: 200 },
  });

  // 3. IA pensando (frames 180 a 220)
  const isThinking = frame >= 180 && frame < 225;

  // 4. IA respondendo e gerando arquivos (frames 225 em diante)
  const aiReplied = frame >= 225;

  // Snapping de hardware / módulo neural aos 230 frames
  const snap = computeDeviceSnapPhysics(frame, 230, 120);

  // 5. Linhas de código sintático geradas com velocidade Fable 5.5
  const fullCodeText = `import React, { useState } from 'react';
import { Hero, Services, Contact } from './components';

export const CompanyApp: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar brand="NovaCorp AI" />
      <Hero title="Inovação Digital Sem Limites" />
      <Services gridCols={3} items={servicesList} />
      <ContactForm onSubmit={() => {}} />
    </main>
  );
};
// [OK] HOT RELOAD CONCLUÍDO EM 16ms`;

  const codeTyping = simulateCodeTyping(fullCodeText, frame, 230, 2.8);

  // Estilo isométrico 3D Fable 5.5
  const editor3D = computeIsometricCardStyle(frame, 0, 40, 8, -6);
  const chat3D = computeIsometricCardStyle(frame, 0, 40, 6, 8);

  // 6. Câmera deslizando e expandindo para o navegador (frames 650 a 780)
  const cameraPan = interpolate(frame, [650, 780], [0, 480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraZoom = interpolate(frame, [650, 780], [1, 1.45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Títulos cinéticos na tela
  const title1Opacity = interpolate(frame, [15, 35, 340, 360], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const title2Spring = spring({
    frame: frame - 370,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  return (
    <div
      style={{
        position: 'relative',
        width: 1920,
        height: 1080,
        backgroundColor: '#080B12',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      {/* TÍTULOS SUPERIORES SINCRONIZADOS */}
      <div
        style={{
          position: 'absolute',
          top: 36,
          left: 0,
          right: 0,
          zIndex: 40,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {frame < 360 ? (
          <div
            style={{
              opacity: title1Opacity,
              padding: '12px 36px',
              borderRadius: 30,
              backgroundColor: 'rgba(16, 26, 46, 0.9)',
              border: '1px solid rgba(0, 229, 255, 0.4)',
              boxShadow: '0 0 35px rgba(0, 229, 255, 0.2)',
              fontSize: 28,
              fontWeight: 800,
              color: '#F5F7FF',
            }}
          >
            VOCÊ <span style={{ color: '#00E5FF' }}>DESCREVE A IDEIA.</span>
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${Math.min(1, Math.max(0, title2Spring))})`,
              opacity: Math.min(1, Math.max(0, title2Spring)),
              padding: '12px 36px',
              borderRadius: 30,
              backgroundColor: 'rgba(54, 120, 255, 0.15)',
              border: '1px solid rgba(54, 120, 255, 0.5)',
              boxShadow: '0 0 40px rgba(54, 120, 255, 0.3)',
              fontSize: 28,
              fontWeight: 800,
              color: '#F5F7FF',
            }}
          >
            A IA <span style={{ color: '#3678FF' }}>AJUDA A CONSTRUIR.</span>
          </div>
        )}
      </div>

      {/* ÁREA PRINCIPAL DA TELA (SPLIT INTERFACE) */}
      <div
        style={{
          position: 'absolute',
          top: 110,
          left: 60,
          right: 60,
          bottom: 40,
          display: 'flex',
          gap: 24,
          transform: `translateX(-${cameraPan}px) scale(${cameraZoom})`,
          transformOrigin: '75% 50%',
        }}
      >
        {/* ===================================================================== */}
        {/* LADO ESQUERDO (42%): CONVERSA COM ASSISTENTE DE IA */}
        {/* ===================================================================== */}
        <div
          style={{
            flex: '0 0 42%',
            backgroundColor: '#0E1524',
            borderRadius: 20,
            border: '1px solid rgba(54, 120, 255, 0.25)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header da IA */}
          <div
            style={{
              padding: '16px 24px',
              backgroundColor: '#131C31',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: '#00E5FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bot size={22} color="#080B12" />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#F5F7FF' }}>Assistente de IA</div>
                <div style={{ fontSize: 12, color: '#00E5FF', fontWeight: 600 }}>Ativo · Pronto para gerar</div>
              </div>
            </div>
            <Sparkles size={20} color="#00E5FF" />
          </div>

          {/* Feed de Mensagens */}
          <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Mensagem do Usuário */}
            {isSent && (
              <div
                style={{
                  alignSelf: 'flex-end',
                  maxWidth: '88%',
                  padding: '16px 20px',
                  borderRadius: '18px 18px 4px 18px',
                  backgroundColor: '#3678FF',
                  color: '#FFFFFF',
                  fontSize: 16,
                  lineHeight: 1.45,
                  boxShadow: '0 8px 25px rgba(54, 120, 255, 0.3)',
                }}
              >
                {fullPrompt}
              </div>
            )}

            {/* Indicador de Processamento / Resposta da IA */}
            {isThinking && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '14px 20px',
                  borderRadius: '18px 18px 18px 4px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(0, 229, 255, 0.3)',
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#00E5FF',
                    transform: `scale(${1 + Math.sin(frame * 0.2) * 0.4})`,
                  }}
                />
                <span style={{ fontSize: 14, color: '#00E5FF', fontWeight: 600 }}>
                  IA estruturando componentes e páginas...
                </span>
              </div>
            )}

            {aiReplied && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  maxWidth: '92%',
                  padding: '16px 20px',
                  borderRadius: '18px 18px 18px 4px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#F5F7FF',
                  fontSize: 15,
                  lineHeight: 1.5,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#00E5FF', fontWeight: 700 }}>
                  <Check size={18} />
                  <span>Estrutura criada com sucesso!</span>
                </div>
                <div>
                  Gerei os componentes modulares: <strong>Hero.tsx</strong>, <strong>Services.tsx</strong>,{' '}
                  <strong>ContactForm.tsx</strong> com design 100% responsivo e tipografia otimizada.
                </div>
              </div>
            )}
          </div>

          {/* Campo de Input do Usuário */}
          <div
            style={{
              padding: '16px 20px',
              backgroundColor: '#10182A',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: '14px 18px',
                borderRadius: 12,
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(54, 120, 255, 0.3)',
                color: '#F5F7FF',
                fontSize: 15,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span>{isSent ? 'Descreva outra modificação...' : typedText}</span>
              {isTyping && (
                <span
                  style={{
                    display: 'inline-block',
                    width: 2,
                    height: 18,
                    backgroundColor: '#00E5FF',
                    marginLeft: 4,
                    opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                  }}
                />
              )}
            </div>

            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: '#3678FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${isSent ? Math.min(1.2, Math.max(1, sendScale)) : 1})`,
                boxShadow: isSent ? '0 0 20px #3678FF' : 'none',
              }}
            >
              <Send size={20} color="#FFFFFF" />
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* LADO DIREITO (58%): EDITOR DE CÓDIGO PROFISSIONAL & ÁRVORE DE ARQUIVOS */}
        {/* ===================================================================== */}
        <div
          style={{
            flex: '0 0 58%',
            backgroundColor: '#0A0F1D',
            borderRadius: 20,
            border: '2px solid rgba(0, 229, 255, 0.4)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(0, 229, 255, 0.2)',
            display: 'flex',
            overflow: 'hidden',
            transform: editor3D.transform,
          }}
        >
          {/* Árvore de Arquivos Lateral */}
          <div
            style={{
              width: 200,
              backgroundColor: '#070B16',
              borderRight: '1px solid rgba(255, 255, 255, 0.06)',
              padding: '16px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, color: '#64748B', letterSpacing: '0.1em' }}>EXPLORER</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#3678FF', fontSize: 13, fontWeight: 600 }}>
                <Folder size={16} />
                <span>src</span>
              </div>
              <div style={{ paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#00E5FF' }}>
                  <FileCode size={15} />
                  <span>App.tsx</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94A3B8' }}>
                  <FileCode size={15} />
                  <span>Hero.tsx</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94A3B8' }}>
                  <FileCode size={15} />
                  <span>Services.tsx</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94A3B8' }}>
                  <FileCode size={15} />
                  <span>Contact.tsx</span>
                </div>
              </div>
            </div>
          </div>

          {/* Painel do Editor de Código */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Aba do arquivo ativo */}
            <div
              style={{
                height: 44,
                backgroundColor: '#0D1322',
                borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 18,
                gap: 8,
              }}
            >
              <FileCode size={16} color="#00E5FF" />
              <span style={{ fontSize: 14, fontWeight: 600, color: '#F5F7FF' }}>App.tsx</span>
              <div
                style={{
                  marginLeft: 'auto',
                  marginRight: 18,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 12,
                  color: '#10B981',
                  fontWeight: 600,
                }}
              >
                <Globe size={14} />
                <span>Hot Reload Ativo (60 FPS)</span>
              </div>
            </div>

            {/* Linhas de Código Sintático em Digitação Procedural */}
            <div
              style={{
                flex: 1,
                padding: '20px 24px',
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                fontSize: 14,
                lineHeight: 1.6,
                color: '#38BDF8',
                whiteSpace: 'pre-wrap',
                overflow: 'hidden',
                background: 'rgba(5, 10, 20, 0.85)',
              }}
            >
              {codeTyping.visibleText}
              {codeTyping.cursorVisible && (
                <span style={{ backgroundColor: '#10B981', color: '#000', padding: '0 4px', marginLeft: '4px' }}>
                  _
                </span>
              )}
            </div>

            {/* Módulo de Deploy Inferior com Snapping de Hardware aos 230f */}
            <div
              style={{
                height: 48,
                background: snap.ledGlowScale > 0 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(15, 23, 42, 0.8)',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 20px',
                transform: `translateY(${snap.offsetPixels * 0.2}px)`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: '#F5F7FF' }}>
                <CheckCircle2 size={16} color={snap.ledGlowScale > 0 ? '#10B981' : '#38BDF8'} />
                <span>{frame >= 230 ? 'BUILD DEPLOYED IN 16ms' : 'COMPILANDO MÓDULOS DE INTERFACE...'}</span>
              </div>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: snap.ledGlowScale > 0 ? '#10B981' : '#F59E0B',
                  boxShadow: snap.ledGlowScale > 0 ? '0 0 10px #10B981' : 'none',
                }}
              />
            </div>

            {/* Barra de Status Inferior */}
            <div
              style={{
                height: 32,
                backgroundColor: '#3678FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
                fontSize: 12,
                color: '#FFFFFF',
                fontWeight: 600,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Terminal size={14} />
                <span>TypeScript · React 19 · Tailwind</span>
              </div>
              <div>Compilado em 140ms</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


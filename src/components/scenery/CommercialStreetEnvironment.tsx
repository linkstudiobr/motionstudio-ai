import React from 'react';

export type StorefrontType = 'retail' | 'barber' | 'restaurant' | 'clinic';

export interface CommercialStreetEnvironmentProps {
  storeType?: StorefrontType;
  storeName?: string;
  doorOpenProgress?: number; // 0 = fechada, 1 = totalmente aberta
  isBusy?: boolean; // Se a loja está lotada/iluminada com tráfego pago
  panX?: number; // Deslocamento horizontal contínuo da rua
  childrenInside?: React.ReactNode; // Personagens e objetos dentro da loja
  childrenOutside?: React.ReactNode; // Personagens caminhando na calçada
  style?: React.CSSProperties;
}

export const CommercialStreetEnvironment: React.FC<CommercialStreetEnvironmentProps> = ({
  storeType = 'retail',
  storeName = 'SEU ESTABELECIMENTO',
  doorOpenProgress = 0,
  isBusy = false,
  panX = 0,
  childrenInside,
  childrenOutside,
  style,
}) => {
  // Paletas de cores arquitetônicas para cada tipo de comércio
  const themes = {
    retail: {
      primary: '#D4AF37', // Dourado
      accent: '#F3C766',
      wall: '#131826',
      brick: '#1A2338',
      awning: 'repeating-linear-gradient(90deg, #D4AF37 0px, #D4AF37 35px, #8C6D2D 35px, #8C6D2D 70px)',
      signBg: '#090D17',
      signBorder: '#F3C766',
    },
    barber: {
      primary: '#EF4444', // Vermelho e azul clássico
      accent: '#38BDF8',
      wall: '#18181B',
      brick: '#27272A',
      awning: 'repeating-linear-gradient(90deg, #EF4444 0px, #EF4444 25px, #FFFFFF 25px, #FFFFFF 50px, #3B82F6 50px, #3B82F6 75px)',
      signBg: '#09090B',
      signBorder: '#EF4444',
    },
    restaurant: {
      primary: '#F97316', // Laranja gastronômico
      accent: '#FDE047',
      wall: '#1C1917',
      brick: '#292524',
      awning: 'repeating-linear-gradient(90deg, #F97316 0px, #F97316 35px, #78350F 35px, #78350F 70px)',
      signBg: '#0C0A09',
      signBorder: '#F97316',
    },
    clinic: {
      primary: '#10B981', // Verde esmeralda saúde
      accent: '#34D399',
      wall: '#0F172A',
      brick: '#1E293B',
      awning: 'repeating-linear-gradient(90deg, #10B981 0px, #10B981 35px, #064E3B 35px, #064E3B 70px)',
      signBg: '#020617',
      signBorder: '#10B981',
    },
  };

  const theme = themes[storeType];

  // Cálculo da rotação em perspectiva 3D da porta abrindo
  const doorAngle = doorOpenProgress * -75; // Abre para dentro a até 75 graus
  const doorWidth = 140;
  const doorPerspectiveWidth = doorWidth * Math.cos((doorAngle * Math.PI) / 180);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#05070B',
        ...style,
      }}
    >
      {/* Contêiner da rua com suporte a Pan lateral */}
      <div
        style={{
          position: 'absolute',
          width: 3240, // 3 telas de largura para suportar câmera panorâmica contínua
          height: '100%',
          left: panX,
          top: 0,
        }}
      >
        {/* ========================================================================= */}
        {/* 1. CÉU URBANO E FUNDO DISTANTE (0 a 450px)                                */}
        {/* ========================================================================= */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 480,
            background: 'linear-gradient(180deg, #030407 0%, #0B101D 70%, #161F33 100%)',
          }}
        >
          {/* Silhueta distante de prédios e edifícios da cidade */}
          <svg
            width="100%"
            height="180"
            viewBox="0 0 3240 180"
            style={{ position: 'absolute', bottom: 0, opacity: 0.35 }}
          >
            {Array.from({ length: 30 }).map((_, i) => {
              const bx = i * 110;
              const bw = 85 + (i % 4) * 15;
              const bh = 60 + (i % 7) * 16;
              return (
                <rect
                  key={i}
                  x={bx}
                  y={180 - bh}
                  width={bw}
                  height={bh}
                  fill="#0E1626"
                />
              );
            })}
          </svg>
        </div>

        {/* ========================================================================= */}
        {/* 2. FACHADA DO EDIFÍCIO (Segundo Andar & Molduras) (400 a 720px)            */}
        {/* ========================================================================= */}
        <div
          style={{
            position: 'absolute',
            top: 360,
            left: 0,
            right: 0,
            height: 380,
            background: theme.wall,
            backgroundImage: `
              radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.05) 0%, transparent 70%),
              linear-gradient(to right, ${theme.brick} 2px, transparent 2px),
              linear-gradient(to bottom, ${theme.brick} 2px, transparent 2px)
            `,
            backgroundSize: '100% 100%, 80px 40px, 80px 40px',
            borderBottom: '8px solid #000000',
          }}
        >
          {/* Janelas do segundo andar com iluminação interna e persianas */}
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 120 + i * 500,
                top: 60,
                width: 140,
                height: 180,
                borderRadius: '20px 20px 4px 4px',
                background: '#070A10',
                border: '6px solid #1E293B',
                boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.8)',
                overflow: 'hidden',
              }}
            >
              {/* Luz sutil amarelada da janela */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(243, 199, 102, 0.25) 0%, transparent 80%)',
                }}
              />
              {/* Divisórias da janela */}
              <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 4, background: '#1E293B' }} />
              <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 4, background: '#1E293B' }} />
            </div>
          ))}

          {/* Letreiro Comercial Luminoso Gigante */}
          <div
            style={{
              position: 'absolute',
              bottom: 25,
              left: 60,
              width: 960,
              height: 110,
              borderRadius: 24,
              background: theme.signBg,
              border: `3px solid ${theme.signBorder}`,
              boxShadow: isBusy
                ? `0 0 50px ${theme.primary}, inset 0 0 30px rgba(212, 175, 55, 0.3)`
                : '0 10px 30px rgba(0, 0, 0, 0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 30px',
              transition: 'box-shadow 0.4s ease',
            }}
          >
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: storeName.length > 20 ? '2.8rem' : storeName.length > 15 ? '3.1rem' : '3.6rem',
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                textAlign: 'center',
                textShadow: isBusy
                  ? `0 0 25px ${theme.accent}, 0 2px 4px rgba(0,0,0,0.8)`
                  : 'none',
              }}
            >
              {storeName}
            </span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. FACHADA TÉRREA: VITRINE, TOLDO & INTERIOR DA LOJA (720 a 1300px)       */}
        {/* ========================================================================= */}
        <div
          style={{
            position: 'absolute',
            top: 740,
            left: 0,
            right: 0,
            height: 560,
            background: '#090D15',
          }}
        >
          {/* Toldo Ilustrado Tridimensional com Listras */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 40,
              width: 1000,
              height: 80,
              background: theme.awning,
              borderRadius: '0 0 16px 16px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.7)',
              borderBottom: '5px solid rgba(0, 0, 0, 0.4)',
              zIndex: 30,
            }}
          />

          {/* Abertura da Fachada (Vitrine de Vidro e Porta) */}
          <div
            style={{
              position: 'absolute',
              top: 75,
              left: 60,
              width: 960,
              height: 485,
              background: '#070B12',
              border: '6px solid #1A2338',
              borderRadius: 8,
              boxShadow: 'inset 0 0 60px rgba(0, 0, 0, 0.9)',
              display: 'flex',
              overflow: 'hidden',
            }}
          >
            {/* INTERIOR DA LOJA VISÍVEL (Iluminação Quente e Prateleiras) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: isBusy
                  ? 'radial-gradient(circle at 60% 40%, rgba(243, 199, 102, 0.28) 0%, #070B14 85%)'
                  : 'radial-gradient(circle at 60% 40%, rgba(148, 163, 184, 0.08) 0%, #05070C 90%)',
              }}
            >
              {/* Parede dos fundos da loja com prateleiras e produtos ilustrados */}
              <div style={{ position: 'absolute', left: 40, top: 40, right: 40, height: 260 }}>
                {[0, 90, 180].map((shelfY, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      position: 'absolute',
                      top: shelfY,
                      left: 0,
                      right: 0,
                      height: 8,
                      background: '#1F293D',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.6)',
                    }}
                  >
                    {/* Produtos organizados nas prateleiras */}
                    <div style={{ display: 'flex', gap: 18, position: 'absolute', bottom: 8, left: 20 }}>
                      {Array.from({ length: 12 }).map((_, pIdx) => (
                        <div
                          key={pIdx}
                          style={{
                            width: 24 + (pIdx % 3) * 6,
                            height: 42 + (pIdx % 4) * 8,
                            borderRadius: 4,
                            background: isBusy
                              ? (pIdx % 2 === 0 ? theme.primary : '#38BDF8')
                              : '#334155',
                            opacity: isBusy ? 0.9 : 0.4,
                            boxShadow: isBusy ? '0 0 10px rgba(212, 175, 55, 0.3)' : 'none',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Balcão de Vendas com Caixa Registradora */}
              <div
                style={{
                  position: 'absolute',
                  left: 320,
                  top: 240,
                  width: 380,
                  height: 180,
                  background: 'linear-gradient(180deg, #1A2338 0%, #0E1524 100%)',
                  borderRadius: '12px 12px 0 0',
                  border: '4px solid #2B3A58',
                  boxShadow: '0 -10px 30px rgba(0, 0, 0, 0.8)',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  padding: '16px 30px',
                  zIndex: 10,
                }}
              >
                {/* Caixa Registradora no Balcão */}
                <div
                  style={{
                    width: 70,
                    height: 55,
                    borderRadius: 6,
                    background: '#090D17',
                    border: '3px solid #D4AF37',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                  }}
                >
                  <div style={{ width: 44, height: 12, background: '#10B981', borderRadius: 2 }} />
                  <div style={{ width: 34, height: 6, background: '#334155', borderRadius: 1 }} />
                </div>
              </div>

              {/* Renderização de Personagens Dentro da Loja (Owner, Clientes) */}
              {childrenInside}
            </div>

            {/* Divisória da Fachada: Vitrine de Vidro à Direita */}
            <div
              style={{
                position: 'absolute',
                left: 200,
                top: 0,
                right: 0,
                bottom: 0,
                borderLeft: '8px solid #1A2338',
                pointerEvents: 'none',
              }}
            >
              {/* Reflexo luminoso diagonal de vidro da vitrine */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, transparent 40%, rgba(255, 255, 255, 0.05) 50%, transparent 70%)',
                }}
              />
            </div>

            {/* PORTA DE ENTRADA QUE ABRE FISICAMENTE (0 a 200px da Fachada) */}
            <div
              style={{
                position: 'absolute',
                left: 20,
                top: 0,
                width: 170,
                bottom: 0,
                perspective: 600,
              }}
            >
              {/* Folha da Porta com Rotação 3D nas dobradiças à esquerda */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: doorWidth,
                  height: '100%',
                  background: 'rgba(26, 35, 56, 0.85)',
                  border: '6px solid #D4AF37',
                  borderRadius: '4px 4px 0 0',
                  transformOrigin: 'left center',
                  transform: `rotateY(${doorAngle}deg)`,
                  boxShadow: '5px 0 25px rgba(0, 0, 0, 0.7)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '24px 12px',
                  zIndex: 20,
                }}
              >
                {/* Vidro da porta */}
                <div
                  style={{
                    width: '85%',
                    height: '65%',
                    borderRadius: 4,
                    background: 'rgba(56, 189, 248, 0.12)',
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                  }}
                />
                {/* Maçaneta Dourada */}
                <div
                  style={{
                    alignSelf: 'flex-end',
                    marginRight: 10,
                    width: 12,
                    height: 36,
                    borderRadius: 6,
                    background: '#F3C766',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.5)',
                  }}
                />
                {/* Placa Puxe / Aberto */}
                <div
                  style={{
                    padding: '4px 12px',
                    borderRadius: 4,
                    background: '#D4AF37',
                    color: '#050508',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '1.0rem',
                    fontWeight: 900,
                  }}
                >
                  ABERTO
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. CALÇADA LARGA EM PERSPECTIVA (1300 a 1660px)                          */}
        {/* ========================================================================= */}
        <div
          style={{
            position: 'absolute',
            top: 1300,
            left: 0,
            right: 0,
            height: 360,
            background: '#151A24',
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 2px, transparent 2px)
            `,
            backgroundSize: '140px 90px',
            borderTop: '6px solid #000000',
            borderBottom: '12px solid #334155', // Meio-fio / Guia da calçada
            boxShadow: 'inset 0 10px 40px rgba(0, 0, 0, 0.6)',
          }}
        >
          {/* Poste de Iluminação Pública na Calçada */}
          <div
            style={{
              position: 'absolute',
              left: 880,
              top: -380,
              width: 18,
              height: 480,
              background: '#2B354A',
              borderRadius: '6px 6px 0 0',
              zIndex: 35,
            }}
          >
            {/* Cúpula do poste e luminária */}
            <div
              style={{
                position: 'absolute',
                top: -20,
                left: -25,
                width: 68,
                height: 30,
                borderRadius: '20px 20px 0 0',
                background: '#1A2232',
                border: '3px solid #475569',
              }}
            />
            {/* Lâmpada brilhando */}
            <div
              style={{
                position: 'absolute',
                top: 8,
                left: -15,
                width: 48,
                height: 24,
                borderRadius: '0 0 16px 16px',
                background: '#FDE047',
                boxShadow: '0 15px 60px rgba(253, 224, 71, 0.65), 0 0 100px rgba(253, 224, 71, 0.4)',
              }}
            />
            {/* Cone de luz volumétrico sobre a calçada */}
            <div
              style={{
                position: 'absolute',
                top: 32,
                left: -180,
                width: 380,
                height: 440,
                background: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                backgroundImage: 'linear-gradient(180deg, rgba(253, 224, 71, 0.18) 0%, transparent 85%)',
                clipPath: 'polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Renderização dos Personagens Caminhando na Calçada */}
          {childrenOutside}
        </div>

        {/* ========================================================================= */}
        {/* 5. ASFALTO DA RUA URBANA (1660 a 1920px)                                  */}
        {/* ========================================================================= */}
        <div
          style={{
            position: 'absolute',
            top: 1660,
            left: 0,
            right: 0,
            bottom: 0,
            background: '#0B0D13',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {/* Faixas pontilhadas da pista da rua */}
          <div
            style={{
              width: '100%',
              height: 12,
              backgroundImage: 'repeating-linear-gradient(90deg, #FDE047 0px, #FDE047 80px, transparent 80px, transparent 160px)',
              opacity: 0.75,
            }}
          />
        </div>
      </div>
    </div>
  );
};

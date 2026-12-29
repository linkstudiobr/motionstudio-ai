import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Calendar, Users, DollarSign, Database, Key, Server, CheckCircle2, TrendingUp, Clock, MousePointer, Shield } from 'lucide-react';

export const Scene5SistemaCompleto: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // 1. Entrada dos módulos e dashboard (frames 0 a 80)
  const dashboardScale = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  // 2. Animação dos contadores de KPI
  const appointmentsCount = Math.floor(interpolate(frame, [40, 240], [128, 142], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));
  const revenueCount = Math.floor(interpolate(frame, [260, 440], [74200, 84920], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));
  const clientsCount = Math.floor(interpolate(frame, [180, 320], [890, 948], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));

  // 3. Novo agendamento inserido no calendário (frame 220)
  const newAppointmentSpring = spring({
    frame: frame - 220,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 150 },
  });

  // 4. Cursor interagindo com o calendário (frames 180 a 250)
  const cursorX = interpolate(frame, [160, 215], [900, 680], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [160, 215], [600, 480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isClicking = frame >= 215 && frame < 260;

  // 5. Linhas de gráfico dinâmico (frames 100 a 600)
  const chartDraw = interpolate(frame, [60, 280], [1000, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 6. Títulos cinéticos por batida
  const title1Opacity = interpolate(frame, [20, 40, 160, 180], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title2Opacity = interpolate(frame, [180, 200, 300, 320], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title3Opacity = interpolate(frame, [320, 340, 440, 460], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title4Spring = spring({
    frame: frame - 470,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // Transição para a próxima cena (frames 720 a 780): gráfico se alinha e estica em linhas horizontais
  const timelineTransition = interpolate(frame, [720, 780], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
          top: 32,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {frame < 180 && (
          <div
            style={{
              opacity: title1Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(16, 26, 46, 0.9)',
              border: '1px solid rgba(0, 229, 255, 0.4)',
              fontSize: 26,
              fontWeight: 800,
              color: '#00E5FF',
            }}
          >
            AGENDAMENTOS.
          </div>
        )}
        {frame >= 180 && frame < 320 && (
          <div
            style={{
              opacity: title2Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(54, 120, 255, 0.2)',
              border: '1px solid rgba(54, 120, 255, 0.5)',
              fontSize: 26,
              fontWeight: 800,
              color: '#3678FF',
            }}
          >
            CLIENTES.
          </div>
        )}
        {frame >= 320 && frame < 470 && (
          <div
            style={{
              opacity: title3Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(152, 103, 255, 0.2)',
              border: '1px solid rgba(152, 103, 255, 0.5)',
              fontSize: 26,
              fontWeight: 800,
              color: '#9867FF',
            }}
          >
            FINANCEIRO.
          </div>
        )}
        {frame >= 470 && (
          <div
            style={{
              transform: `scale(${Math.min(1, Math.max(0, title4Spring))})`,
              padding: '12px 40px',
              borderRadius: 30,
              backgroundColor: 'rgba(0, 229, 255, 0.15)',
              border: '1px solid rgba(0, 229, 255, 0.5)',
              boxShadow: '0 0 40px rgba(0, 229, 255, 0.3)',
              fontSize: 26,
              fontWeight: 800,
              color: '#F5F7FF',
            }}
          >
            SISTEMAS QUE <span style={{ color: '#00E5FF' }}>RESOLVEM PROBLEMAS REAIS.</span>
          </div>
        )}
      </div>

      {/* ÁREA CENTRAL DO PAINEL SAAS */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          right: 60,
          bottom: 40,
          display: 'flex',
          gap: 28,
          transform: `scale(${dashboardScale})`,
          opacity: 1 - timelineTransition * 0.4,
        }}
      >
        {/* ===================================================================== */}
        {/* COLUNA ESQUERDA: INFRAESTRUTURA & MÓDULOS DE IA (DATABASE, AUTH, API) */}
        {/* ===================================================================== */}
        <div
          style={{
            width: 260,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, color: '#64748B', letterSpacing: '0.1em' }}>ARQUITETURA DO SISTEMA</div>

          {[
            { name: 'Banco de Dados', sub: 'PostgreSQL · Prisma', icon: <Database size={20} color="#00E5FF" />, color: '#00E5FF' },
            { name: 'Autenticação', sub: 'OAuth 2.0 · JWT', icon: <Key size={20} color="#3678FF" />, color: '#3678FF' },
            { name: 'Integrações & API', sub: 'Webhooks · REST', icon: <Server size={20} color="#9867FF" />, color: '#9867FF' },
            { name: 'Regras de Negócio', sub: 'Cálculo Automático', icon: <Shield size={20} color="#10B981" />, color: '#10B981' },
          ].map((mod, idx) => (
            <div
              key={`mod-${idx}`}
              style={{
                padding: '16px 18px',
                borderRadius: 16,
                backgroundColor: 'rgba(16, 26, 46, 0.8)',
                border: `1.5px solid ${mod.color}44`,
                boxShadow: `0 8px 24px rgba(0, 0, 0, 0.4), 0 0 15px ${mod.color}22`,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: `${mod.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {mod.icon}
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#F5F7FF' }}>{mod.name}</div>
                <div style={{ fontSize: 12, color: '#94A3B8' }}>{mod.sub}</div>
              </div>
            </div>
          ))}

          {/* Badge de status */}
          <div
            style={{
              marginTop: 'auto',
              padding: '12px 16px',
              borderRadius: 12,
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 13,
              color: '#10B981',
              fontWeight: 700,
            }}
          >
            <CheckCircle2 size={18} />
            <span>Regras Validadas 100%</span>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* DASHBOARD PRINCIPAL (KPIS + CALENDÁRIO + GRÁFICO DINÂMICO) */}
        {/* ===================================================================== */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0D1424',
            borderRadius: 22,
            border: '1.5px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 25px 70px rgba(0, 0, 0, 0.7)',
            display: 'flex',
            flexDirection: 'column',
            padding: 30,
            gap: 24,
            overflow: 'hidden',
          }}
        >
          {/* Linha de KPIs Superiores */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {/* KPI 1: Agendamentos */}
            <div
              style={{
                padding: '20px 24px',
                borderRadius: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(0, 229, 255, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#94A3B8' }}>Agendamentos Hoje</span>
                <Calendar size={18} color="#00E5FF" />
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#00E5FF' }}>+{appointmentsCount}</div>
              <div style={{ fontSize: 12, color: '#10B981', fontWeight: 700 }}>+18% em relação a ontem</div>
            </div>

            {/* KPI 2: Clientes Ativos */}
            <div
              style={{
                padding: '20px 24px',
                borderRadius: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(54, 120, 255, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#94A3B8' }}>Base de Clientes</span>
                <Users size={18} color="#3678FF" />
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#F5F7FF' }}>{clientsCount}</div>
              <div style={{ fontSize: 12, color: '#3678FF', fontWeight: 700 }}>Atendimento contínuo</div>
            </div>

            {/* KPI 3: Faturamento */}
            <div
              style={{
                padding: '20px 24px',
                borderRadius: 16,
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(152, 103, 255, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#94A3B8' }}>Receita Gerada</span>
                <DollarSign size={18} color="#9867FF" />
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#9867FF' }}>
                R$ {revenueCount.toLocaleString('pt-BR')}
              </div>
              <div style={{ fontSize: 12, color: '#10B981', fontWeight: 700 }}>Margem operacional alta</div>
            </div>
          </div>

          {/* Área Inferior: Calendário de Agendamentos (Esq) + Gráfico Financeiro em Tempo Real (Dir) */}
          <div style={{ display: 'flex', gap: 24, flex: 1 }}>
            {/* Calendário Interativo */}
            <div
              style={{
                flex: '0 0 50%',
                backgroundColor: '#090E1A',
                borderRadius: 16,
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#F5F7FF' }}>Grade de Horários</span>
                <span style={{ fontSize: 13, color: '#00E5FF', fontWeight: 600 }}>Hoje · Tempo Real</span>
              </div>

              {/* Lista de Slots de Agendamento */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { time: '09:00', client: 'Beatriz Almeida', service: 'Consultoria Estratégica', status: 'Confirmado' },
                  { time: '11:30', client: 'Carlos Mendonça', service: 'Desenvolvimento Web', status: 'Confirmado' },
                  { time: '14:00', client: 'Eduarda Silveira', service: 'Planejamento Digital', status: 'Em andamento' },
                ].map((slot, idx) => (
                  <div
                    key={`slot-${idx}`}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Clock size={16} color="#00E5FF" />
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#00E5FF' }}>{slot.time}</span>
                      <span style={{ fontSize: 14, color: '#F5F7FF' }}>{slot.client}</span>
                    </div>
                    <span style={{ fontSize: 12, color: '#10B981', fontWeight: 700 }}>{slot.status}</span>
                  </div>
                ))}

                {/* NOVO SLOT AGENDADO PELA IA / INTERATIVO */}
                {frame >= 220 && (
                  <div
                    style={{
                      padding: '12px 16px',
                      borderRadius: 10,
                      backgroundColor: 'rgba(0, 229, 255, 0.12)',
                      border: '1.5px solid #00E5FF',
                      boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transform: `scale(${Math.min(1, Math.max(0, newAppointmentSpring))})`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Clock size={16} color="#00E5FF" />
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#00E5FF' }}>16:30</span>
                      <span style={{ fontSize: 14, color: '#FFFFFF', fontWeight: 700 }}>Novo Cliente (Via IA)</span>
                    </div>
                    <span style={{ fontSize: 12, color: '#00E5FF', fontWeight: 800 }}>Confirmado Agora</span>
                  </div>
                )}
              </div>
            </div>

            {/* Gráfico Dinâmico SVG */}
            <div
              style={{
                flex: '0 0 50%',
                backgroundColor: '#090E1A',
                borderRadius: 16,
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#F5F7FF' }}>Evolução de Atendimentos</span>
                <TrendingUp size={18} color="#10B981" />
              </div>

              {/* Traçado do Gráfico SVG */}
              <div style={{ flex: 1, position: 'relative' }}>
                <svg width="100%" height="100%" viewBox="0 0 450 160" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#3678FF" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 20 130 Q 90 90 150 110 T 280 60 T 430 25 L 430 160 L 20 160 Z"
                    fill="url(#chartGradient)"
                  />
                  <path
                    d="M 20 130 Q 90 90 150 110 T 280 60 T 430 25"
                    fill="none"
                    stroke="#00E5FF"
                    strokeWidth="3.5"
                    strokeDasharray="1000"
                    strokeDashoffset={chartDraw}
                  />
                  <circle cx="430" cy="25" r="5" fill="#00E5FF" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cursor virtual interagindo */}
      {frame >= 160 && frame < 270 && (
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            zIndex: 90,
            pointerEvents: 'none',
            transform: isClicking ? 'scale(0.85)' : 'scale(1)',
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.6))',
          }}
        >
          <MousePointer size={34} color="#00E5FF" fill="#00E5FF" />
        </div>
      )}
    </div>
  );
};


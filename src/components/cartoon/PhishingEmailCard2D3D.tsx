/**
 * PhishingEmailCard2D3D.tsx — Card de E-mail Suspeito em Perspectiva 2.5D
 * MotionStudio AI — Módulo de Cibersegurança & Animação
 *
 * Exibe o e-mail malicioso com dissecação holográfica:
 * 1. Cabeçalho falso com urgência apelativa ("URGENTE: Conta Bloqueada")
 * 2. Remetente falso dissecado com scanner laser (banco-seguro192837.xyz)
 * 3. Link malicioso com aviso de risco
 * 4. Anexo falso (fatura_bloqueada.pdf.exe) com bloqueio
 *
 * 100% livre de emojis Unicode (apenas Lucide Icons).
 */

import React from 'react';
import { interpolate } from 'remotion';
import {
  Mail,
  AlertTriangle,
  ShieldAlert,
  ExternalLink,
  FileWarning,
  Eye,
  XCircle,
  HelpCircle,
  Clock,
  Scan,
} from 'lucide-react';

interface PhishingEmailCard2D3DProps {
  frame: number;
  highlightSender?: boolean;
  highlightLink?: boolean;
  highlightAttachment?: boolean;
  isDissected?: boolean;
  scale?: number;
  style?: React.CSSProperties;
}

export const PhishingEmailCard2D3D: React.FC<PhishingEmailCard2D3DProps> = ({
  frame,
  highlightSender = false,
  highlightLink = false,
  highlightAttachment = false,
  isDissected = false,
  scale = 1.0,
  style,
}) => {
  // Flutuação holográfica suave
  const hoverY = Math.sin(frame * 0.08) * 6;
  const hoverRotY = -6 + Math.sin(frame * 0.05) * 3;
  const hoverRotX = 4 + Math.cos(frame * 0.06) * 2;

  // Scanner laser que passa pelo remetente falso
  const laserY = (frame * 3) % 180;

  // Afastamento das camadas quando dissecado (efeito 2.5D explodido)
  const layerOffsetZ = isDissected ? 50 : 0;
  const layerOffsetY = isDissected ? -25 : 0;

  return (
    <div
      style={{
        position: 'relative',
        width: 680 * scale,
        perspective: '1400px',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {/* CARD PRINCIPAL EM PERSPECTIVA 2.5D */}
      <div
        style={{
          width: '100%',
          backgroundColor: 'rgba(18, 14, 28, 0.94)',
          borderRadius: 24,
          border: '2px solid rgba(239, 68, 68, 0.45)',
          boxShadow: '0 25px 60px -15px rgba(239, 68, 68, 0.25), 0 0 40px rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(16px)',
          overflow: 'hidden',
          transform: `translateY(${hoverY}px) rotateY(${hoverRotY}deg) rotateX(${hoverRotX}deg)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        {/* BARRA SUPERIOR DE ALERTA DE PHISHING */}
        <div
          style={{
            backgroundColor: '#ef4444',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '1.25rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShieldAlert size={26} color="#ffffff" />
            <span>ALERTA DE SEGURANÇA · E-MAIL SUSPEITO</span>
          </div>
          <div
            style={{
              backgroundColor: 'rgba(0,0,0,0.3)',
              padding: '4px 12px',
              borderRadius: 12,
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <Clock size={16} />
            <span>URGÊNCIA FALSA</span>
          </div>
        </div>

        {/* CORPO DO E-MAIL */}
        <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* 1. SEÇÃO DE CABEÇALHO & REMETENTE */}
          <div
            style={{
              backgroundColor: highlightSender ? 'rgba(239, 68, 68, 0.15)' : 'rgba(255, 255, 255, 0.04)',
              border: highlightSender ? '2px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 16,
              padding: '16px 20px',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              transform: highlightSender ? `translateZ(${layerOffsetZ}px) translateY(${layerOffsetY}px)` : 'none',
            }}
          >
            {/* Feixe do Laser Scanner quando em destaque */}
            {highlightSender && (
              <div
                style={{
                  position: 'absolute',
                  top: laserY,
                  left: 0,
                  right: 0,
                  height: 3,
                  backgroundColor: '#ef4444',
                  boxShadow: '0 0 14px 4px #ef4444',
                }}
              />
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#94a3b8', fontSize: '0.95rem', fontWeight: 600 }}>De:</span>
              <span
                style={{
                  color: '#f87171',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  backgroundColor: 'rgba(239, 68, 68, 0.2)',
                  padding: '2px 8px',
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <XCircle size={14} /> DOMÍNIO FALSO DETECTADO
              </span>
            </div>

            <div style={{ fontSize: '1.2rem', color: '#f8fafc', fontWeight: 700, marginBottom: 4 }}>
              Banco Central do Brasil &lt;suporte@banco-seguro192837.xyz&gt;
            </div>

            <div style={{ fontSize: '0.95rem', color: '#ef4444', fontWeight: 600 }}>
              Destinatário real não confere com o domínio oficial (@bcb.gov.br)
            </div>
          </div>

          {/* 2. ASSUNTO ALARMISTA */}
          <div
            style={{
              fontSize: '1.45rem',
              fontWeight: 800,
              color: '#fca5a5',
              lineHeight: 1.3,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <AlertTriangle size={28} color="#ef4444" style={{ flexShrink: 0 }} />
            <span>URGENTE: Sua conta e chaves PIX serão canceladas em 2 horas!</span>
          </div>

          {/* 3. TEXTO PERSUASIVO */}
          <div style={{ fontSize: '1.05rem', color: '#cbd5e1', lineHeight: 1.5 }}>
            Identificamos uma suposta irregularidade cadastral. Para evitar o bloqueio imediato e aplicação de multa, confirme seus dados no botão abaixo:
          </div>

          {/* 4. BOTÃO PERIGOSO COM LINK DE PHISHING */}
          <div
            style={{
              backgroundColor: highlightLink ? 'rgba(239, 68, 68, 0.25)' : 'rgba(239, 68, 68, 0.1)',
              border: highlightLink ? '2px dashed #ef4444' : '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: 16,
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              transform: highlightLink ? `translateZ(${layerOffsetZ + 20}px)` : 'none',
            }}
          >
            <div
              style={{
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '1.15rem',
                padding: '12px 32px',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: '0 8px 20px rgba(220, 38, 38, 0.4)',
              }}
            >
              <span>CLIQUE AQUI PARA REGULARIZAR</span>
              <ExternalLink size={20} />
            </div>

            <div
              style={{
                fontSize: '0.85rem',
                color: '#fca5a5',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 600,
              }}
            >
              <Eye size={14} /> Link real oculta destino perigoso: http://phishing-rouba-dados.cc/login
            </div>
          </div>

          {/* 5. ANEXO MALICIOSO DISFARÇADO */}
          <div
            style={{
              backgroundColor: highlightAttachment ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.03)',
              border: highlightAttachment ? '2px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 14,
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <FileWarning size={28} color="#ef4444" />
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#f8fafc' }}>
                  comprovante_bloqueio.pdf.exe
                </div>
                <div style={{ fontSize: '0.85rem', color: '#ef4444', fontWeight: 600 }}>
                  Extensão executável disfarçada de documento
                </div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                color: '#f87171',
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: '0.85rem',
                fontWeight: 800,
              }}
            >
              BLOQUEADO
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


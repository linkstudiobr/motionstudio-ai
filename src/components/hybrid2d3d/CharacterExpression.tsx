import React from 'react';
import { CharacterExpressionProps } from './types';

export const CharacterExpression: React.FC<CharacterExpressionProps> = ({
  eyes = 'normal',
  mouth = 'neutral',
  sweatDrop = false,
  eyebrowsAngle = 0,
  blush = false,
}) => {
  return (
    <g id="character-face-features">
      {/* Blush suave nas bochechas */}
      {blush && (
        <g id="blush-cheeks">
          <ellipse cx="65" cy="115" rx="14" ry="7" fill="#f48fb1" opacity={0.45} />
          <ellipse cx="135" cy="115" rx="14" ry="7" fill="#f48fb1" opacity={0.45} />
        </g>
      )}

      {/* Sobrancelhas expressivas com ângulo */}
      <g id="eyebrows">
        {/* Sobrancelha Esquerda */}
        <path
          d="M 52 82 Q 68 76 84 82"
          fill="none"
          stroke="#1c1514"
          strokeWidth="5"
          strokeLinecap="round"
          style={{
            transformOrigin: '68px 80px',
            transform: `rotate(${eyebrowsAngle}deg)`,
          }}
        />
        {/* Sobrancelha Direita */}
        <path
          d="M 116 82 Q 132 76 148 82"
          fill="none"
          stroke="#1c1514"
          strokeWidth="5"
          strokeLinecap="round"
          style={{
            transformOrigin: '132px 80px',
            transform: `rotate(${-eyebrowsAngle}deg)`,
          }}
        />
      </g>

      {/* Olhos renderizados por tipo de expressão */}
      <g id="eyes">
        {eyes === 'blink' ? (
          <>
            <path d="M 56 100 Q 70 106 84 100" fill="none" stroke="#1c1514" strokeWidth="5" strokeLinecap="round" />
            <path d="M 116 100 Q 130 106 144 100" fill="none" stroke="#1c1514" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : eyes === 'squint' ? (
          <>
            <path d="M 58 100 Q 70 95 82 100" fill="none" stroke="#1c1514" strokeWidth="5" strokeLinecap="round" />
            <path d="M 118 100 Q 130 95 142 100" fill="none" stroke="#1c1514" strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* Esclerótica (Branco dos olhos) */}
            <ellipse
              cx="70"
              cy="98"
              rx={eyes === 'wide' ? 15 : 12}
              ry={eyes === 'wide' ? 16 : 13}
              fill="#ffffff"
              stroke="#1c1514"
              strokeWidth="4"
            />
            <ellipse
              cx="130"
              cy="98"
              rx={eyes === 'wide' ? 15 : 12}
              ry={eyes === 'wide' ? 16 : 13}
              fill="#ffffff"
              stroke="#1c1514"
              strokeWidth="4"
            />

            {/* Pupilas e Brilho direcionais */}
            {(() => {
              let pupilDx = 0;
              let pupilDy = 0;
              if (eyes === 'looking-left') pupilDx = -5;
              if (eyes === 'looking-right') pupilDx = 5;
              if (eyes === 'looking-down') pupilDy = 5;
              if (eyes === 'worried') {
                pupilDx = 0;
                pupilDy = 2;
              }

              return (
                <>
                  {/* Pupila Esquerda */}
                  <circle cx={70 + pupilDx} cy={98 + pupilDy} r="6" fill="#1c1514" />
                  <circle cx={68 + pupilDx} cy={96 + pupilDy} r="2" fill="#ffffff" />

                  {/* Pupila Direita */}
                  <circle cx={130 + pupilDx} cy={98 + pupilDy} r="6" fill="#1c1514" />
                  <circle cx={128 + pupilDx} cy={96 + pupilDy} r="2" fill="#ffffff" />
                </>
              );
            })()}
          </>
        )}
      </g>

      {/* Nariz sutil estilizado */}
      <path
        d="M 98 102 L 95 114 L 102 114"
        fill="none"
        stroke="#1c1514"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Boca expressiva */}
      <g id="mouth">
        {mouth === 'neutral' && (
          <path d="M 88 132 Q 100 134 112 132" fill="none" stroke="#1c1514" strokeWidth="4.5" strokeLinecap="round" />
        )}
        {mouth === 'smile' && (
          <path d="M 86 130 Q 100 144 114 130" fill="none" stroke="#1c1514" strokeWidth="4.5" strokeLinecap="round" />
        )}
        {mouth === 'worried' && (
          <path d="M 88 136 Q 100 126 112 136" fill="none" stroke="#1c1514" strokeWidth="4.5" strokeLinecap="round" />
        )}
        {mouth === 'wavy' && (
          <path d="M 84 133 Q 92 129 98 133 T 112 133" fill="none" stroke="#1c1514" strokeWidth="4.5" strokeLinecap="round" />
        )}
        {mouth === 'gasp' && (
          <ellipse cx="100" cy="134" rx="7" ry="9" fill="#1c1514" />
        )}
        {mouth === 'open' && (
          <path
            d="M 86 128 Q 100 126 114 128 Q 112 144 100 144 Q 88 144 86 128 Z"
            fill="#801515"
            stroke="#1c1514"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        )}
        {mouth === 'talking' && (
          <path
            d="M 88 128 Q 100 125 112 128 Q 110 138 100 138 Q 90 138 88 128 Z"
            fill="#801515"
            stroke="#1c1514"
            strokeWidth="4"
          />
        )}
      </g>

      {/* Gota de suor (tensão / ansiedade cômica clássica do estilo) */}
      {sweatDrop && (
        <path
          d="M 44 85 C 44 80 48 70 50 66 C 52 70 56 80 56 85 C 56 89 53 92 50 92 C 47 92 44 89 44 85 Z"
          fill="#4fc3f7"
          stroke="#0288d1"
          strokeWidth="2.5"
        />
      )}
    </g>
  );
};


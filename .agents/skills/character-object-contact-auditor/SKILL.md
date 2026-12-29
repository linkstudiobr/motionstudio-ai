---
name: character-object-contact-auditor
description: Audita detalhadamente todos os contatos físicos entre personagens, objetos e cenários (mãos segurando ferramentas, pessoas sentadas em assentos, pés tocando o solo, sem penetração geométrica indevida).
---

# Character Object Contact Auditor

Garante a integridade física de todos os pontos de contato entre personagens e o ambiente.

## 1. Regras de Contato Físico
- **Contato com o Solo (Grounding):**
  - A base dos calçados deve coincidir exatamente com a superfície física do chão/calçada.
  - Sombra de contato (elipse com blur) deve estar sob os pés.
- **Pessoas Sentadas em Cadeiras/Sofás:**
  - O quadril e a base do tronco devem estar acomodados exatamente sobre o estofado do assento.
  - O tronco deve estar apoiado no encosto, com as pernas flexionadas descendo para o apoio de pés ou para o piso.
  - ZERO flutuação no ar acima da cadeira e ZERO penetração abaixo da almofada.
- **Mãos e Ferramentas:**
  - Ferramentas (tesouras, pentes, copos, canetas, bandejas) devem ter os cabos e pegadores contidos no interior da palma da mão ou entre os dedos.
  - Zero ferramentas flutuando no ar a centímetros das mãos.


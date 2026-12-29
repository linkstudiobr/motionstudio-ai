---
name: master-reference-and-dimension-registry
description: Registro central de referências, dimensões canônicas, proporções antropométricas corporais, especificações de mobiliário e tolerâncias de escala para todos os personagens, objetos e cenários no MotionStudio AI.
---

# Master Reference and Dimension Registry

## 1. Visão Geral
Esta skill atua como a **Fonte Única da Verdade (Single Source of Truth - SSOT)** para todas as dimensões, proporções corporais e escalas nominais em produções audiovisuais do MotionStudio AI.

Todos os auditores de qualidade, anatomia e continuidade consultam este registro antes de aprovar qualquer composição ou renderização.

## 2. Especificações Canônicas Registradas

### 2.1 Personagens (`characters`)
- **CartoonBarber**:
  - Dimensão Base: 200 × 420 px
  - Escala Padrão: `1.35` (Faixa permitida: `[1.30, 1.40]`)
  - Ponto de Ancoragem: `{ x: 0.5, y: 1.0 }` (solo)
  - Proporções: Cabeça (22%), Tronco (28%), Pernas (50%)
  - Ferramentas Acopladas: Tesoura na mão direita, Pente fino na mão esquerda, Relógio dourado no antebraço
- **CartoonClient**:
  - Dimensão Base: 160 × 400 px
  - Escala Padrão: `1.25` (Faixa permitida: `[1.20, 1.35]`)
- **Pedestres e Secundários**:
  - Escala Padrão: `1.20` a `1.25`

### 2.2 Mobiliário (`furniture`)
- **BarberChair (Cadeira Clássica de Barbeiro)**:
  - Dimensão Base: 320 × 440 px
  - Escala Padrão: `1.35` (Faixa permitida: `[1.30, 1.40]`)
  - Razão com Barbeiro: `~1.05` (assento ergonômico)
- **WaitingSofa (Sofá Chesterfield)**:
  - Dimensão Base: 400 × 320 px
  - Escala Padrão: `1.0`
- **WoodenCounter (Bancada de Madeira Maciça)**:
  - Dimensão Base: 1080 × 325 px (nível do tampo coincide com a cintura do barbeiro)

### 2.3 Ferramentas e Utensílios (`tools`)
- **Tesoura de Corte**: Ancorada na mão direita (`scale 1.0`, comprimento 32px)
- **Pente Profissional**: Ancorado na mão esquerda (`scale 1.0`, comprimento 36px)
- **Smartphone**: Ancorado na palma das mãos (`scale 1.0`, dimensões 18 × 30 px)

## 3. Como Executar a Validação
```bash
node scripts/master-reference-registry.js
```


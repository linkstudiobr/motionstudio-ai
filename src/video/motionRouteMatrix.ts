export type MotionRouteDecision = {
  sceneType: string;
  recommendedRoute: 'rig-2d-ou-parallax' | 'wan22-i2v-local' | 'wan22-i2v-colab';
  reason: string;
};

/**
 * Matriz de decisão de movimento por tipo de cena (Hardware: RX 7600 8GB + Colab L4/A100)
 */
export const MOTION_ROUTE_MATRIX: MotionRouteDecision[] = [
  {
    sceneType: 'fala-personagem (curta narrado)',
    recommendedRoute: 'rig-2d-ou-parallax',
    reason: 'Exige lip-sync preciso no frame (Rhubarb) + legenda cinética; parallax 2.5D + atlas facial entrega 60fps em segundos sem custo de GPU.',
  },
  {
    sceneType: 'acao-cinematografica-curta (1-3s)',
    recommendedRoute: 'wan22-i2v-local',
    reason: 'Wan2.2 TI2V-5B GGUF (480x832) + upscale na RX 7600 para planos sem fala com movimento orgânico de câmera/cabelo.',
  },
  {
    sceneType: 'acao-complexa-lote (multi-cenas)',
    recommendedRoute: 'wan22-i2v-colab',
    reason: 'Wan2.2 14B no Google Colab A100/L4 evita gargalo de 16GB RAM local e entrega lotes em paralelo.',
  },
  {
    sceneType: 'anuncio / oferta / cta / infografico / logo-reveal',
    recommendedRoute: 'rig-2d-ou-parallax',
    reason: 'Tipografia cinética, marca e QR code exigem precisão vetorial determinística (0 artefatos de IA).',
  },
];


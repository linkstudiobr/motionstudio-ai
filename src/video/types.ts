import type { FormatId, PlatformId } from '../formats/safeZones';

export type ProjectType =
  | 'curta-narrado'
  | 'anuncio'
  | 'institucional'
  | 'explainer'
  | 'logo-reveal'
  | 'social';

export type SceneType =
  | 'fala-personagem'
  | 'produto'
  | 'oferta'
  | 'texto-cinetico'
  | 'infografico'
  | 'depoimento'
  | 'cta'
  | 'assinatura-marca';

export type ProductionRoute =
  | 'ai_video_colab'
  | 'ai_video_local'
  | 'rig_2d'
  | 'static_motion'
  | 'rig-2d'
  | 'rig-3d'
  | 'ia-i2v'
  | 'hibrida';

export interface SceneCharacterPlacement {
  characterId: string;
  posicao: 'esquerda' | 'centro' | 'direita';
  acao: string;
  expressao: string;
}

export interface SceneSpeech {
  texto: string;
  characterId?: string;
  audio_arquivo?: string | null;
  duracao_audio_segundos?: number;
  visemas_arquivo?: string | null;
  legenda_arquivo?: string | null;
}

export interface SceneMetric {
  label: string;
  valor: string;
  unidade?: string;
}

export interface SceneContent {
  titulo?: string;
  subtitulo?: string;
  destaque?: string;
  preco_original?: string;
  preco_promocional?: string;
  desconto_badge?: string;
  prazo?: string;
  linhas?: string[];
  metricas?: SceneMetric[];
  autor?: string;
  nota_estrelas?: number;
  usar_brand_kit?: boolean;
  qr_code?: boolean;
  imagem?: string;
}

export interface VideoScene {
  id: string;
  tipo: SceneType;
  rota_producao?: ProductionRoute;
  video_arquivo?: string | null;
  cache_hash?: string;
  duracao_segundos?: number;
  respiro_segundos?: number;
  cenario?: string;
  fala?: SceneSpeech;
  personagens?: SceneCharacterPlacement[];
  conteudo?: SceneContent;
  camera: {
    plano: 'close' | 'medio' | 'aberto';
    movimento: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'shake' | 'fixo';
  };
  efeitos?: {
    particulas?: boolean;
    glow?: boolean;
    texto_impacto?: string | null;
  };
  transicao_entrada: 'corte' | 'fade' | 'slide' | 'wipe' | 'zoom';
}

export interface VideoDocument {
  id: string;
  titulo: string;
  tipo: ProjectType;
  brandId: string;
  styleId: string;
  formato: FormatId;
  plataforma?: PlatformId;
  fps: 60;
  elenco: string[];
  voz_narrador?: string;
  audio?: {
    trilha?: {
      caminho: string;
      origem: string;
      licenca: string;
      volume?: number;
      ducking_db?: number;
    } | null;
    loudness_alvo_lufs?: number;
  };
  cenas: VideoScene[];
}

export function getSceneDurationSeconds(scene: VideoScene): number {
  if (scene.tipo === 'fala-personagem' && scene.fala) {
    const base =
      scene.fala.duracao_audio_segundos ??
      Math.max(1.8, Math.round((scene.fala.texto.split(/\s+/).length / 2.6) * 10) / 10);
    const respiro = scene.respiro_segundos ?? 0.35;
    return base + respiro;
  }
  return scene.duracao_segundos ?? 3.0;
}

export function getSceneDurationFrames(scene: VideoScene, fps = 60): number {
  return Math.max(15, Math.round(getSceneDurationSeconds(scene) * fps));
}

export function getTotalDurationFrames(doc: VideoDocument): number {
  return doc.cenas.reduce((sum, cena) => sum + getSceneDurationFrames(cena, doc.fps || 60), 0);
}


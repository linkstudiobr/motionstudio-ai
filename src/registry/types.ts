export interface CharacterFaceProportions {
  eyeY: number;
  mouthY: number;
  browY: number;
  width: number;
}

export interface CharacterProportions {
  hip: number;
  knee: number;
  ankle: number;
  chest: number;
  neck: number;
  head: number;
  shoulderX: number;
  face: CharacterFaceProportions;
}

export interface CharacterPalette {
  pele: string;
  cabelo: string;
  primaria: string;
  secundaria: string;
  detalhe?: string;
  calcado: string;
  contorno: string;
}

export interface CharacterModelRef {
  glb_3d: string | null;
  rig_json?: string | null;
  metadata_json?: string | null;
  rig_23_ossos: true;
  componente_2d?: string;
  preview_png?: string | null;
}

export interface CharacterFacialAtlas {
  grade: string;
  olhos_png: string | null;
  boca_png: string | null;
  celulas_olhos: string[];
  celulas_boca: string[];
}

export interface CharacterVoiceRef {
  engine: 'voicestudio';
  idioma: string;
  perfil: string;
  profile_id?: number | null;
  design_prompt?: string;
}

export interface CharacterSheet {
  id: string;
  nome: string;
  papel?: string;
  familia_estilo?: 'pixal-v3' | 'cartoon-pintado' | 'flat-chibi' | 'poster-limitado';
  rota_animacao?: 'rig-3d' | 'rig-2d' | 'ia-i2v' | 'hibrida';
  descricao: string;
  altura_m: number;
  proporcoes: CharacterProportions;
  paleta: CharacterPalette;
  figurino: string;
  cabelo: string;
  acessorios: string[];
  modelo: CharacterModelRef;
  atlas_facial: CharacterFacialAtlas;
  expressoes_disponiveis: string[];
  animacoes_disponiveis: string[];
  cenarios_compativeis: string[];
  voz_vinculada: CharacterVoiceRef;
}

export interface BrandKit {
  id: string;
  nome: string;
  padrao: boolean;
  slogan: string;
  logo: {
    caminho: string;
    fundo_recomendado: string;
  };
  cores: {
    primaria: string;
    secundaria: string;
    destaque: string;
    fundo: string;
    superficie: string;
    texto: string;
    neutro: string;
  };
  fontes: {
    titulo: string;
    corpo: string;
    destaque: string;
  };
  tom_de_voz: string;
  contato: {
    whatsapp: string;
    endereco: string;
    horario: string;
    instagram: string;
    site: string;
  };
  assinatura_padrao: {
    texto_cta: string;
    duracao_segundos: number;
    animacao: string;
  };
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  placeholders: string[];
}

export interface VisualStylePreset {
  id: string;
  nome: string;
  descricao: string;
  paleta: {
    fundo: string;
    superficie: string;
    primaria: string;
    secundaria: string;
    destaque: string;
    texto: string;
    sombra: string;
  };
  contorno: {
    ativo: boolean;
    espessura_px: number;
    cor: string;
    cel_shading_faixas: number;
  };
  fundo: {
    tipo: 'solido' | 'gradiente' | 'textura-papel' | 'cenario-ilustrado';
    tratamento: string;
    gradiente_cores?: string[];
  };
  legenda: {
    fonte: string;
    tamanho_px: number;
    cor: string;
    cor_destaque: string;
    contorno_cor: string;
    contorno_px: number;
    posicao: 'inferior' | 'centro-inferior' | 'topo';
    animacao_entrada: 'pop-palavra' | 'slide-up' | 'fade-scale' | 'impacto';
  };
  pos_processamento: {
    grao: number;
    vinheta: number;
    glow: number;
  };
  camera_padrao: {
    zoom_inicial: number;
    zoom_final: number;
    pan_x: number;
    pan_y: number;
    easing: 'ease-out' | 'ease-in-out' | 'spring' | 'linear';
  };
}


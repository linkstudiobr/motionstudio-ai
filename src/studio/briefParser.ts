import type { FormatId } from '../formats/safeZones';
import type { VideoDocument, VideoScene } from '../video/types';

export interface BriefInput {
  prompt: string;
  titulo?: string;
  brandId?: string;
  styleId?: string;
  formato?: FormatId;
  elenco?: string[];
}

export function generateVideoFromBrief(input: BriefInput): VideoDocument {
  const text = input.prompt.trim();
  const lower = text.toLowerCase();

  const isAd =
    /an[uú]ncio|promo[çc][aã]o|oferta|desconto|whatsapp|agendamento|servi[çc]o|produto|loja|estabelecimento/.test(
      lower
    );
  const formato: FormatId =
    input.formato ||
    (/16:9|youtube|horizontal|site/.test(lower)
      ? '16:9'
      : /1:1|quadrado/.test(lower)
        ? '1:1'
        : /4:5/.test(lower)
          ? '4:5'
          : '9:16');

  const idBase = (input.titulo || text.slice(0, 28))
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'novo-projeto';

  if (isAd) {
    const hasWhatsapp = /whatsapp|zap/.test(lower);
    const cenas: VideoScene[] = [
      {
        id: 'cena-1-gancho',
        tipo: 'texto-cinetico',
        duracao_segundos: 3.0,
        conteudo: {
          linhas: ['ATENÇÃO', 'OPORTUNIDADE EXCLUSIVA'],
          subtitulo: input.titulo || text.slice(0, 60),
        },
        camera: { plano: 'close', movimento: 'zoom-in' },
        efeitos: { glow: true, texto_impacto: 'GANCHO' },
        transicao_entrada: 'fade',
      },
      {
        id: 'cena-2-oferta',
        tipo: 'oferta',
        duracao_segundos: 4.5,
        conteudo: {
          titulo: 'Condição Especial do Estabelecimento',
          desconto_badge: 'PROMOÇÃO',
          preco_original: 'PREENCHER',
          preco_promocional: 'PREENCHER',
          prazo: 'PREENCHER',
        },
        camera: { plano: 'medio', movimento: 'zoom-out' },
        transicao_entrada: 'slide',
      },
      {
        id: 'cena-3-cta',
        tipo: 'cta',
        duracao_segundos: 4.5,
        conteudo: {
          titulo: hasWhatsapp ? 'Fale agora no WhatsApp' : 'Garanta o seu agora',
          usar_brand_kit: true,
          qr_code: true,
        },
        camera: { plano: 'medio', movimento: 'zoom-in' },
        transicao_entrada: 'zoom',
      },
      {
        id: 'cena-4-assinatura',
        tipo: 'assinatura-marca',
        duracao_segundos: 3.0,
        conteudo: { usar_brand_kit: true },
        camera: { plano: 'aberto', movimento: 'fixo' },
        transicao_entrada: 'fade',
      },
    ];

    return {
      id: `${idBase}-${Date.now().toString().slice(-4)}`,
      titulo: input.titulo || 'Novo Anúncio Comercial',
      tipo: 'anuncio',
      brandId: input.brandId || 'linkstudio',
      styleId: input.styleId || 'editorial-comercial',
      formato,
      plataforma: formato === '16:9' ? 'youtube' : formato === '9:16' ? 'instagram-reels' : 'meta-feed',
      fps: 60,
      elenco: input.elenco || [],
      cenas,
    };
  }

  // Story / Narrated Short: split by sentences
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);

  const cast = input.elenco && input.elenco.length > 0 ? input.elenco : ['elena', 'teo'];
  const cenas: VideoScene[] = (sentences.length > 0 ? sentences : [text]).slice(0, 8).map((sentence, idx) => {
    const charId = cast[idx % cast.length];
    return {
      id: `cena-${idx + 1}-fala`,
      tipo: 'fala-personagem',
      rota_producao: 'hibrida',
      cenario: idx % 2 === 0 ? 'bairro' : 'praca',
      respiro_segundos: 0.35,
      fala: {
        texto: sentence,
        characterId: charId,
      },
      personagens: [
        {
          characterId: charId,
          posicao: 'centro',
          acao: idx === 0 ? 'wave' : 'talk',
          expressao: idx === 0 ? 'surprised' : 'happy',
        },
      ],
      camera: {
        plano: idx % 2 === 0 ? 'medio' : 'close',
        movimento: idx % 2 === 0 ? 'zoom-in' : 'pan-right',
      },
      transicao_entrada: idx === 0 ? 'fade' : 'slide',
    };
  });

  cenas.push({
    id: `cena-${cenas.length + 1}-assinatura`,
    tipo: 'assinatura-marca',
    duracao_segundos: 2.5,
    conteudo: { usar_brand_kit: true },
    camera: { plano: 'aberto', movimento: 'fixo' },
    transicao_entrada: 'fade',
  });

  return {
    id: `${idBase}-${Date.now().toString().slice(-4)}`,
    titulo: input.titulo || 'Novo Curta Narrado',
    tipo: 'curta-narrado',
    brandId: input.brandId || 'linkstudio',
    styleId: input.styleId || 'cartoon-pintado',
    formato,
    plataforma: formato === '16:9' ? 'youtube' : 'instagram-reels',
    fps: 60,
    elenco: cast,
    voz_narrador: 'Narrator',
    cenas,
  };
}


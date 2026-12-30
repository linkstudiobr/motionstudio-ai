import React from 'react';
import { Composition } from 'remotion';
import { MentorIAComposition } from './compositions/MentorIA/MentorIAComposition';
import { PoderCriarIA } from './compositions/PoderCriarIA';
import { DemoShowcase } from './compositions/DemoShowcase';
import { VerticalReel } from './compositions/VerticalReel';
import { SquarePromo } from './compositions/SquarePromo';
import { SchoolSecurityReel } from './compositions/SchoolSecurityReel';
import { ProceduralMotionReel } from './compositions/ProceduralMotionReel';
import { TallyStudioReel } from './compositions/TallyStudioReel';
import { SupernovaVibeReel } from './compositions/SupernovaVibeReel';
import { LinkStudioPromoReel } from './compositions/LinkStudioPromoReel';
import { TrafegoPagoReel } from './compositions/TrafegoPagoReel';
import { CharacterMotionLab } from './compositions/CharacterMotionLab';
import { MotionStudioAcceptanceReel } from './compositions/MotionStudioAcceptanceReel';
import { SecurePasswordCartoonReel } from './compositions/SecurePasswordCartoonReel';
import { AILaunchAd } from './compositions/AILaunchAd';
import { ShowcaseNewCapabilities } from './compositions/ShowcaseNewCapabilities';
import { TechCore3D } from './components/three/TechCore3D';
import { LinkStudioFilmComposition } from './projects/LinkStudioFilm/LinkStudioFilmComposition';
import { ComoCriarVideosIAComposition } from './projects/ComoCriarVideosIA/ComoCriarVideosIAComposition';
import { Hybrid2D3DReferenceDemo } from './compositions/Hybrid2D3DReferenceDemo';
import { RafaSegurancaDigital } from './compositions/RafaSegurancaDigital';
import { PlaquinhaGoogleLinkStudio } from './compositions/PlaquinhaGoogleLinkStudio';
import { RegistryPreviewSheet } from './compositions/RegistryPreviewSheet';
import { FormatStylePreview } from './compositions/FormatStylePreview';
import { StoryReel } from './compositions/StoryReel';
import {
  Biblia2DVisualSheet,
  Consistencia6CenasSheet,
  TesteAtuacaoClip,
} from './compositions/Biblia2DShowcase';
import {
  Entrega8BConsistencia6Cenas,
  Entrega8BCenaCompleta12s,
} from './compositions/Entrega8BShowcase';
import { getTotalDurationFrames, type VideoDocument } from './video/types';
import exemploVampiraDoc from '../projects/exemplo-vampira/video.json';
import exemploAnuncioDoc from '../projects/exemplo-anuncio/video.json';
import elenaAtuacao8CDoc from '../projects/elena-atuacao-8c/video.json';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* MASTER ACADÊMICO: MENTOR IA — EDUCAÇÃO PERSONALIZADA, INCLUSIVA E RESPONSÁVEL (10min, 60 FPS, 16:9 Horizontal, 1920x1080) */}
      <Composition
        id="MentorIA"
        component={MentorIAComposition}
        durationInFrames={37938}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      {/* 0. NOVO MASTER PUBLICITÁRIO: PLAQUINHAS INTELIGENTES GOOGLE LINKSTUDIO (50.25s, 60 FPS, 9:16 Vertical, 3015 frames) */}
      <Composition
        id="PlaquinhaGoogleLinkStudio"
        component={PlaquinhaGoogleLinkStudio}
        durationInFrames={3015}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* 0.0 NOVO MASTER: SEGURANÇA DIGITAL COM RAFA (60s, 60 FPS, 9:16 Vertical, 3600 frames) */}
      <Composition
        id="RafaSegurancaDigital"
        component={RafaSegurancaDigital}
        durationInFrames={3600}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* Demonstração Hybrid 2D/3D — Reprodução Fiel da Referência (9:16 Vertical, 30 FPS, 180 frames) */}
      <Composition
        id="Hybrid2D3DReferenceDemo"
        component={Hybrid2D3DReferenceDemo}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* NOVO: Master Film — DO ZERO À IMAGINAÇÃO: COMO CRIAR VÍDEOS COM IA (90s, 30 FPS, 16:9 Horizontal, 2700 frames) */}
      <Composition
        id="ComoCriarVideosIA"
        component={ComoCriarVideosIAComposition}
        durationInFrames={2700}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      {/* Curta-Metragem Publicitário LinkStudio (60s, 30 FPS, 9:16 Vertical, 1800 frames) */}
      <Composition
        id="LinkStudioFilm"
        component={LinkStudioFilmComposition}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* Showcase Master: Novas Capacidades (75s, 60 FPS, 9:16 Vertical, 4500 frames) */}
      <Composition
        id="ShowcaseNewCapabilities"
        component={ShowcaseNewCapabilities}
        durationInFrames={4500}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* 0.000000 Fable 5.5 AI Launch Film (20s, 60 FPS, 9:16 Vertical, 1200 frames) */}
      <Composition
        id="AILaunchAd"
        component={AILaunchAd}
        durationInFrames={1200}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* 0.00000 O PODER DE CRIAR COM INTELIGÊNCIA ARTIFICIAL (90s, 60 FPS, 16:9 Horizontal, 5400 frames) */}
      <Composition
        id="PoderCriarIA"
        component={PoderCriarIA}
        durationInFrames={5400}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
      {/* 0.0000 Cartoon Motion Design: Senhas Seguras (45s, 60 FPS, 9:16 Vertical, 2700 frames) */}
      <Composition
        id="SecurePasswordCartoonReel"
        component={SecurePasswordCartoonReel}
        durationInFrames={2700}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 0.000 Laboratório de Movimento 2D & Testes de Qualidade (25s, 60 FPS, 1500 frames) */}
      <Composition
        id="CharacterMotionLab"
        component={CharacterMotionLab}
        durationInFrames={1500}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* 0.00 Teste de Aceitação MotionStudio Master (20s, 60 FPS, 9:16 Vertical, 1200 frames) */}
      <Composition
        id="MotionStudioAcceptanceReel"
        component={MotionStudioAcceptanceReel}
        durationInFrames={1200}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 0.0 Tráfego Pago Reel (1 minuto, 60 FPS, 9:16 Vertical, 3600 frames) */}
      <Composition
        id="TrafegoPagoReel"
        component={TrafegoPagoReel}
        durationInFrames={3600}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 0. LinkStudio Promo Master: 9:16 Vertical, 60 FPS, 124.62s (7477 frames), Áudio Original Completo */}
      <Composition
        id="LinkStudioPromoReel"
        component={LinkStudioPromoReel}
        durationInFrames={7477}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 0.1 Supernova Vibe Reel (Estilo referencia00.mp4 / Supernova Studio: 9:16 Vertical, 60 FPS, 18s) */}
      <Composition
        id="SupernovaVibeReel"
        component={SupernovaVibeReel}
        durationInFrames={1080}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      {/* 1. Composição Principal: DemoShowcase Master (16:9 Full HD, 15 segundos) */}
      <Composition
        id="DemoShowcase"
        component={DemoShowcase}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      {/* 2. Procedural Motion Reel (Estilo Referências: 9:16 Vertical, 15 segundos) */}
      <Composition
        id="ProceduralMotionReel"
        component={ProceduralMotionReel}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 3. Tally Studio Reel (Estilo Video 5 / Showreel 60 FPS com Tipografia Editorial e SaaS Cards) */}
      <Composition
        id="TallyStudioReel"
        component={TallyStudioReel}
        durationInFrames={900}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 3. Vídeo Vertical: Segurança de Rede nas Escolas (9:16 Reels/Shorts, 15 segundos) */}
      <Composition
        id="SchoolSecurityReel"
        component={SchoolSecurityReel}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 3. Formato Vertical Base para Reels / Shorts (9:16) */}
      <Composition
        id="VerticalReel"
        component={VerticalReel}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 4. Formato Quadrado para Feeds (1:1) */}
      <Composition
        id="SquarePromo"
        component={SquarePromo}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{}}
      />

      {/* 5. Composição Isolada de Teste 3D */}
      <Composition
        id="ThreeCorePreview"
        component={TechCore3D}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          color: '#00f2fe',
          wireframeColor: '#ff007f',
          speed: 1.0,
          scale: 1.0,
        }}
      />

      {/* 6. Folha de Preview da Fase 1: 5 Personagens Canônicos + Brand Kit LinkStudio */}
      <Composition
        id="RegistryPreviewSheet"
        component={RegistryPreviewSheet}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />

      {/* 7. Provas Visuais da Fase 2: Mesma Cena em 4 Formatos e 4 Estilos com Safe Zone Overlay */}
      <Composition
        id="FormatStyle-9-16-Cartoon"
        component={FormatStylePreview}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{ formatId: '9:16', platformId: 'instagram-reels', styleId: 'cartoon-pintado', showSafeZoneOverlay: true }}
      />
      <Composition
        id="FormatStyle-4-5-Editorial"
        component={FormatStylePreview}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1350}
        defaultProps={{ formatId: '4:5', platformId: 'meta-feed', styleId: 'editorial-comercial', showSafeZoneOverlay: true }}
      />
      <Composition
        id="FormatStyle-1-1-Poster"
        component={FormatStylePreview}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1080}
        defaultProps={{ formatId: '1:1', platformId: 'meta-feed', styleId: 'poster-limitado', showSafeZoneOverlay: true }}
      />
      <Composition
        id="FormatStyle-16-9-FlatChibi"
        component={FormatStylePreview}
        durationInFrames={1}
        fps={60}
        width={1920}
        height={1080}
        defaultProps={{ formatId: '16:9', platformId: 'youtube', styleId: 'flat-chibi', showSafeZoneOverlay: true }}
      />

      {/* 8. Fase 3: Composição Genérica StoryReel (2 Exemplos Declarativos JSON) */}
      <Composition
        id="StoryReel-ExemploVampira"
        component={StoryReel as unknown as React.ComponentType<Record<string, unknown>>}
        durationInFrames={getTotalDurationFrames(exemploVampiraDoc as VideoDocument)}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{ document: exemploVampiraDoc as VideoDocument }}
      />
      <Composition
        id="StoryReel-ExemploAnuncio15s"
        component={StoryReel as unknown as React.ComponentType<Record<string, unknown>>}
        durationInFrames={getTotalDurationFrames(exemploAnuncioDoc as VideoDocument)}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{ document: exemploAnuncioDoc as VideoDocument }}
      />

      {/* 9. Fase 5: Bíblias Visuais 2D, Teste de Consistência e Teste de Atuação */}
      <Composition
        id="Biblia2D-CartoonPintado"
        component={Biblia2DVisualSheet}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{ familyId: 'cartoon-pintado' }}
      />
      <Composition
        id="Biblia2D-FlatChibi"
        component={Biblia2DVisualSheet}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{ familyId: 'flat-chibi' }}
      />
      <Composition
        id="Biblia2D-PosterLimitado"
        component={Biblia2DVisualSheet}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{ familyId: 'poster-limitado' }}
      />
      <Composition
        id="Biblia2D-Consistencia6Cenas"
        component={Consistencia6CenasSheet}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="Biblia2D-TesteAtuacao"
        component={TesteAtuacaoClip}
        durationInFrames={360}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="Entrega8B-Consistencia6Cenas"
        component={Entrega8BConsistencia6Cenas}
        durationInFrames={1}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="Entrega8B-CenaCompleta12s"
        component={Entrega8BCenaCompleta12s}
        durationInFrames={720}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
      <Composition
        id="StoryReel-ElenaAtuacao8C"
        component={StoryReel as unknown as React.ComponentType<Record<string, unknown>>}
        durationInFrames={getTotalDurationFrames(elenaAtuacao8CDoc as VideoDocument)}
        fps={60}
        width={1080}
        height={1920}
        defaultProps={{ document: elenaAtuacao8CDoc as VideoDocument }}
      />
    </>
  );
};



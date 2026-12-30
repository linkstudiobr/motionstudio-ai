import React, { useEffect, useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import {
  Film,
  Users,
  Palette,
  FolderPlus,
  Rocket,
  Play,
  Pause,
  Undo2,
  Save,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Activity,
  Layers,
} from 'lucide-react';
import { StoryReel } from '../src/compositions/StoryReel';
import { FORMAT_SPECS, type FormatId } from '../src/formats/safeZones';
import { BRAND_REGISTRY, CHARACTER_REGISTRY, STYLE_REGISTRY } from '../src/registry/loader';
import type { BrandKit, CharacterSheet, VisualStylePreset } from '../src/registry/types';
import { getSceneDurationSeconds, getTotalDurationFrames, type VideoDocument, type VideoScene } from '../src/video/types';
import { generateVideoFromBrief } from '../src/studio/briefParser';
import { proposeTextPatch, type TextPatchProposal } from '../src/studio/textPatchEngine';
import {
  EXPORT_PRESETS,
  checkAdComplianceAndGateF,
  generateCampaignVariations,
} from '../src/studio/campaignEngine';

import exemploVampiraDoc from '../projects/exemplo-vampira/video.json';
import exemploAnuncioDoc from '../projects/exemplo-anuncio/video.json';
import tplPromo from '../templates/promocao-relampago.json';
import tplDepo from '../templates/depoimento-5-estrelas.json';
import tplServico from '../templates/novo-servico.json';
import tplLogo from '../templates/logo-reveal.json';
import tplCurta from '../templates/curta-narrado.json';

type TabId = 'editor' | 'personagens' | 'marcas' | 'projetos' | 'campanha';

const INITIAL_PROJECTS: VideoDocument[] = [
  exemploVampiraDoc as VideoDocument,
  exemploAnuncioDoc as VideoDocument,
];

const INITIAL_TEMPLATES: VideoDocument[] = [
  tplPromo as VideoDocument,
  tplDepo as VideoDocument,
  tplServico as VideoDocument,
  tplLogo as VideoDocument,
  tplCurta as VideoDocument,
];

const PIPELINE_STAGES = [
  'Aguardando Colab / Fila',
  'Gerando Movimento (I2V)',
  'Aplicando Lip-Sync (MuseTalk)',
  'Ampliando (Upscale)',
  'Importado no Studio',
  'Montagem & Legenda',
  'Aprovado / Render Final',
];

export const App: React.FC = () => {
  const [tab, setTab] = useState<TabId>('editor');
  const [projects, setProjects] = useState<VideoDocument[]>(INITIAL_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>(INITIAL_PROJECTS[0].id);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState<number>(0);

  const [characters, setCharacters] = useState<Record<string, CharacterSheet>>(CHARACTER_REGISTRY);
  const [brands, setBrands] = useState<Record<string, BrandKit>>(BRAND_REGISTRY);
  const [styles] = useState<Record<string, VisualStylePreset>>(STYLE_REGISTRY);

  // History / Undo
  const [history, setHistory] = useState<VideoDocument[]>([]);
  // Text command + Diff
  const [textCommand, setTextCommand] = useState<string>('');
  const [proposal, setProposal] = useState<TextPatchProposal | null>(null);

  // Brief input
  const [briefText, setBriefText] = useState<string>('');
  const [briefTitle, setBriefTitle] = useState<string>('');

  // New Character form
  const [newCharName, setNewCharName] = useState<string>('');
  const [newCharRole, setNewCharRole] = useState<string>('');
  const [newCharColor, setNewCharColor] = useState<string>('#3b82f6');

  // Live Activity Panel
  const [pipelineStageIdx, setPipelineStageIdx] = useState<number>(4);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [activityLog, setActivityLog] = useState<string[]>([
    'Projeto carregado no editor declarativo (JSON).',
    'Pronto para edição manual, pedido em texto ou exportação.',
  ]);
  const [renderStatus, setRenderStatus] = useState<{ status: string; progress: number; output?: string } | null>(null);

  const activeDoc = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || projects[0],
    [projects, activeProjectId]
  );
  const activeBrand = brands[activeDoc.brandId] || Object.values(brands)[0];
  const activeScene: VideoScene | undefined = activeDoc.cenas[selectedSceneIdx] || activeDoc.cenas[0];
  const formatSpec = FORMAT_SPECS[activeDoc.formato] || FORMAT_SPECS['9:16'];
  const totalFrames = Math.max(60, getTotalDurationFrames(activeDoc));

  const compliance = useMemo(
    () => checkAdComplianceAndGateF(activeDoc, activeBrand),
    [activeDoc, activeBrand]
  );

  const variations = useMemo(
    () => generateCampaignVariations(activeDoc),
    [activeDoc]
  );

  // Sync with local API server if running
  useEffect(() => {
    fetch('/api/state')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.projects) && data.projects.length > 0) setProjects(data.projects);
        if (Array.isArray(data.brands) && data.brands.length > 0) {
          const map: Record<string, BrandKit> = {};
          data.brands.forEach((b: BrandKit) => (map[b.id] = b));
          setBrands(map);
        }
        if (Array.isArray(data.characters) && data.characters.length > 0) {
          const map: Record<string, CharacterSheet> = {};
          data.characters.forEach((c: CharacterSheet) => (map[c.id] = c));
          setCharacters(map);
        }
      })
      .catch(() => {});
  }, []);

  function pushLog(msg: string) {
    setActivityLog((prev) => [`[${new Date().toLocaleTimeString('pt-BR')}] ${msg}`, ...prev].slice(0, 30));
  }

  function updateActiveDoc(nextDoc: VideoDocument, logMsg: string) {
    setHistory((h) => [activeDoc, ...h].slice(0, 20));
    setProjects((prev) => prev.map((p) => (p.id === activeDoc.id ? nextDoc : p)));
    pushLog(logMsg);
    fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nextDoc),
    }).catch(() => {});
  }

  function handleUndo() {
    if (history.length === 0) return;
    const [previous, ...rest] = history;
    setHistory(rest);
    setProjects((prev) => prev.map((p) => (p.id === activeDoc.id ? previous : p)));
    pushLog('Desfeita última alteração.');
  }

  function handleProposePatch() {
    if (!textCommand.trim()) return;
    const prop = proposeTextPatch(activeDoc, textCommand, activeScene?.id);
    setProposal(prop);
  }

  function handleApplyPatch() {
    if (!proposal || !proposal.valid) return;
    const summary = proposal.diffs.map((d) => d.resumo).join('; ');
    updateActiveDoc(proposal.patchedDocument, `Pedido em texto aplicado: ${summary}`);
    setProposal(null);
    setTextCommand('');
  }

  function handleCreateFromBrief() {
    if (!briefText.trim()) return;
    const newDoc = generateVideoFromBrief({
      prompt: briefText,
      titulo: briefTitle || undefined,
      brandId: activeBrand.id,
    });
    setProjects((prev) => [newDoc, ...prev]);
    setActiveProjectId(newDoc.id);
    setSelectedSceneIdx(0);
    setTab('editor');
    setPipelineStageIdx(2);
    pushLog(`Novo projeto "${newDoc.titulo}" gerado a partir de brief (${newDoc.cenas.length} cenas).`);
    fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newDoc),
    }).catch(() => {});
  }

  function handleUseTemplate(tpl: VideoDocument) {
    const cloned: VideoDocument = {
      ...JSON.parse(JSON.stringify(tpl)),
      id: `${tpl.id}-${Date.now().toString().slice(-4)}`,
      brandId: activeBrand.id,
    };
    setProjects((prev) => [cloned, ...prev]);
    setActiveProjectId(cloned.id);
    setSelectedSceneIdx(0);
    setTab('editor');
    pushLog(`Projeto criado a partir do template "${tpl.titulo}".`);
  }

  function handleSaveBrand(updated: BrandKit) {
    setBrands((prev) => ({ ...prev, [updated.id]: updated }));
    pushLog(`Brand Kit "${updated.nome}" atualizado.`);
    fetch('/api/brands', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated),
    }).catch(() => {});
  }

  function handleCreateCharacter() {
    if (!newCharName.trim()) return;
    const id = newCharName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');
    const base = Object.values(characters)[0];
    const created: CharacterSheet = {
      ...JSON.parse(JSON.stringify(base)),
      id,
      nome: newCharName.trim(),
      papel: newCharRole.trim() || 'Personagem Customizado',
      familia_estilo: 'flat-chibi',
      rota_animacao: 'rig-2d',
      paleta: { ...base.paleta, primaria: newCharColor },
      modelo: { ...base.modelo, glb_3d: null, preview_png: null },
    };
    setCharacters((prev) => ({ ...prev, [id]: created }));
    setNewCharName('');
    setNewCharRole('');
    pushLog(`Personagem "${created.nome}" (${id}) criado no registro.`);
    fetch('/api/characters', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(created),
    }).catch(() => {});
  }

  function handleStartRender() {
    if (!compliance.gateFApproved) {
      pushLog('Gate F bloqueado: preencha os campos pendentes antes do render final.');
      setTab('campanha');
      return;
    }
    setPipelineStageIdx(6);
    setRenderStatus({ status: 'rendering', progress: 12 });
    pushLog(`Render final iniciado (${activeDoc.formato} @ 60fps).`);
    fetch('/api/render', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ document: activeDoc }),
    }).catch(() => {});
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#09090b', color: '#fafaf9' }}>
      {/* TOP BAR */}
      <header
        style={{
          height: 58,
          borderBottom: '1px solid #27272a',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#111113',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Film size={24} color="#fbbf24" />
          <strong style={{ fontSize: 16 }}>MotionStudio AI</strong>
          <select
            value={activeDoc.id}
            onChange={(e) => {
              setActiveProjectId(e.target.value);
              setSelectedSceneIdx(0);
            }}
            style={selectStyle}
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.titulo} ({p.tipo})
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <select
            value={activeDoc.formato}
            onChange={(e) =>
              updateActiveDoc({ ...activeDoc, formato: e.target.value as FormatId }, `Formato: ${e.target.value}`)
            }
            style={selectStyle}
          >
            <option value="9:16">9:16 Vertical</option>
            <option value="4:5">4:5 Feed</option>
            <option value="1:1">1:1 Quadrado</option>
            <option value="16:9">16:9 Horizontal</option>
          </select>

          <select
            value={activeDoc.styleId}
            onChange={(e) =>
              updateActiveDoc({ ...activeDoc, styleId: e.target.value }, `Estilo: ${e.target.value}`)
            }
            style={selectStyle}
          >
            {Object.values(styles).map((s) => (
              <option key={s.id} value={s.id}>
                Estilo: {s.nome}
              </option>
            ))}
          </select>

          <button onClick={handleUndo} disabled={history.length === 0} style={btnStyle('#27272a')}>
            <Undo2 size={16} /> Desfazer ({history.length})
          </button>

          <button onClick={handleStartRender} style={btnStyle('#fbbf24', '#09090b')}>
            <Rocket size={16} /> Exportar MP4
          </button>
        </div>
      </header>

      {/* BODY */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* LEFT NAV */}
        <nav style={{ width: 210, borderRight: '1px solid #27272a', padding: 12, display: 'flex', flexDirection: 'column', gap: 6, background: '#0f0f12' }}>
          {(
            [
              ['editor', 'Editor & Timeline', Film],
              ['personagens', `Personagens (${Object.keys(characters).length})`, Users],
              ['marcas', 'Brand Kits', Palette],
              ['projetos', 'Projetos & Templates', FolderPlus],
              ['campanha', 'Campanha & Export', Rocket],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: 13,
                fontWeight: 600,
                background: tab === id ? '#27272a' : 'transparent',
                color: tab === id ? '#fbbf24' : '#d4d4d8',
              }}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        {/* CENTER WORKSPACE */}
        <main style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
          {tab === 'editor' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 20, alignItems: 'start' }}>
                {/* Remotion Player Preview */}
                <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 12 }}>
                  <Player
                    component={StoryReel}
                    inputProps={{ document: activeDoc }}
                    durationInFrames={totalFrames}
                    compositionWidth={formatSpec.width}
                    compositionHeight={formatSpec.height}
                    fps={60}
                    controls
                    style={{ width: '100%', maxHeight: 540, borderRadius: 10, background: '#000' }}
                  />
                </div>

                {/* Scene Inspector + Text Command */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {/* Text Command Box (Fase 6B) */}
                  <div style={{ background: '#141417', border: '1px solid #3f3f46', borderRadius: 14, padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, color: '#fbbf24', fontWeight: 700, fontSize: 14 }}>
                      <Sparkles size={16} />
                      <span>Pedido em texto (gera Diff validado antes de aplicar)</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input
                        value={textCommand}
                        onChange={(e) => setTextCommand(e.target.value)}
                        placeholder='Ex: "troca o estilo para poster-limitado" ou "altera câmera para zoom-in"'
                        style={{ ...inputStyle, flex: 1 }}
                      />
                      <button onClick={handleProposePatch} style={btnStyle('#fbbf24', '#09090b')}>
                        Propor Diff
                      </button>
                    </div>
                    {proposal && (
                      <div style={{ marginTop: 12, padding: 12, borderRadius: 10, background: '#09090b', border: `1px solid ${proposal.valid ? '#22c55e' : '#ef4444'}` }}>
                        {proposal.valid ? (
                          <>
                            <div style={{ fontSize: 13, fontWeight: 700, color: '#4ade80', marginBottom: 6 }}>
                              Alterações propostas:
                            </div>
                            <ul style={{ margin: '0 0 10px 18px', fontSize: 13 }}>
                              {proposal.diffs.map((d, i) => (
                                <li key={i}>{d.resumo}</li>
                              ))}
                            </ul>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <button onClick={handleApplyPatch} style={btnStyle('#22c55e', '#09090b')}>
                                Aplicar Alteração
                              </button>
                              <button onClick={() => setProposal(null)} style={btnStyle('#27272a')}>
                                Cancelar
                              </button>
                            </div>
                          </>
                        ) : (
                          <div style={{ color: '#f87171', fontSize: 13 }}>{proposal.errors.join(' | ')}</div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Scene Inspector */}
                  {activeScene && (
                    <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: 15 }}>Inspetor: {activeScene.id} ({activeScene.tipo})</strong>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            onClick={() => {
                              if (selectedSceneIdx <= 0) return;
                              const next = [...activeDoc.cenas];
                              [next[selectedSceneIdx - 1], next[selectedSceneIdx]] = [next[selectedSceneIdx], next[selectedSceneIdx - 1]];
                              updateActiveDoc({ ...activeDoc, cenas: next }, `Cena ${activeScene.id} movida para esquerda`);
                              setSelectedSceneIdx(selectedSceneIdx - 1);
                            }}
                            style={btnStyle('#27272a')}
                          >
                            <ArrowLeft size={14} />
                          </button>
                          <button
                            onClick={() => {
                              if (selectedSceneIdx >= activeDoc.cenas.length - 1) return;
                              const next = [...activeDoc.cenas];
                              [next[selectedSceneIdx + 1], next[selectedSceneIdx]] = [next[selectedSceneIdx], next[selectedSceneIdx + 1]];
                              updateActiveDoc({ ...activeDoc, cenas: next }, `Cena ${activeScene.id} movida para direita`);
                              setSelectedSceneIdx(selectedSceneIdx + 1);
                            }}
                            style={btnStyle('#27272a')}
                          >
                            <ArrowRight size={14} />
                          </button>
                          <button
                            onClick={() => {
                              const copy: VideoScene = { ...JSON.parse(JSON.stringify(activeScene)), id: `${activeScene.id}-copia-${Date.now().toString().slice(-3)}` };
                              const next = [...activeDoc.cenas];
                              next.splice(selectedSceneIdx + 1, 0, copy);
                              updateActiveDoc({ ...activeDoc, cenas: next }, `Cena ${activeScene.id} duplicada`);
                            }}
                            style={btnStyle('#27272a')}
                          >
                            <Copy size={14} />
                          </button>
                          <button
                            onClick={() => {
                              if (activeDoc.cenas.length <= 1) return;
                              const next = activeDoc.cenas.filter((_, i) => i !== selectedSceneIdx);
                              updateActiveDoc({ ...activeDoc, cenas: next }, `Cena ${activeScene.id} removida`);
                              setSelectedSceneIdx(Math.max(0, selectedSceneIdx - 1));
                            }}
                            style={btnStyle('#7f1d1d')}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {activeScene.fala && (
                        <label style={labelStyle}>
                          Fala do personagem:
                          <textarea
                            value={activeScene.fala.texto}
                            rows={2}
                            onChange={(e) => {
                              const next = JSON.parse(JSON.stringify(activeDoc)) as VideoDocument;
                              next.cenas[selectedSceneIdx].fala!.texto = e.target.value;
                              updateActiveDoc(next, `Fala de ${activeScene.id} editada`);
                            }}
                            style={{ ...inputStyle, width: '100%' }}
                          />
                        </label>
                      )}

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        <label style={labelStyle}>
                          Movimento de Câmera:
                          <select
                            value={activeScene.camera.movimento}
                            onChange={(e) => {
                              const next = JSON.parse(JSON.stringify(activeDoc)) as VideoDocument;
                              next.cenas[selectedSceneIdx].camera.movimento = e.target.value as VideoScene['camera']['movimento'];
                              updateActiveDoc(next, `Câmera de ${activeScene.id}: ${e.target.value}`);
                            }}
                            style={selectStyle}
                          >
                            <option value="zoom-in">zoom-in</option>
                            <option value="zoom-out">zoom-out</option>
                            <option value="pan-left">pan-left</option>
                            <option value="pan-right">pan-right</option>
                            <option value="shake">shake</option>
                            <option value="fixo">fixo</option>
                          </select>
                        </label>

                        <label style={labelStyle}>
                          Transição de Entrada:
                          <select
                            value={activeScene.transicao_entrada}
                            onChange={(e) => {
                              const next = JSON.parse(JSON.stringify(activeDoc)) as VideoDocument;
                              next.cenas[selectedSceneIdx].transicao_entrada = e.target.value as VideoScene['transicao_entrada'];
                              updateActiveDoc(next, `Transição de ${activeScene.id}: ${e.target.value}`);
                            }}
                            style={selectStyle}
                          >
                            <option value="fade">fade</option>
                            <option value="slide">slide</option>
                            <option value="wipe">wipe</option>
                            <option value="zoom">zoom</option>
                            <option value="corte">corte</option>
                          </select>
                        </label>

                        <label style={labelStyle}>
                          Rota de Produção:
                          <select
                            value={activeScene.rota_producao || 'ai_video_colab'}
                            onChange={(e) => {
                              const next = JSON.parse(JSON.stringify(activeDoc)) as VideoDocument;
                              next.cenas[selectedSceneIdx].rota_producao = e.target.value as VideoScene['rota_producao'];
                              updateActiveDoc(next, `Rota de ${activeScene.id}: ${e.target.value}`);
                            }}
                            style={selectStyle}
                          >
                            <option value="ai_video_colab">ai_video_colab (Wan2.2 + MuseTalk T4)</option>
                            <option value="ai_video_local">ai_video_local (RX 7600)</option>
                            <option value="rig_2d">rig_2d (23 ossos + Rhubarb)</option>
                            <option value="static_motion">static_motion (fallback explícito)</option>
                          </select>
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* HORIZONTAL TIMELINE */}
              <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: '#a1a1aa' }}>
                  TIMELINE DE CENAS ({activeDoc.cenas.length} cenas · {(totalFrames / 60).toFixed(1)}s @ 60fps)
                </div>
                <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 6 }}>
                  {activeDoc.cenas.map((c, idx) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedSceneIdx(idx)}
                      style={{
                        minWidth: 165,
                        padding: '10px 12px',
                        borderRadius: 10,
                        border: idx === selectedSceneIdx ? '2px solid #fbbf24' : '1px solid #3f3f46',
                        background: idx === selectedSceneIdx ? '#1f1b12' : '#09090b',
                        color: '#fafaf9',
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ fontSize: 12, fontWeight: 800, color: '#fbbf24' }}>
                        #{idx + 1} · {c.tipo}
                      </div>
                      <div style={{ fontSize: 12, opacity: 0.85, marginTop: 4 }}>{c.id}</div>
                      <div style={{ fontSize: 11, color: '#a1a1aa', marginTop: 4 }}>
                        {getSceneDurationSeconds(c).toFixed(1)}s · {c.camera.movimento}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'personagens' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
                <input value={newCharName} onChange={(e) => setNewCharName(e.target.value)} placeholder="Nome do personagem" style={inputStyle} />
                <input value={newCharRole} onChange={(e) => setNewCharRole(e.target.value)} placeholder="Papel / Descrição curta" style={{ ...inputStyle, flex: 1 }} />
                <input type="color" value={newCharColor} onChange={(e) => setNewCharColor(e.target.value)} />
                <button onClick={handleCreateCharacter} style={btnStyle('#fbbf24', '#09090b')}>
                  + Criar Personagem
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
                {Object.values(characters).map((c) => (
                  <div key={c.id} style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 14 }}>
                    <div style={{ fontWeight: 800, fontSize: 15, color: '#fbbf24' }}>{c.nome} ({c.id})</div>
                    <div style={{ fontSize: 12, color: '#a1a1aa', marginTop: 4 }}>{c.papel}</div>
                    <div style={{ fontSize: 12, marginTop: 6 }}>Família: {c.familia_estilo || 'pixal-v3'} · {c.altura_m}m</div>
                    <div style={{ fontSize: 12, color: '#a1a1aa' }}>Voz: {c.voz_vinculada.perfil}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'marcas' && (
            <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 20, maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ margin: 0, color: '#fbbf24' }}>Brand Kit: {activeBrand.nome}</h3>
              {(['whatsapp', 'endereco', 'horario', 'instagram', 'site'] as const).map((field) => (
                <label key={field} style={labelStyle}>
                  {field.toUpperCase()}:
                  <input
                    value={activeBrand.contato[field]}
                    onChange={(e) =>
                      handleSaveBrand({
                        ...activeBrand,
                        contato: { ...activeBrand.contato, [field]: e.target.value },
                      })
                    }
                    style={inputStyle}
                  />
                </label>
              ))}
              <label style={labelStyle}>
                SLOGAN:
                <input
                  value={activeBrand.slogan}
                  onChange={(e) => handleSaveBrand({ ...activeBrand, slogan: e.target.value })}
                  style={inputStyle}
                />
              </label>
              <label style={labelStyle}>
                CTA PADRÃO:
                <input
                  value={activeBrand.assinatura_padrao.texto_cta}
                  onChange={(e) =>
                    handleSaveBrand({
                      ...activeBrand,
                      assinatura_padrao: { ...activeBrand.assinatura_padrao, texto_cta: e.target.value },
                    })
                  }
                  style={inputStyle}
                />
              </label>
            </div>
          )}

          {tab === 'projetos' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <strong style={{ color: '#fbbf24' }}>Criar vídeo a partir de história ou brief em texto</strong>
                <input value={briefTitle} onChange={(e) => setBriefTitle(e.target.value)} placeholder="Título do projeto (opcional)" style={inputStyle} />
                <textarea
                  value={briefText}
                  onChange={(e) => setBriefText(e.target.value)}
                  rows={3}
                  placeholder='Ex: "faz um anúncio de promoção do meu estabelecimento, 15 segundos, vertical, com CTA pro WhatsApp" OU cole uma história em frases.'
                  style={inputStyle}
                />
                <button onClick={handleCreateFromBrief} style={btnStyle('#fbbf24', '#09090b')}>
                  Gerar Roteiro em Cenas (JSON)
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
                {INITIAL_TEMPLATES.map((tpl) => (
                  <div key={tpl.id} style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 800, color: '#fbbf24' }}>{tpl.titulo}</div>
                      <div style={{ fontSize: 12, color: '#a1a1aa', marginTop: 4 }}>{tpl.tipo} · {tpl.formato} · {tpl.cenas.length} cenas</div>
                    </div>
                    <button onClick={() => handleUseTemplate(tpl)} style={btnStyle('#27272a')}>
                      Usar Template Editável
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'campanha' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* Gate F & Compliance */}
              <div style={{ background: '#141417', border: `2px solid ${compliance.gateFApproved ? '#22c55e' : '#ef4444'}`, borderRadius: 14, padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 15, color: compliance.gateFApproved ? '#4ade80' : '#f87171' }}>
                  {compliance.gateFApproved ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
                  <span>
                    {compliance.gateFApproved
                      ? 'Gate F Liberado — Pronto para Exportação Final'
                      : 'Gate F Bloqueado — Dados PREENCHER Pendentes'}
                  </span>
                </div>
                <ul style={{ margin: '10px 0 0 18px', fontSize: 13 }}>
                  {compliance.checks.map((ck, i) => (
                    <li key={i} style={{ color: ck.passed ? '#d4d4d8' : '#fca5a5' }}>
                      <strong>{ck.rule}:</strong> {ck.detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Export Presets */}
              <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 16 }}>
                <strong style={{ color: '#fbbf24' }}>Presets de Exportação por Plataforma</strong>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 10, marginTop: 12 }}>
                  {EXPORT_PRESETS.map((p) => (
                    <div key={p.id} style={{ background: '#09090b', border: '1px solid #27272a', borderRadius: 10, padding: 12, fontSize: 12 }}>
                      <div style={{ fontWeight: 800 }}>{p.nome}</div>
                      <div style={{ color: '#a1a1aa', marginTop: 4 }}>{p.fps}fps · {p.bitrateMbps}Mbps · {p.loudnessLufs} LUFS</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Campaign Variations */}
              <div style={{ background: '#141417', border: '1px solid #27272a', borderRadius: 14, padding: 16 }}>
                <strong style={{ color: '#fbbf24' }}>Variações de Campanha ({variations.length} arquivos padronizados)</strong>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10, fontSize: 12 }}>
                  {variations.map((v) => (
                    <div key={v.variationId} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', background: '#09090b', borderRadius: 8 }}>
                      <span>{v.filename}</span>
                      <span style={{ color: '#fbbf24' }}>{v.formato} · {v.ganchoLabel}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* RIGHT LIVE ACTIVITY PANEL */}
        <aside style={{ width: 290, borderLeft: '1px solid #27272a', padding: 14, display: 'flex', flexDirection: 'column', gap: 14, background: '#0f0f12', overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 13, color: '#fbbf24' }}>
              <Activity size={16} />
              <span>ATIVIDADE AO VIVO</span>
            </div>
            <button onClick={() => setIsPaused((p) => !p)} style={btnStyle('#27272a')}>
              {isPaused ? <Play size={13} /> : <Pause size={13} />}
              {isPaused ? 'Retomar' : 'Pausar'}
            </button>
          </div>

          {/* Pipeline Stages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {PIPELINE_STAGES.map((st, idx) => (
              <div
                key={st}
                style={{
                  padding: '6px 10px',
                  borderRadius: 8,
                  fontSize: 12,
                  display: 'flex',
                  justifyContent: 'space-between',
                  background: idx === pipelineStageIdx ? '#1f1b12' : '#141417',
                  border: idx === pipelineStageIdx ? '1px solid #fbbf24' : '1px solid #27272a',
                }}
              >
                <span>{idx + 1}. {st}</span>
                <span style={{ color: idx <= pipelineStageIdx ? '#4ade80' : '#71717a' }}>
                  {idx < pipelineStageIdx ? 'OK' : idx === pipelineStageIdx ? (isPaused ? 'Pausado' : 'Ativo') : 'Aguardando'}
                </span>
              </div>
            ))}
          </div>

          {renderStatus && (
            <div style={{ background: '#141417', border: `1px solid ${renderStatus.status === 'error' ? '#ef4444' : '#fbbf24'}`, borderRadius: 10, padding: 10, fontSize: 12 }}>
              <div>Render: {renderStatus.status} ({renderStatus.progress}%)</div>
              {renderStatus.status === 'error' && (
                <button
                  onClick={handleStartRender}
                  style={{ ...btnStyle('#ef4444', '#fff'), marginTop: 8, width: '100%', justifyContent: 'center' }}
                >
                  Tentar Novamente
                </button>
              )}
            </div>
          )}

          {/* Plain-language log */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#a1a1aa', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Layers size={14} /> Registro de alterações
            </div>
            {activityLog.map((entry, i) => (
              <div key={i} style={{ fontSize: 11, color: '#d4d4d8', background: '#141417', padding: 8, borderRadius: 8 }}>
                {entry}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};

const selectStyle: React.CSSProperties = {
  background: '#18181b',
  color: '#fafaf9',
  border: '1px solid #3f3f46',
  borderRadius: 8,
  padding: '6px 10px',
  fontSize: 13,
};

const inputStyle: React.CSSProperties = {
  background: '#09090b',
  color: '#fafaf9',
  border: '1px solid #3f3f46',
  borderRadius: 8,
  padding: '8px 10px',
  fontSize: 13,
};

const labelStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  fontSize: 12,
  fontWeight: 600,
  color: '#a1a1aa',
};

function btnStyle(bg: string, color = '#fafaf9'): React.CSSProperties {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    background: bg,
    color,
    border: 'none',
    borderRadius: 8,
    padding: '7px 12px',
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
  };
}


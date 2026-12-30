import type { BrandKit, CharacterSheet, VisualStylePreset } from './types';

import rafaJson from '../../characters/rafa.json';
import luaJson from '../../characters/lua.json';
import betoJson from '../../characters/beto.json';
import cidaJson from '../../characters/cida.json';
import kaiJson from '../../characters/kai.json';

import linkstudioJson from '../../brands/linkstudio.json';

import flatChibiJson from '../../styles/flat-chibi.json';
import posterLimitadoJson from '../../styles/poster-limitado.json';
import cartoonPintadoJson from '../../styles/cartoon-pintado.json';
import editorialComercialJson from '../../styles/editorial-comercial.json';

export const CHARACTER_REGISTRY: Record<string, CharacterSheet> = {
  rafa: rafaJson as CharacterSheet,
  lua: luaJson as CharacterSheet,
  beto: betoJson as CharacterSheet,
  cida: cidaJson as CharacterSheet,
  kai: kaiJson as CharacterSheet,
};

export const BRAND_REGISTRY: Record<string, BrandKit> = {
  linkstudio: linkstudioJson as BrandKit,
};

export const STYLE_REGISTRY: Record<string, VisualStylePreset> = {
  'flat-chibi': flatChibiJson as VisualStylePreset,
  'poster-limitado': posterLimitadoJson as VisualStylePreset,
  'cartoon-pintado': cartoonPintadoJson as VisualStylePreset,
  'editorial-comercial': editorialComercialJson as VisualStylePreset,
};

export function getCharacterById(id: string): CharacterSheet {
  return CHARACTER_REGISTRY[id] || CHARACTER_REGISTRY.rafa;
}

export function getBrandById(id: string): BrandKit {
  return BRAND_REGISTRY[id] || BRAND_REGISTRY.linkstudio;
}

export function getStyleById(id: string): VisualStylePreset {
  return STYLE_REGISTRY[id] || STYLE_REGISTRY['cartoon-pintado'];
}


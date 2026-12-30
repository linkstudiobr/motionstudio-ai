import type { BrandKit, CharacterSheet, VisualStylePreset } from './types';

import rafaJson from '../../characters/rafa.json';
import luaJson from '../../characters/lua.json';
import betoJson from '../../characters/beto.json';
import cidaJson from '../../characters/cida.json';
import kaiJson from '../../characters/kai.json';
import elenaJson from '../../characters/elena.json';
import teoJson from '../../characters/teo.json';
import corvoJson from '../../characters/corvo.json';
import donaMartaJson from '../../characters/dona-marta.json';
import pipoJson from '../../characters/pipo.json';
import ninaJson from '../../characters/nina.json';
import sombraJson from '../../characters/sombra.json';
import mestreBambuJson from '../../characters/mestre-bambu.json';
import koraJson from '../../characters/kora.json';
import zigJson from '../../characters/zig.json';
import vultoJson from '../../characters/vulto.json';
import tioJocaJson from '../../characters/tio-joca.json';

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
  elena: elenaJson as CharacterSheet,
  teo: teoJson as CharacterSheet,
  corvo: corvoJson as CharacterSheet,
  'dona-marta': donaMartaJson as CharacterSheet,
  pipo: pipoJson as CharacterSheet,
  nina: ninaJson as CharacterSheet,
  sombra: sombraJson as CharacterSheet,
  'mestre-bambu': mestreBambuJson as CharacterSheet,
  kora: koraJson as CharacterSheet,
  zig: zigJson as CharacterSheet,
  vulto: vultoJson as CharacterSheet,
  'tio-joca': tioJocaJson as CharacterSheet,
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

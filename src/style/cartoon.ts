/**
 * cartoon.ts — Shader e Sistema Visual Cartoon Cel / Quadrinhos
 * Adaptado do Pack_Animacao_Cartoon (Pixal V3 / Estúdio Cartoon)
 *
 * Transforma modelos 3D PBR em ilustrações com:
 * 1. Cel Shading em 2 a 3 faixas com tonalização de sombras frias/quentes (uShadowTint / uDeepTint)
 * 2. Casco invertido de contorno em nanquim estilizado (Back-face outline com normais soldadas inkNormals)
 * 3. Suporte completo a SkinnedMesh (ossos e animações sincronizadas)
 * 4. Presets cromáticos ('Neutra', 'Dourada', 'Suave', 'Noite')
 */

import * as THREE from 'three';

const declarations = `
uniform float uCartoon, uDots, uDotSpacing, uThreshold;
uniform vec3 uComicLight, uShadowTint, uDeepTint;
`;

const shading = `
vec3 comicL = normalize(mat3(viewMatrix) * uComicLight);
float comicN = dot(normalize(comicSurfaceNormal), comicL);
float comicBand = step(uThreshold, comicN);
float comicDeep = step(-0.48, comicN);
vec3 comicShade = mix(uDeepTint, uShadowTint, comicDeep);
vec3 comicColor = diffuseColor.rgb * mix(comicShade, vec3(1.0), comicBand);
// Retícula em espaço de tela: somente ativa se uDots > 0 (modo comic)
if (uDots > 0.001) {
  vec2 paper = gl_FragCoord.xy / max(2.0, uDotSpacing);
  paper = mat2(0.866, -0.5, 0.5, 0.866) * paper;
  float radius = mix(0.26, 0.19, comicDeep);
  float dotDist = length(fract(paper) - 0.5);
  float dotAA = max(fwidth(dotDist), 0.025);
  float dots = 1.0 - smoothstep(radius - dotAA, radius + dotAA, dotDist);
  comicColor *= 1.0 - dots * uDots * (1.0 - comicBand) * 0.5;
}
comicColor += totalEmissiveRadiance;
outgoingLight = mix(outgoingLight, comicColor, uCartoon);
`;

const outlineVert = `
#include <common>
#include <skinning_pars_vertex>
attribute vec3 aOutlineNormal;
uniform vec2 uViewport;
uniform float uInkWidth;
void main(){
 #include <beginnormal_vertex>
 objectNormal = aOutlineNormal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
 vec4 clip = projectionMatrix * mv;
 vec3 vn = normalize(normalMatrix * objectNormal);
 vec2 dir = (projectionMatrix * vec4(vn, 0.0)).xy;
 dir /= max(length(dir), 0.0001);
 clip.xy += dir * 2.0 * uInkWidth / uViewport * clip.w;
 clip.z += 0.00008 * clip.w;
 gl_Position = clip;
}`;

const outlineFrag = `uniform vec3 uInk;void main(){gl_FragColor=vec4(uInk,1.0);
#include <colorspace_fragment>
}`;

/** Normais para o casco de contorno: soldagem lógica, sem alterar as normais do corpo */
export function inkNormals(geometry: THREE.BufferGeometry): Float32Array {
  const p = geometry.attributes.position;
  const n = geometry.attributes.normal;
  if (!p || !n) return new Float32Array(0);

  const count = p.count;
  const groups = new Map<string, [number, number, number]>();
  const keys = new Array<string>(count);
  const out = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const k = `${Math.round(p.getX(i) * 1e4)},${Math.round(p.getY(i) * 1e4)},${Math.round(p.getZ(i) * 1e4)}`;
    keys[i] = k;
    let a = groups.get(k);
    if (!a) {
      a = [0, 0, 0];
      groups.set(k, a);
    }
    a[0] += n.getX(i);
    a[1] += n.getY(i);
    a[2] += n.getZ(i);
  }

  for (let i = 0; i < count; i++) {
    const a = groups.get(keys[i])!;
    const length = Math.hypot(a[0], a[1], a[2]) || 1;
    out[i * 3] = a[0] / length;
    out[i * 3 + 1] = a[1] / length;
    out[i * 3 + 2] = a[2] / length;
  }
  return out;
}

export interface CartoonStyleConfig {
  width?: number;
  dots?: number;
  dotSpacing?: number;
  mode?: 'original' | 'cel' | 'comic';
}

export class CartoonStyle {
  public uniforms: {
    uCartoon: { value: number };
    uDots: { value: number };
    uDotSpacing: { value: number };
    uThreshold: { value: number };
    uComicLight: { value: THREE.Vector3 };
    uShadowTint: { value: THREE.Color };
    uDeepTint: { value: THREE.Color };
  };

  public ink: {
    uViewport: { value: THREE.Vector2 };
    uInkWidth: { value: number };
    uInk: { value: THREE.Color };
  };

  public width: number;
  public spacing: number;
  public mode: 'original' | 'cel' | 'comic';
  public outline: boolean;
  public entries: (THREE.Mesh | THREE.SkinnedMesh)[];
  public materials: Map<THREE.Material, THREE.Material>;
  public geometries: WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>;

  constructor({ width = 3.0, dots = 0.0, dotSpacing = 7, mode = 'cel' }: CartoonStyleConfig = {}) {
    this.uniforms = {
      uCartoon: { value: mode === 'original' ? 0 : 1 },
      uDots: { value: mode === 'comic' ? 0.65 : dots },
      uDotSpacing: { value: dotSpacing },
      uThreshold: { value: 0.16 },
      uComicLight: { value: new THREE.Vector3(-0.6, 0.85, 0.7).normalize() },
      uShadowTint: { value: new THREE.Color().setRGB(0.53, 0.46, 0.62) },
      uDeepTint: { value: new THREE.Color().setRGB(0.32, 0.30, 0.43) },
    };

    this.ink = {
      uViewport: { value: new THREE.Vector2(1080, 1920) },
      uInkWidth: { value: width },
      uInk: { value: new THREE.Color('#201923') },
    };

    this.width = width;
    this.spacing = dotSpacing;
    this.mode = mode;
    this.outline = true;
    this.entries = [];
    this.materials = new Map();
    this.geometries = new WeakMap();
  }

  material(source: THREE.Material): THREE.Material {
    if (this.materials.has(source)) {
      return this.materials.get(source)!;
    }

    let m: THREE.MeshStandardMaterial;
    const std = source as THREE.MeshStandardMaterial;

    if (std.isMeshStandardMaterial || (std as any).isMeshPhysicalMaterial) {
      m = std.clone();
    } else if ((source as THREE.MeshBasicMaterial).isMeshBasicMaterial) {
      const basic = source as THREE.MeshBasicMaterial;
      m = new THREE.MeshStandardMaterial({
        color: basic.color,
        map: basic.map,
        transparent: basic.transparent,
        opacity: basic.opacity,
        side: basic.side,
        emissive: basic.color,
        emissiveIntensity: 0.12,
      });
    } else {
      return source;
    }

    m.name = (source.name || 'material') + '_cartoon';
    m.userData = { ...source.userData, cartoon: true };

    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.uniforms);
      shader.fragmentShader =
        declarations +
        shader.fragmentShader
          .replace(
            '#include <shadowmap_pars_fragment>',
            '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>'
          )
          .replace(
            '#include <normal_fragment_maps>',
            'vec3 comicSurfaceNormal=normal;\n#include <normal_fragment_maps>'
          )
          .replace('#include <opaque_fragment>', shading + '\n#include <opaque_fragment>');
    };

    m.customProgramCacheKey = () => 'cartoon-comic-v2';
    this.materials.set(source, m);
    return m;
  }

  apply(root: THREE.Object3D, { normals = null }: { normals?: Float32Array | null } = {}) {
    const meshes: (THREE.Mesh | THREE.SkinnedMesh)[] = [];

    root.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        const mesh = o as THREE.Mesh;
        const mat = mesh.material as THREE.Material;
        const matName = (mat && mat.name) || '';
        const objName = mesh.name || '';

        // Não aplica outline ou cel shader nas camadas de decal do rosto (olhos e boca)
        const isFaceDecal =
          objName.toLowerCase().includes('rosto') ||
          objName.toLowerCase().includes('olhos') ||
          objName.toLowerCase().includes('boca') ||
          matName.toLowerCase().includes('rosto') ||
          matName.toLowerCase().includes('face') ||
          matName.toLowerCase().includes('olhos') ||
          matName.toLowerCase().includes('boca');

        if (!mesh.userData.isOutline && !isFaceDecal && !mesh.userData.comicApplied) {
          meshes.push(mesh);
        }
        if (mesh.userData.isOutline) {
          mesh.visible = false;
        }
      }
    });

    for (const mesh of meshes) {
      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map((m) => this.material(m));
      } else if (mesh.material) {
        mesh.material = this.material(mesh.material);
      }

      mesh.userData.comicApplied = true;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const original = mesh.geometry;
      if (!original.attributes.normal) {
        original.computeVertexNormals();
      }

      let g = this.geometries.get(original);
      if (!g) {
        g = new THREE.BufferGeometry();
        for (const [key, attribute] of Object.entries(original.attributes)) {
          g.setAttribute(key, attribute);
        }
        if (original.index) {
          g.setIndex(original.index);
        }

        const calculatedNormals =
          normals && normals.length === original.attributes.position.count * 3
            ? normals
            : inkNormals(original);

        g.setAttribute('aOutlineNormal', new THREE.Float32BufferAttribute(calculatedNormals, 3));
        this.geometries.set(original, g);
      }

      const mat = new THREE.ShaderMaterial({
        name: 'contorno_cartoon',
        vertexShader: outlineVert,
        fragmentShader: outlineFrag,
        uniforms: this.ink,
        side: THREE.BackSide,
        depthWrite: false,
      });

      let ink: THREE.Mesh | THREE.SkinnedMesh;
      if ((mesh as THREE.SkinnedMesh).isSkinnedMesh) {
        const skinned = mesh as THREE.SkinnedMesh;
        const skinnedInk = new THREE.SkinnedMesh(g, mat);
        skinnedInk.bind(skinned.skeleton, skinned.bindMatrix.clone());
        ink = skinnedInk;
      } else {
        ink = new THREE.Mesh(g, mat);
      }

      ink.name = mesh.name + '_tinta';
      ink.userData.isOutline = true;
      ink.userData.comicInk = true;
      ink.frustumCulled = false;
      mesh.add(ink);

      this.entries.push(ink);
      ink.visible = this.outline && this.mode !== 'original';
    }
  }

  setMode(mode: 'original' | 'cel' | 'comic') {
    this.mode = mode;
    this.uniforms.uCartoon.value = mode === 'original' ? 0 : 1;
    this.uniforms.uDots.value = mode === 'comic' ? 0.65 : 0;
    this.sync();
  }

  setOutline(on: boolean) {
    this.outline = on;
    this.sync();
  }

  setWidth(px: number) {
    this.width = px;
  }

  setDots(amount: number) {
    this.uniforms.uDots.value = amount;
  }

  sync() {
    this.entries.forEach((o) => {
      o.visible = this.outline && this.mode !== 'original';
    });
  }

  update(renderer: THREE.WebGLRenderer) {
    renderer.getDrawingBufferSize(this.ink.uViewport.value);
    const pixelRatio = renderer.getPixelRatio();
    this.ink.uInkWidth.value = this.width * pixelRatio;
    this.uniforms.uDotSpacing.value = this.spacing * pixelRatio;
  }

  preset(name: 'Neutra' | 'Suave' | 'Dourada' | 'Noite') {
    const presets = {
      Neutra: { light: [-0.6, 0.85, 0.7], shadow: [0.53, 0.46, 0.62], deep: [0.32, 0.30, 0.43] },
      Suave: { light: [-0.3, 0.9, 0.7], shadow: [0.65, 0.59, 0.71], deep: [0.42, 0.38, 0.50] },
      Dourada: { light: [-0.8, 0.65, 0.5], shadow: [0.56, 0.38, 0.5], deep: [0.38, 0.24, 0.36] },
      Noite: { light: [-0.4, 0.9, 0.25], shadow: [0.29, 0.36, 0.58], deep: [0.18, 0.22, 0.40] },
    };
    const p = presets[name] || presets.Neutra;
    this.uniforms.uComicLight.value.set(p.light[0], p.light[1], p.light[2]).normalize();
    this.uniforms.uShadowTint.value.setRGB(p.shadow[0], p.shadow[1], p.shadow[2]);
    this.uniforms.uDeepTint.value.setRGB(p.deep[0], p.deep[1], p.deep[2]);
  }
}

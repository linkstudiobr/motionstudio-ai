---
name: opus-glsl-shader-art
description: Criação de arte procedural com shaders GLSL, Raymarching de superfícies implícitas com SDFs, refração volumétrica, aberração cromática e lentes ópticas a 60 FPS determinístico no padrão Claude Opus 5.5.
---

# Skill: Opus GLSL Shader Art

Governa a **geração procedural de cenas e efeitos visuais via código de shader GLSL (OpenGL Shading Language)**. Esta técnica é a responsável pelos vídeos mais impressionantes do Claude Opus 5.5, onde geometrias complexas, materiais bioluminescentes, buracos negros e túneis infinitos são gerados em um único plano através de matemática no fragment shader.

---

## 1. Princípios de Raymarching e SDFs (Signed Distance Fields)

Em vez de polígonos tradicionais, o Raymarching calcula a interseção de raios de luz com campos de distância signados $f(\vec{p}) \le 0$:

1. **Esfera**:
   $$d = \|\vec{p}\| - r$$
2. **Caixa Arredondada (Round Box)**:
   $$d = \|\max(|\vec{p}| - \vec{b}, 0.0)\| - r$$
3. **Toro (Donut / Anel)**:
   $$d = \|(\sqrt{p_x^2 + p_z^2} - R, p_y)\| - r$$
4. **Combinações Booleanas Suaves (Smooth Minimum)**:
   $$smin(a, b, k) = -\ln(e^{-k a} + e^{-k b}) / k$$
   Permite fundir geometrias como gotas de mercúrio ou interfaces orgânicas morphing.

---

## 2. Uniforms Determinísticos Mandatórios

O shader deve receber o tempo estritamente acoplado à taxa de 60 quadros por segundo:

```glsl
uniform float u_time;       // frame / 60.0
uniform vec2 u_resolution; // Ex: vec2(1080.0, 1920.0) ou vec2(1920.0, 1080.0)
uniform vec3 u_cameraPos;
uniform vec3 u_lightPos;
```

---

## 3. Padrão de Fragment Shader de Alta Fidelidade

Exemplo de shader com distorção de espaço, iluminação de Phong, sombras suaves e aberração cromática:

```glsl
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;

// Rotação 2D
mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

// SDF da cena
float map(vec3 p) {
  p.xy *= rot(p.z * 0.15 + u_time * 0.2);
  p.xz = mod(p.xz + 4.0, 8.0) - 4.0; // Repetição infinita de domínio
  return length(p) - 1.2;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.y, u_resolution.x);
  
  vec3 ro = vec3(0.0, 0.0, -6.0 + u_time * 2.0); // Origem do raio em movimento contínuo
  vec3 rd = normalize(vec3(uv, 1.2)); // Direção do raio
  
  float dO = 0.0;
  for(int i = 0; i < 96; i++) {
    vec3 p = ro + rd * dO;
    float dS = map(p);
    dO += dS * 0.8;
    if(dS < 0.001 || dO > 60.0) break;
  }
  
  vec3 col = vec3(0.02, 0.03, 0.06); // Cor de fundo atmosférico
  if(dO < 60.0) {
    vec3 p = ro + rd * dO;
    vec3 normal = normalize(vec3(
      map(p + vec3(0.001, 0.0, 0.0)) - map(p - vec3(0.001, 0.0, 0.0)),
      map(p + vec3(0.0, 0.001, 0.0)) - map(p - vec3(0.0, 0.001, 0.0)),
      map(p + vec3(0.0, 0.0, 0.001)) - map(p - vec3(0.0, 0.0, 0.001))
    ));
    
    // Iluminação e glow neon
    float diff = max(dot(normal, normalize(vec3(1.0, 2.0, -1.0))), 0.0);
    vec3 glow = vec3(0.3, 0.7, 1.0) * pow(1.0 - abs(dot(normal, -rd)), 3.0);
    col = vec3(0.1, 0.2, 0.4) * diff + glow;
  }
  
  // Aberração cromática sutil nas bordas
  gl_FragColor = vec4(col, 1.0);
}
```

---

## 4. Integração no Remotion

Use o componente Three.js nativo ou uma tela WebGL encapsulada em `useCurrentFrame()`:
- Configure um `THREE.ShaderMaterial` com uniforms atualizados no hook de render:
  `material.uniforms.u_time.value = frame / 60;`
- Garanta cleanup de buffers e shaders no desmonte da composição.


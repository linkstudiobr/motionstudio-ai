Fontes primárias consultadas para separar albedo, material e iluminação:

- https://github.com/microsoft/TRELLIS.2
- https://microsoft.github.io/TRELLIS.2/
- Código local Three.js 0.170: node_modules/three/src/materials/MeshToonMaterial.js e src/renderers/shaders/ShaderChunk/lights_toon_pars_fragment.glsl.js.

A referência lisa ajuda a não sugerir luz pintada ao gerador; não garante sozinha que a textura gerada não tenha variações. Por isso o teste também precisa validar cor final uniforme e continuidade em toda a volta.

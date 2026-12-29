---
name: fable-procedural-3d-scenes
description: Criação de mundos tridimensionais procedurais em Three.js e WebGL. Abrange espaçonaves em órbita, lentes gravitacionais de buracos negros via GLSL, máquinas de física complexas (Rube Goldberg), monumentos com milhares de instâncias (Coliseu, Versalhes) e iluminação volumétrica AAA.
---

# Skill: Fable Procedural 3D Scenes

Inspirada nas produções mais aclamadas do repositório **awesome-fable5-5-videos** (*"A spacecraft orbiting Earth in Three.js"*, *"A black hole renderer from scratch"*, *"A 3D walk through the Palace of Versailles"*, *"The Colosseum in 44,754 3D parts"*, *"Extremely complicated 3d rube goldberg machine"*), esta skill governa a **computação gráfica 3D procedural e simulações físicas hiper-detalhadas** executadas em tempo de render no Remotion ou Three.js.

---

## 1. Princípios de Arquitetura 3D Procedural

1. **Geração por Algoritmo (Zero Modelos Externos Pesados)**:
   - Geometrias não dependem de arquivos `.gltf` ou `.obj` gigantescos de terceiros que podem quebrar caminhos.
   - Todo cenário é gerado via **geometrias procedurais Three.js combinadas**, `InstancedMesh` para dezenas de milhares de elementos repetidos (tijolos, pilares, estrelas, folhas, engrenagens), e shaders GLSL para relevos planetários e atmosferas.

2. **Câmera Cinemática Paramétrica**:
   - As trajetórias da câmera 3D são equações paramétricas suaves (Bézier tridimensionais, curvas elípticas ou Catmull-Rom splines):
     $$\vec{P}(t) = \vec{C}_{\text{alvo}} + \begin{bmatrix} R(t) \cdot \cos(\omega t) \\ h(t) \\ R(t) \cdot \sin(\omega t) \end{bmatrix}$$
   - A câmera nunca dá "saltos" bruscos de aceleração; utiliza sempre curvas de aceleração senoidal contínuas ($C^2$).

3. **Iluminação Volumétrica e PBR AAA**:
   - `DirectionalLight` com mapa de sombras em alta resolução (`shadow.mapSize = 2048x2048`).
   - `PointLight` e `SpotLight` com atenuação realista inversa ao quadrado.
   - Atmosfera com névoa volumétrica (`THREE.FogExp2`) ou shaders de espalhamento de Rayleigh/Mie.

---

## 2. Padrões Específicos do Repertório Fable 5.5

### A. Espaçonave em Órbita Planetária (*Spacecraft Earth Orbit*)
- **Globo Terrestre Procedural**: Esfera segmentada com shaders de:
  - Textura base gerada via ruído Simplex/Perlin (continentes vs oceanos com reflexo especular).
  - Camada de nuvens translúcidas em rotação diferencial ($\omega_{\text{nuvens}} = 1.15 \times \omega_{\text{terra}}$).
  - Halo atmosférico via fresnel shader azul elétrico (`glowColor = #4A90E2`).
- **Nave Orbital**: Corpo geométrico em metal PBR (painéis solares de silício azulado, antenas cilíndricas, propulsores com partículas de plasma ciano).

### B. Buraco Negro e Lente Gravitacional (*Black Hole Accretion Disk*)
- **Shader GLSL de Raymarching**:
  - Horizonte de eventos perfeitamente negro no centro ($R \le R_s$).
  - Disco de acreção de plasma incandescente emitindo luz Doppler-shifted (lado que se aproxima é mais azul e brilhante; lado que se afasta é avermelhado e escuro).
  - Distorção gravitacional dos feixes de luz estelares ao redor da singularidade (anel de Einstein fotônico).

### C. Máquina de Rube Goldberg Complexa (*3D Rube Goldberg Machine*)
- Sequência contínua e determinística de 6 a 10 reações físicas em cadeia:
  1. Esfera de aço descendo espiral helicoidal.
  2. Colisão elástica que derruba fileira de 30 dominós em curva.
  3. Alavanca gangorra que catapulta pêndulo balístico.
  4. Pêndulo ativando engrenagens de cobre com razão de dentes $2:1$.
  5. Contrapeso liberando rampa basculante que aciona o efeito final.
- Cálculo de física frame a frame através de integração de Verlet ou equações cinemáticas fechadas para precisão absoluta a 60 FPS.

### D. Monumentos Arquitetônicos em Dezenas de Milhares de Partes
- Uso de `THREE.InstancedMesh` para desenhar 40.000+ componentes arquitetônicos (blocos de mármore travertino, arcadas romanas, estátuas douradas de Versalhes).
- Distribuição paramétrica em anéis concêntricos elípticos ($a, b, \theta$).
- Efeito de montagem "time-lapse": os blocos flutuam do solo para sua posição com defasagem baseada em distância do centro.

---

## 3. Gestão de Memória e Performance (60 FPS Safe)

```typescript
// Regra obrigatória de descarte ao desmontar componente Three.js
useEffect(() => {
  return () => {
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material.dispose();
        }
      }
    });
    renderer.dispose();
  };
}, []);
```


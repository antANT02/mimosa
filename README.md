```markdown
# Mimosa

Editor de vídeo não-linear (NLE) e estúdio de color grading **100% local-first**, executado diretamente no navegador com **WebGL2 / GLSL**, sem envio de arquivos para servidores ou nuvem.

Projetado para unir a precisão de fluxos profissionais (como DaVinci Resolve e Adobe Premiere Pro) com uma interface limpa, responsiva e acessível para qualquer nível de editor.

## Principais Recursos

### Edição e Workspace (Estilo DAW / NLE)
- **Painéis redimensionáveis e maximizáveis:** divisórias arrastáveis entre Biblioteca, Monitor, Inspetor e Timeline, com persistência de layout no `localStorage`, botões para recolher/expandir e maximizar qualquer área (`Esc` restaura).
- **Timeline multitrack (`T1`, `V2`, `V1`, `A1`, `A2`):** zoom horizontal (`Ctrl + Scroll` e ajuste automático `Shift+Z`), ajuste de altura das trilhas (`H-` / `H+`), **Snap (`S`)**, **Marcadores (`M`)** na régua e controles individuais de **Mute (M)**, **Solo (S)** e **Lock (L)** por faixa.
- **Manipulação direta no Monitor (Gizmo):** preserva a proporção original de cada imagem ou vídeo por padrão (`Original / Contain`), com alças interativas para mover, escalar proporcionalmente, esticar largura/altura (`scaleX` / `scaleY`) e girar diretamente sobre o quadro, além de modos rápidos *Preencher* e *Esticar* e recorte (*Crop*) não destrutivo.
- **Fluxo completo de arquivos locais:** menu **Arquivo** com *Novo Projeto* (`Ctrl+N`), *Abrir Projeto `.mimosa`* (`Ctrl+O`), *Abrir Pasta Local*, *Salvar* (`Ctrl+S`) gravando direto no mesmo arquivo vinculado via File System Access API / IndexedDB e *Salvar Como* (`Ctrl+Shift+S`).

### Color Grading e Óptica (GPU WebGL2)
- **33 looks autorais** livres de marcas registradas, organizados por estética (*Skate*, *Surf*, *Sci-Fi*, *Terror*, *Indie* e *Clássicos*), com controle de intensidade mestre.
- **Curvas de Níveis (RGB & Luma):** editor de spline interativo com 4 canais independentes (**Luma**, **R**, **G**, **B**) e 5 pontos de controle processados via textura 2D LUT na GPU.
- **Color Mixer HSL Seletivo:** ajuste fino de *Matiz*, *Saturação* e *Luminância* em 8 bandas de cor (Vermelho, Laranja, Amarelo, Verde, Ciano, Azul, Roxo e Magenta).
- **Rodas de Cor:** controles **Lift / Gamma / Gain** e curva **Matte** para pretos cinematográficos.
- **LUTs 3D e óptica:** importação de arquivos `.cube`, exportação de presets `.mimosa-look`, além de grão de película, halation, bloom (Pro-Mist), vinheta e aberração cromática em tempo real.
- **Monitoramento:** histograma **RGB & Luma** ao vivo, guias de enquadramento (*Safe Zones* e regra dos terços), comparador *Antes / Depois* (Split) e captura instantânea de frame em PNG.

### Transições, Animações, Títulos e Áudio
- **15 transições reais:** Corte Seco, Dissolve, Fade Preto/Branco, Wipes direcionais, Íris Cinema, Zoom In/Out, Slides, Blur Fade e Flash, com duração ajustável e aplicação em Entrada, Saída ou Ambos.
- **10 animações de câmera:** Zoom In/Out Lento, Pan/Tilt direcionais, Respiração, Pulso e Tremor (Shake), com curvas de suavização (*Ease In-Out*, *Ease Out*, *Ease In*, *Linear*).
- **Títulos profissionais:** escolha de fonte, cor, tarja opcional para legenda e animações de entrada (*Fade*, *Slide Cima*, *Pop*, *Revelar/Typewriter*).
- **Áudio:** mixer com VU Meter estéreo animado, EQ de 3 bandas (Graves, Voz, Ar), compressor de diálogo e filtro High-Pass (90Hz).

### Atalhos Principais
| Atalho | Ação |
| --- | --- |
| `Espaço` / `K` | Reproduzir / Pausar |
| `J` / `L` | Shuttle reverso / rápido |
| `B` | Cortar clipe no playhead (Razor) |
| `Ctrl + D` | Duplicar clipe selecionado |
| `Ctrl + C` / `V` | Copiar / Colar clipe |
| `Delete` | Ripple Delete |
| `M` / `S` | Adicionar marcador / Alternar Snap |
| `Shift + Z` | Ajustar toda a timeline na tela |
| `Ctrl + S` / `Shift + S` | Salvar direto / Salvar como |
| `Ctrl + O` / `N` / `E` | Abrir / Novo / Exportar |
| `?` | Abrir guia completo de atalhos |

## Arquitetura e Tecnologias

- **Processamento 100% Client-Side:** WebGL2 / GLSL ES 3.00, Canvas 2D, Web Audio API e File System Access API.
- **Frontend:** HTML5, CSS3 com 4 temas calibrados (*Cinema*, *Claro*, *Oliva* e *OLED*), além de estrutura modular em **Next.js**, **TypeScript**, **Tailwind CSS** e **Zustand** em `src/`.
- **Segurança:** cabeçalhos CSP rígidos (`connect-src 'none'`, zero telemetria e zero upload), proteção contra *prototype pollution*, validação estrita de manifestos `.mimosa` e limites seguros para arquivos `.cube` e mídias locais.

## Estrutura do Repositório

```text
deploy-static/   # Aplicação estática pronta para publicação (index.html, _headers, security.txt)
src/             # Base modular em Next.js, TypeScript e Tailwind CSS
public/          # Identidade visual, logos e assets públicos
```

## Contato

Dúvidas, feedback ou questões de segurança: `mimosa.productions.contato@gmail.com`
```

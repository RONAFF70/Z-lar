---
tags: [z-lar, tela, visual]
status: decidido
atualizado: 2026-11-12
---

# Design system

![[logo-z-lar.svg|80]]

| Elemento | Valor | Uso |
| --- | --- | --- |
| Cor primária | Azul-petróleo `#0f4c5c` | Cabeçalho, títulos, links |
| Cor de destaque | Laranja `#c2410c` | Botões e avisos (contraste AA com branco) |
| Dourado | `#d4af37` (degradê) | Nome da marca e verificado do logo |
| Texto | `#1f2933` e `#52606d` | Leitura sobre fundo claro |
| Fundo | `#f7f9fa` com cartões brancos | Separa as seções |
| Fonte do texto | Fontes do sistema | Carregamento instantâneo ([[Requisitos não funcionais#RNF16|RNF16]]) |
| Fonte da marca | Poppins 500 e 700, guardada no site | Funciona sem internet |
| Espaçamento | Escala de 8 px | Ritmo visual |
| Cantos | 8 px | Cartões, campos e botões |

## Identidade
- **Logotipo:** opção A, "casa verificada" (casa branca com verificado dourado em um quadrado azul-petróleo). Arquivo `frontend/img/logo-z-lar.svg`.
- **Marca d'água:** telhado com a planta baixa de uma casa, em SVG, forte nas faixas escuras e suave no fundo.
- **CSS puro** em vez de Tailwind ([[Registro de decisões#D15|D15]]). Todos os valores ficam em variáveis no `:root` de `css/estilo.css`.
- Celular primeiro (mobile-first), com ajustes a partir de 768 px.

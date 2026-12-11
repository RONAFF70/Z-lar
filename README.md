# Z-Lar — Vistoria preventiva residencial

Projeto final do curso Fullstack.IA (JYNX).

A Z-Lar é uma empresa fictícia de Jundiaí (SP). Ela vende uma vistoria preventiva de casas e apartamentos por R$ 500,00, com laudo técnico consultado online e indicação de parceiros para reparos.

## Fases do projeto

| Fase | Aula do curso | Situação |
| --- | --- | --- |
| 1 | HTML (aula 1) | concluída |
| 2 | CSS (aula 3) | concluída |
| 3 | Arquitetura, Git e GitHub, design (aulas 5 e 7) | em andamento: mapa de páginas, painel do administrador e telas de login prontos; Git e GitHub em 18/11/2026 |
| 4 | JavaScript (aulas 9, 11 e 13) | concluída |
| 5 | React (aula 15) | em andamento: site migrado para React em 11/12/2026 |
| 6 | Backend e banco de dados (aulas 17, 19 e 21) | a fazer |
| 7 | WhatsApp, PIX e webhooks (aula 23) | a fazer |

## Pastas

- `frontend/` — o site em React (só React, HTML, CSS e JavaScript, sem outras bibliotecas):
  - `src/paginas/` — uma página por arquivo (`Inicio.jsx`, `Agenda.jsx`, `Conta.jsx`...)
  - `src/componentes/` — partes usadas em várias páginas (cabeçalho, rodapé, formulários)
  - `src/comum/` — funções sem tela (datas, validações, roteador, sessão)
  - `src/css/` — os estilos, um arquivo por página mais o `comum.css`
  - `public/` — imagens, fontes e o laudo de exemplo
- `backend/` — reservada para a fase de banco de dados.
- `docs/` — documentação e material de referência. Não vai para o site.
  - `docs/site-html/` — o site da Fase 4, só com HTML, CSS e JavaScript, guardado para consulta.

## Como abrir o site (Fase 5, React)

Na primeira vez, dentro da pasta `frontend/`:

```
npm install
```

Depois, sempre que for trabalhar:

```
npm run dev
```

e abra no navegador o endereço que aparecer (normalmente http://localhost:5173).

Para gerar a versão final do site (pasta `frontend/dist/`): `npm run build`.

O site antigo, sem React, ainda abre direto no navegador: `docs/site-html/index.html`.

## Documentação

A documentação completa (visão, requisitos, regras de negócio, fluxos, estrutura e telas) está no documento "Z-Lar — Documentação do Projeto". Uma cópia exportada fica em `docs/`.

## REGRAS DE GIT

1. Nunca use push --force, reset --hard, rm -rf ou qualquer comando que apague histórico.
2. Antes de cada commit (toda vez que eu usar a frase "bkp commit" suba minha atualização para o github) , me mostre em português o que mudou e a mensagem que você sugere. Só faça o commit depois do meu OK.
3. Mensagens de commit em português, curtas, no formato "adiciona...", "corrige...", "muda...".
4. Nunca envie arquivo com senha, chave ou token.
5. Antes de rodar um comando novo, explique em uma frase o que ele faz.

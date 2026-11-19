---
tags: [z-lar, estrutura]
status: decidido
atualizado: 2026-11-12
---

# Estrutura do projeto

```
projeto Z-Lar/
├── README.md
├── backup-z-lar-AAAA-MM-DD.md   backups da documentação e do código
├── frontend/                    o site
│   ├── index.html, agenda.html, conta.html, condicoes.html,
│   │   pagamento.html, area-cliente.html, admin.html
│   ├── css/estilo.css
│   ├── js/                      fase de JavaScript
│   ├── img/                     logo, marca d'água, QR Code
│   ├── fontes/                  Poppins (licença OFL)
│   └── arquivos/                laudo-exemplo.pdf
├── backend/                     API Node.js + Fastify (fase 6)
└── docs/                        documentação; nunca publicada
    └── referencias/             laudo real, só consulta
```

## Responsabilidade de cada pasta
| Pasta | O que guarda | Vai para o site? |
| --- | --- | --- |
| `frontend/` | Páginas HTML na raiz, para links simples | Sim |
| `frontend/css/` | Folha de estilo única | Sim |
| `frontend/js/` | Scripts (fase 4) | Sim |
| `frontend/img/`, `fontes/`, `arquivos/` | Imagens, fonte da marca, downloads | Sim |
| `backend/` | API, regras de negócio, acesso ao banco | Não |
| `docs/` | Documentação e referências | Não |

## Convenções de nomes
| Regra | Certo | Errado | Por quê |
| --- | --- | --- | --- |
| Minúsculas | `agenda.html` | `Agenda.html` | Servidores diferenciam maiúsculas |
| Hífen no lugar de espaço | `area-cliente.html` | `area cliente.html` | Espaço vira `%20` e quebra links |
| Sem acentos | `condicoes.html` | `condições.html` | Evita erros de codificação |
| `id` e `class` no mesmo padrão | `id="como-funciona"` | `id="ComoFunciona"` | HTML, CSS e JS coerentes |

## Padrões do HTML
UTF-8, indentação de 2 espaços, estrutura `header` → `main` → `footer` e um comentário no topo de cada arquivo.

## Evolução prevista
- **React (fase 5):** as páginas viram componentes; a migração será decidida no início da fase.
- **Backend (fase 6):** pasta `backend/` em camadas route, controller e repository.
- **Git e GitHub:** adotados a partir da aula 5.

Veja também [[Arquitetura de software]].

---
tags: [z-lar, arquitetura]
status: rascunho
atualizado: 2026-11-12
---

# Arquitetura de software

> [!warning] Rascunho para discussão
> Esta nota reúne o que **já está decidido** pelo cronograma do curso e marca com ❓ o que ainda vamos discutir. Nada aqui é final.

## O que já está definido pelo curso
| Camada | Tecnologia | Aula | Status |
| --- | --- | --- | --- |
| Frontend (hoje) | HTML e CSS puros, 7 páginas | 1 e 3 | ✅ Pronto |
| Frontend (futuro) | React, publicado na Vercel | 15 | Planejado |
| Backend | Node.js com Fastify, API REST em JSON | 17 | Planejado |
| Organização do backend | Camadas route → controller → repository | 17 | Planejado |
| Banco de dados | PostgreSQL no Neon (nuvem) | 19 | Planejado |
| Segurança | Senha com hash (bcrypt), token de sessão, rotas protegidas, CORS, variáveis de ambiente | 21 | Planejado |
| Integrações | WhatsApp (webhook), PIX (webhook), e-mail | 23 | Planejado |

## Visão geral (proposta)

```mermaid
flowchart LR
    subgraph Navegador
        C[Site do cliente<br/>React]
        A[Painel do administrador<br/>React]
    end
    subgraph Backend[API Node.js + Fastify]
        R[Rotas] --> CT[Controllers] --> RP[Repositories]
        J[Rotina de prazos<br/>15 min · 2 h · 24 h]
        MSG[Módulo de mensagens<br/>D11]
    end
    DB[(PostgreSQL<br/>Neon)]
    ST[(Armazenamento<br/>dos laudos PDF)]
    PIX[Provedor de PIX]
    WA[WhatsApp / e-mail]
    C -- JSON/HTTPS --> R
    A -- JSON/HTTPS --> R
    RP --> DB
    CT --> ST
    PIX -- webhook pagamento --> R
    MSG --> WA
    WA -- webhook resposta --> R
    J --> RP
```

## Princípios já decididos
- **Separação de responsabilidades:** a regra de negócio fica no backend, nunca só no navegador. O JavaScript do navegador só melhora a experiência (validação rápida, calendário).
- **Envio de mensagens isolado em um módulo** ([[Registro de decisões#D11|D11]], [[Requisitos não funcionais#RNF17|RNF17]]): trocar WhatsApp por e-mail não mexe no resto.
- **Laudos privados** ([[Requisitos não funcionais#RNF04|RNF04]]): o PDF nunca tem link público; o download passa pela API, que confere se o laudo é do cliente logado.
- **Concorrência de vagas** ([[Requisitos não funcionais#RNF09|RNF09]]): a reserva de uma vaga precisa ser atômica no banco, para duas pessoas não pegarem a última vaga ao mesmo tempo.

## Perguntas em aberto ❓
Veja [[Pendências e perguntas#Arquitetura de software]].

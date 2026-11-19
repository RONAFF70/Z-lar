---
tags: [z-lar, tela, moc]
status: decidido
atualizado: 2026-11-12
---

# Mapa de páginas

```mermaid
flowchart TD
    I["Início<br/>index.html"]
    subgraph Agendamento["Agendamento · etapas 1 a 4"]
        A1["1. Agenda<br/>agenda.html"] --> A2["2. Entrar ou criar conta<br/>conta.html"] --> A3["3. Imóvel e condições<br/>condicoes.html"] --> A4["4. Pagamento PIX<br/>pagamento.html"]
    end
    subgraph Cliente["Área do cliente"]
        C1["Agendamentos e reembolso<br/>area-cliente.html"] --> C2["Laudo em PDF<br/>arquivos/laudo-exemplo.pdf"]
    end
    subgraph Admin["Administração (demonstração)"]
        AD["Painel do administrador<br/>admin.html"]
    end
    I --> A1
    I --> C1
    A4 -- após o pagamento --> C1
```

| Página | Nota | Quem acessa |
| --- | --- | --- |
| Início | [[Tela - Início]] | Qualquer visitante |
| Agenda | [[Tela - Agenda]] | Qualquer visitante |
| Entrar ou criar conta | [[Tela - Conta]] | Visitante que escolheu uma data |
| Imóvel e condições | [[Tela - Imóvel e condições]] | Cliente com conta |
| Pagamento PIX | [[Tela - Pagamento]] | Cliente com conta |
| Área do cliente | [[Tela - Área do cliente]] | Cliente com conta |
| Painel do administrador | [[Tela - Painel do administrador]] | Só o administrador (sem link no menu) |

Elementos comuns: cabeçalho com logo e menu, rodapé em 3 colunas, um `<h1>` por página, `label` em todo campo e `alt` em toda imagem (RNF14). Visual em [[Design system]].

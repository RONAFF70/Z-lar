---
tags: [z-lar, fluxo]
status: decidido
atualizado: 2026-11-12
---

# Fluxo do cliente

```mermaid
flowchart TD
    A[Visitante chega ao site] --> B[Abre a agenda e escolhe uma data com vaga]
    B --> C{Tem conta?}
    C -- Sim --> D[Entra na conta]
    C -- Não --> E[Cria a conta: nome, CPF, celular, e-mail, senha]
    D --> F[Escolhe ou cadastra o imóvel]
    E --> F
    F --> G[Lê e aceita as condições]
    G --> H[Gera o PIX: 2 horas para pagar]
    H --> I{Pagou?}
    I -- Não --> J[Vaga liberada]
    I -- Sim --> K[Agendamento confirmado]
    K --> L[Confirma por WhatsApp 3 dias úteis antes]
    L --> M[Vistoria das 9h às 17h]
    M --> N[Laudo em até 3 dias úteis]
    N --> O[Consulta o laudo e contata parceiros]
```

## Passos
1. O visitante chega ao site e entende o serviço.
2. Abre a agenda e escolhe uma data com vaga, a partir do dia útil seguinte. A vaga fica bloqueada para ele por 15 minutos ([[RN - Agenda e vagas#RN37|RN37]], [[RN - Agenda e vagas#RN38|RN38]]).
3. Entra na conta ou cria uma ([[RN - Cadastro e imóveis#RN11|RN11]], [[RN - Cadastro e imóveis#RN12|RN12]]).
4. Escolhe ou cadastra o imóvel, informando se é proprietário ou inquilino ([[RN - Cadastro e imóveis#RN13|RN13]]).
5. Lê e aceita as condições de cancelamento, reembolso e faltas ([[RN - Cancelamento e reagendamento#RN20|RN20]]).
6. Gera o PIX e vê o aviso de 2 horas para pagar ([[RN - Pagamento e preço#RN16|RN16]]).
7. Paga, e o agendamento é confirmado ([[RN - Pagamento e preço#RN17|RN17]]). Se não pagar em 2 horas, a vaga é liberada.
8. 3 dias úteis antes, confirma ou reagenda pelo WhatsApp em até 24 horas ([[RN - Confirmação#RN22|RN22]], [[RN - Confirmação#RN23|RN23]]). Agendamentos com menos de 3 dias úteis de antecedência ficam confirmados no pagamento ([[RN - Confirmação#RN25|RN25]]).
9. Um profissional faz a vistoria das 9h às 17h ([[RN - Atendimento e serviço#RN06|RN06]]).
10. Em até 3 dias úteis, o administrador publica o laudo com os parceiros indicados ([[RN - Laudo e parceiros#RN09|RN09]]).
11. O cliente consulta o laudo na área do cliente e, se quiser, contata um parceiro.

Os desvios estão no [[Ciclo de vida do agendamento]].

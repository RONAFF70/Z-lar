---
tags: [z-lar, fluxo, estado]
status: decidido
atualizado: 2026-11-12
---

# Ciclo de vida do agendamento

Cada prazo vencido devolve a vaga à agenda. Os prazos de 15 minutos, 2 horas e 24 horas são controlados por uma rotina automática ([[Requisitos não funcionais#RNF10|RNF10]]).

```mermaid
stateDiagram-v2
    state "Vaga escolhida (15 min)" as Escolhida
    state "Aguardando pagamento (2 h)" as AgPag
    state "Agendamento confirmado" as Confirmado
    state "Aguardando confirmação (24 h)" as AgConf
    state "Vistoria confirmada" as VConf
    state "Vistoria realizada" as Realizada
    state "Laudo disponível" as Laudo
    state "Vaga liberada" as Liberada
    state "Cancelado" as Cancelado
    state "Falta do cliente" as Falta
    state "Reembolso solicitado" as Reembolso
    [*] --> Escolhida
    Escolhida --> AgPag: PIX gerado
    Escolhida --> Liberada: 15 min sem PIX
    AgPag --> Confirmado: pagamento aprovado
    AgPag --> Liberada: 2 h sem pagar
    Confirmado --> AgConf: 3 dias úteis antes
    Confirmado --> VConf: menos de 3 dias úteis
    AgConf --> VConf: cliente confirma
    AgConf --> Confirmado: reagenda (1 vez)
    AgConf --> Cancelado: sem resposta em 24 h
    Confirmado --> Cancelado: cliente cancela
    VConf --> Realizada
    VConf --> Falta: cliente ausente
    Falta --> VConf: reagenda (1ª falta)
    Falta --> Reembolso
    Cancelado --> Reembolso
    Realizada --> Laudo: até 3 dias úteis
    Laudo --> [*]
    Reembolso --> [*]: admin devolve em 2 dias úteis
```

## Regras envolvidas
- Reserva e liberação de vagas: [[RN - Pagamento e preço#RN16|RN16]], [[RN - Agenda e vagas#RN37|RN37]], [[RN - Agenda e vagas#RN38|RN38]]
- Confirmação: [[RN - Confirmação#RN22|RN22]], [[RN - Confirmação#RN23|RN23]], [[RN - Confirmação#RN25|RN25]]
- Cancelamento e reagendamento: [[RN - Cancelamento e reagendamento#RN18|RN18]], [[RN - Cancelamento e reagendamento#RN29|RN29]]
- Faltas: [[RN - Faltas do cliente#RN26|RN26]], [[RN - Faltas do cliente#RN27|RN27]], [[RN - Faltas do cliente#RN28|RN28]], [[RN - Faltas do cliente#RN35|RN35]]
- Reembolso: [[RN - Reembolso#RN19|RN19]], [[RN - Reembolso#RN24|RN24]], [[RN - Reembolso#RN34|RN34]]
- Laudo: [[RN - Laudo e parceiros#RN09|RN09]]

> [!tip] Uso futuro
> Na [[Modelagem de dados]], cada estado vira um valor do campo `status` do agendamento. No backend, cada seta vira uma regra de quem pode mudar o status e quando.

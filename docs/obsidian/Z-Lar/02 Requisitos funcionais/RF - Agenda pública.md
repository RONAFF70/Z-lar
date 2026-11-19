---
tags: [z-lar, requisito-funcional]
status: decidido
atualizado: 2026-11-12
---

# Requisitos funcionais: Agenda pública

O visitante vê as datas com vaga e escolhe uma, sem login.

## RF01
Exibir um calendário mensal com as datas disponíveis, sem exigir login.

**Implementa:** [[RN - Cadastro e imóveis#RN11|RN11]]

## RF02
Bloquear datas passadas, o dia atual, fins de semana e feriados.

**Implementa:** [[RN - Agenda e vagas#RN04|RN04]], [[RN - Agenda e vagas#RN15|RN15]]

## RF03
Mostrar como indisponível a data com 2 vagas ocupadas ou reservadas (PIX pendente).

**Implementa:** [[RN - Agenda e vagas#RN05|RN05]], [[RN - Pagamento e preço#RN16|RN16]]

## RF04
Mostrar quantas vagas restam em cada data disponível (1 ou 2).

**Implementa:** [[RN - Agenda e vagas#RN05|RN05]]

## RF05
Abrir o calendário apenas para os próximos 60 dias ([[RN - Agenda e vagas#RN30|RN30]]).

## RF06
Permitir escolher uma data disponível e seguir para o agendamento.

Voltar para [[Requisitos funcionais]].

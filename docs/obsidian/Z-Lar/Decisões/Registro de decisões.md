---
tags: [z-lar, decisao, adr]
status: decidido
atualizado: 2026-11-12
aliases: [ADR, Decisões]
---

# Registro de decisões

Cada decisão importante, com o motivo e o preço que se paga por ela (trade-off).

## D1
**Decisão:** Vistoria avulsa, sem planos

**Motivo:** Simplifica o sistema: sem cobrança recorrente nem renovação

**Trade-off:** Perde receita recorrente. **[P]** O laudo pode recomendar uma nova vistoria em 12 meses, mantendo a ideia de "periódica"

## D2
**Decisão:** Reparos só por indicação de parceiros no laudo

**Motivo:** A Z-Lar não assume responsabilidade pela obra

**Trade-off:** Sem controle de qualidade nem receita sobre os reparos

## D3
**Decisão:** Pagamento por PIX no fim do agendamento

**Motivo:** Reduz faltas e cancelamentos de última hora

**Trade-off:** Exige uma reserva temporária e uma política de reembolso

## D4
**Decisão:** Laudo consultado no site, após login

**Motivo:** Cria histórico e fideliza o cliente

**Trade-off:** Exige login seguro e controle de acesso: a parte mais complexa do backend

## D5
**Decisão:** Projeto em fases, com Fase 1 em várias páginas estáticas

**Motivo:** Acompanha o curso sem retrabalho

**Trade-off:** A Fase 1 é um protótipo, sem funcionamento real

## D6
**Decisão:** Cadastro só na hora de pagar

**Motivo:** O visitante vê a agenda antes de se comprometer, o que gera menos desistência

**Trade-off:** A vaga fica bloqueada desde a escolha ([[RN - Agenda e vagas#RN37|RN37]]). Um visitante que desiste prende a vaga até o prazo de reserva vencer ([[RN - Agenda e vagas#RN38|RN38]])

## D7
**Decisão:** Reserva da vaga por 2 horas após gerar o PIX

**Motivo:** Evita que um cliente que não paga bloqueie a agenda

**Trade-off:** O sistema precisa de uma rotina automática que libere as vagas vencidas (Fase 4)

## D8
**Decisão:** Atribuições profissionais abstraídas

**Motivo:** O foco do curso é software, e a empresa é fictícia

**Trade-off:** Um produto real precisaria rever as habilitações por área

## D9
**Decisão:** Confirmação obrigatória por WhatsApp, com cancelamento automático em 24 horas

**Motivo:** Reduz faltas e libera vagas que seriam perdidas

**Trade-off:** A API oficial do WhatsApp é paga e exige aprovação da Meta. Um cliente que não viu a mensagem perde a vaga

## D10
**Decisão:** RG removido do cadastro

**Motivo:** O CPF já identifica o cliente, e a LGPD pede que se colete só o necessário

**Trade-off:** Nenhum relevante para o serviço

## D11
**Decisão:** Integração real com o WhatsApp como plano (aula 23); simulação ou e-mail como reserva

**Motivo:** Evita custo e aprovação da Meta sem mudar a regra de negócio

**Trade-off:** A demonstração não mostra o canal real. O código deve isolar o envio em um único módulo, para trocar o canal depois

## D12
**Decisão:** Todos os prazos em dias úteis

**Motivo:** Uma única contagem reduz erros administrativos e financeiros

**Trade-off:** O sistema precisa de um calendário de feriados para calcular qualquer prazo

## D13
**Decisão:** Parceiros sem cadastro no sistema, indicados só no laudo

**Motivo:** Menos telas e menos dados para manter

**Trade-off:** Sem histórico de quais parceiros são mais indicados, e sem padronização dos contatos

## D14
**Decisão:** Identificação do profissional enviada ao cliente por e-mail

**Motivo:** O cliente sabe quem vai entrar na casa dele

**Trade-off:** Os dados pessoais do profissional circulam por e-mail, o que também é assunto da LGPD

## D15
**Decisão:** CSS puro em vez de Tailwind

**Motivo:** Mais simples, sem instalação nem JavaScript, e mantém o HTML limpo para o React

**Trade-off:** Mais CSS escrito à mão; o Tailwind pode ser reavaliado na fase de React

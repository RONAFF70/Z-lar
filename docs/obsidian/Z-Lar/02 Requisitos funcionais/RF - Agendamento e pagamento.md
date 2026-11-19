---
tags: [z-lar, requisito-funcional]
status: decidido
atualizado: 2026-11-12
---

# Requisitos funcionais: Agendamento e pagamento

Do login à confirmação do pagamento por PIX.

## RF07
Pedir login ou cadastro antes do pagamento, sem perder a data escolhida.

**Implementa:** [[RN - Cadastro e imóveis#RN11|RN11]]

## RF08
Permitir escolher um imóvel já cadastrado ou cadastrar um novo (endereço completo, proprietário ou inquilino).

**Implementa:** [[RN - Cadastro e imóveis#RN13|RN13]], [[RN - Cadastro e imóveis#RN14|RN14]]

## RF09
Exibir as condições do agendamento: preço, horário das 9h às 17h, acesso ao imóvel, cancelamento, reembolso e faltas.

**Implementa:** [[RN - Atendimento e serviço#RN06|RN06]], [[RN - Cancelamento e reagendamento#RN18|RN18]], [[RN - Reembolso#RN19|RN19]], [[RN - Faltas do cliente#RN26|RN26]], [[RN - Faltas do cliente#RN27|RN27]]

## RF10
Exigir o aceite expresso das condições, com uma caixa que começa desmarcada.

**Implementa:** [[RN - Cancelamento e reagendamento#RN20|RN20]]

## RF11
Verificar de novo se a vaga está livre na hora de gerar o PIX. Se não estiver, avisar e voltar à agenda.

**Implementa:** [[RN - Agenda e vagas#RN05|RN05]]

## RF12
Gerar o PIX de R$ 500,00 (código copia e cola e QR code) e reservar a vaga.

**Implementa:** [[RN - Pagamento e preço#RN03|RN03]], [[RN - Pagamento e preço#RN16|RN16]]

## RF13
Mostrar o aviso do prazo de 2 horas e o tempo restante para pagar.

**Implementa:** [[RN - Pagamento e preço#RN16|RN16]]

## RF14
Confirmar o agendamento quando o pagamento for aprovado e mostrar um resumo.

**Implementa:** [[RN - Pagamento e preço#RN17|RN17]]

## RF15
Cancelar a reserva e liberar a vaga se o pagamento não for feito em 2 horas.

**Implementa:** [[RN - Pagamento e preço#RN16|RN16]]

## RF16
Dispensar a confirmação por mensagem quando a vistoria estiver a menos de 3 dias úteis.

**Implementa:** [[RN - Confirmação#RN25|RN25]]

## RF17
Enviar um comprovante do agendamento (simulado ou por e-mail no curso).

**Implementa:** [[Registro de decisões#D11|D11]]

Voltar para [[Requisitos funcionais]].

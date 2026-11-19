---
tags: [z-lar, pendencia]
status: em-aberto
atualizado: 2026-11-12
---

# Pendências e perguntas

## Arquitetura de software
- [ ] Onde o backend vai rodar na nuvem? (A Vercel hospeda o React; o servidor Fastify precisa de outro serviço.)
- [ ] A rotina de prazos (15 min, 2 h, 24 h) roda de tempos em tempos (agendador) ou cada consulta verifica e libera o que venceu?
- [ ] Onde ficam os PDFs dos laudos: no próprio servidor ou em um serviço de armazenamento de arquivos?
- [ ] Haverá um único administrador ou vários (com nomes, para o registro de ações da RNF05)?

## Modelagem de dados
- [ ] Guardar só o status atual do agendamento ou também o histórico de cada mudança de status?
- [ ] Um imóvel pode estar ligado a mais de um cliente (por exemplo, proprietário e inquilino)?
- [ ] A mensagem de confirmação precisa guardar a resposta do cliente para auditoria?

## Plano de implementação
- [ ] Qual é a data da apresentação final?
- [ ] O que é indispensável mostrar na apresentação (o MVP final)?
- [ ] Pagamento e WhatsApp reais são obrigatórios na apresentação, ou a simulação basta?

## Outras
- [ ] Apagar os originais `qr code.png` e `laudo-de-vistoria.pdf` da raiz da pasta.
- [ ] Git e GitHub, teste dos cinco segundos e protótipo no Claude Designer, depois das aulas 5 e 7.

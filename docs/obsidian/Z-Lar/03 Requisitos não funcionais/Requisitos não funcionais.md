---
tags: [z-lar, requisito-nao-funcional]
status: decidido
atualizado: 2026-11-12
---

# Requisitos não funcionais

Requisitos não funcionais dizem **como** o sistema deve funcionar. A fase indica quando cada um passa a ser atendido (ver [[Plano de implementação]]).


## Segurança

### RNF01
Guardar senhas apenas criptografadas com hash (ex.: bcrypt), nunca em texto puro.

*Fase: 6*

### RNF02
Funcionar somente em HTTPS.

*Fase: 5*

### RNF03
Garantir que um cliente só acesse os próprios agendamentos e laudos, e que a área do administrador seja separada.

*Fase: 6*

### RNF04
Guardar os laudos em PDF em local privado. Só o próprio cliente faz o download, pela área do cliente, nunca por link público.

*Fase: 6*

### RNF05
Registrar as ações do administrador (laudos, faltas, reembolsos) com data, hora e autor.

*Fase: 6*


## Privacidade (LGPD)

### RNF06
Coletar só os dados necessários e exibir uma política de privacidade aceita no cadastro.

*Fase: 1 e 6*

### RNF07
Mostrar dados de documento sempre parcialmente ocultos (CPF do cliente, RG do profissional).

*Fase: 6*


## Pagamento

### RNF08
Usar um provedor de PIX e nunca guardar dados bancários do cliente.

*Fase: 7*


## Confiabilidade

### RNF09
Impedir que a mesma vaga seja reservada duas vezes, mesmo com acessos simultâneos.

*Fase: 6*

### RNF10
Executar uma rotina automática de contagem de tempo que libera vagas escolhidas sem PIX gerado ([[RN - Agenda e vagas#RN38|RN38]]), PIX vencidos (2 h) e confirmações sem resposta (24 h).

*Fase: 6*

### RNF11
Calcular todos os prazos em dias úteis, no horário de Brasília, usando o calendário de feriados.

*Fase: 4 e 6*

### RNF12
Fazer cópia de segurança diária do banco de dados e dos laudos.

*Fase: 6*


## Usabilidade

### RNF13
Funcionar bem em telas de celular (a partir de 360 px) até computadores.

*Fase: 2*


## Acessibilidade

### RNF14
Usar HTML semântico, texto alternativo nas imagens, rótulos nos campos e navegação por teclado, tendo a WCAG 2.1 nível AA como referência.

*Fase: 1 e 2*


## SEO local

### RNF15
Ter título e descrição únicos por página e conteúdo que cite Jundiaí e os serviços.

*Fase: 1*


## Desempenho

### RNF16
Carregar cada página em até 3 segundos em uma conexão 4G.

*Fase: 2 a 7*


## Manutenibilidade

### RNF17
Organizar o código em camadas, com o envio de mensagens isolado em um único módulo ([[Registro de decisões#D11|D11]]).

*Fase: 4 a 7*

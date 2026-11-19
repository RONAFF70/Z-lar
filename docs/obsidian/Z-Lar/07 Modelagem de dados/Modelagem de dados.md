---
tags: [z-lar, dados]
status: rascunho
atualizado: 2026-11-12
---

# Modelagem de dados

> [!warning] Rascunho para discussão
> Entidades **candidatas**, derivadas das regras de negócio já decididas. Atributos, tipos e relacionamentos serão validados na aula 19.

```mermaid
erDiagram
    CLIENTE ||--o{ IMOVEL : cadastra
    CLIENTE ||--o{ AGENDAMENTO : faz
    IMOVEL ||--o{ AGENDAMENTO : recebe
    PROFISSIONAL ||--o{ AGENDAMENTO : atende
    AGENDAMENTO ||--o| PAGAMENTO : tem
    AGENDAMENTO ||--o| LAUDO : gera
    AGENDAMENTO ||--o{ REEMBOLSO : pode_ter
    AGENDAMENTO ||--o{ MENSAGEM : envia
    CLIENTE {
        int id
        string nome_completo
        string cpf
        string celular
        string email
        string senha_hash
    }
    IMOVEL {
        int id
        int cliente_id
        string cep
        string endereco
        string vinculo "proprietario | inquilino"
    }
    AGENDAMENTO {
        int id
        int cliente_id
        int imovel_id
        int profissional_id
        date data
        string status "estados do ciclo de vida"
        int reagendamentos "máximo 1 (RN29)"
        int faltas "RN28"
        datetime reservado_ate
        datetime aceite_condicoes
    }
    PAGAMENTO {
        int id
        int agendamento_id
        decimal valor
        string codigo_pix
        datetime expira_em
        datetime pago_em
    }
    LAUDO {
        int id
        int agendamento_id
        string arquivo_pdf
        text parceiros_indicados
        datetime publicado_em
    }
    REEMBOLSO {
        int id
        int agendamento_id
        decimal valor
        string motivo
        datetime pedido_em
        datetime pago_em
    }
    PROFISSIONAL {
        int id
        string nome_completo
        string rg
        string foto
        string formacao
    }
    MENSAGEM {
        int id
        int agendamento_id
        string canal
        datetime enviada_em
        string resposta
    }
    FERIADO {
        date data
        string nome
    }
    ADMINISTRADOR {
        int id
        string email
        string senha_hash
    }
```

## Como as regras viram dados
| Regra | Onde aparece no modelo |
| --- | --- |
| [[RN - Agenda e vagas#RN05|RN05]] (2 vagas por dia) | Contagem de AGENDAMENTO por `data` com status ativo |
| [[RN - Cadastro e imóveis#RN13|RN13]] (proprietário ou inquilino) | Campo `vinculo` em IMOVEL |
| [[RN - Pagamento e preço#RN16|RN16]], [[RN - Agenda e vagas#RN38|RN38]] (prazos de reserva) | `reservado_ate` e `expira_em` |
| [[RN - Faltas do cliente#RN28|RN28]], [[RN - Cancelamento e reagendamento#RN29|RN29]] (faltas e reagendamento) | Contadores `faltas` e `reagendamentos` |
| [[RN - Laudo e parceiros#RN33|RN33]] (parceiros sem cadastro) | Texto livre `parceiros_indicados` em LAUDO |
| [[RN - Agenda e vagas#RN04|RN04]] (feriados) | Tabela FERIADO |

## Perguntas em aberto ❓
Veja [[Pendências e perguntas#Modelagem de dados]].

/*
  Z-Lar | Agenda (js/agenda.js)
  Monta o calendário de agenda.html a partir da data de hoje, seguindo as
  regras escritas na própria página:
  - só dias úteis (segunda a sexta), sem feriados
  - a data mais próxima é o dia seguinte (não há agendamento para hoje)
  - a agenda fica aberta para os próximos 60 dias
  - cada dia tem 2 vagas; dias sem vaga aparecem como "Lotado"

  A pessoa navega entre os meses que têm dias dentro dos próximos 60 dias.
  Sem JavaScript, a página continua mostrando o calendário de exemplo do HTML.

  Os feriados e as funções de data ficam em js/comum.js (carregado antes),
  porque a área do cliente também usa. As vagas ocupadas são dados de exemplo
  (seção 2). Na fase de backend, feriados e vagas virão da API.
*/

// ---------------------------------------------------------------------------
// 1. Regras da agenda
// ---------------------------------------------------------------------------

const DIAS_DE_AGENDA_ABERTA = 60;
const VAGAS_POR_DIA = 2;

// ---------------------------------------------------------------------------
// 2. Vagas já ocupadas (exemplo): data => quantas vagas foram usadas
// ---------------------------------------------------------------------------

const VAGAS_OCUPADAS = {
  '2026-12-02': 1,
  '2026-12-03': 2,
  '2026-12-09': 2,
  '2026-12-10': 1,
  '2026-12-16': 1,
  '2026-12-18': 2,
  '2026-12-29': 1,
};

// ---------------------------------------------------------------------------
// 3. Nomes dos meses
// ---------------------------------------------------------------------------

const NOMES_DOS_MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

// ---------------------------------------------------------------------------
// 4. Situação de cada dia
// ---------------------------------------------------------------------------

const primeiroDiaAberto = somarDias(hoje(), 1);
const ultimoDiaAberto = somarDias(hoje(), DIAS_DE_AGENDA_ABERTA);

// Devolve a situação do dia e quantas vagas ele tem
function situacaoDoDia(data) {
  const chave = chaveDaData(data);

  if (fimDeSemana(data)) {
    return { tipo: 'fim-de-semana' };
  }
  if (FERIADOS[chave]) {
    return { tipo: 'feriado', nome: FERIADOS[chave] };
  }
  if (data < primeiroDiaAberto || data > ultimoDiaAberto) {
    return { tipo: 'indisponivel' };
  }

  const vagas = VAGAS_POR_DIA - (VAGAS_OCUPADAS[chave] || 0);
  if (vagas <= 0) {
    return { tipo: 'lotado' };
  }
  return { tipo: 'livre', vagas: vagas };
}

// ---------------------------------------------------------------------------
// 5. Desenhar o mês na tabela
// ---------------------------------------------------------------------------

const tabela = document.querySelector('.calendario');
const legenda = tabela.querySelector('caption');
const corpoDaTabela = tabela.querySelector('tbody');

// Cria a célula de um dia conforme a situação dele
function criarCelula(data) {
  const celula = document.createElement('td');
  const situacao = situacaoDoDia(data);
  const dia = data.getDate();

  if (situacao.tipo === 'livre') {
    const textoVagas = situacao.vagas === 1 ? '1 vaga' : situacao.vagas + ' vagas';
    const link = document.createElement('a');
    // A data escolhida segue no endereço para as próximas etapas
    link.href = 'conta.html?data=' + chaveDaData(data);
    link.innerHTML = dia + '<br>' + textoVagas;
    link.setAttribute('aria-label', dia + ' de ' + NOMES_DOS_MESES[data.getMonth()].toLowerCase() + ', ' + textoVagas);
    celula.appendChild(link);
  } else if (situacao.tipo === 'lotado') {
    celula.className = 'lotado';
    celula.innerHTML = dia + '<br>Lotado';
  } else if (situacao.tipo === 'feriado') {
    celula.className = 'feriado';
    celula.innerHTML = dia + '<br>Feriado';
    celula.title = situacao.nome;
  } else {
    // Fim de semana ou fora do prazo de agendamento: só o número do dia
    celula.className = situacao.tipo;
    celula.textContent = dia;
  }
  return celula;
}

// Troca o conteúdo da tabela pelo mês pedido (mes de 0 a 11)
function desenharMes(ano, mes) {
  legenda.textContent = NOMES_DOS_MESES[mes] + ' de ' + ano;
  corpoDaTabela.innerHTML = '';

  const primeiroDoMes = new Date(ano, mes, 1);
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();

  // Células vazias antes do dia 1, para ele cair no dia da semana certo
  let linha = document.createElement('tr');
  for (let i = 0; i < primeiroDoMes.getDay(); i++) {
    linha.appendChild(document.createElement('td'));
  }

  for (let dia = 1; dia <= diasNoMes; dia++) {
    const data = new Date(ano, mes, dia);
    linha.appendChild(criarCelula(data));

    // Sábado fecha a semana: começa uma nova linha
    if (data.getDay() === 6) {
      corpoDaTabela.appendChild(linha);
      linha = document.createElement('tr');
    }
  }

  // Completa a última semana com células vazias
  if (linha.children.length > 0) {
    while (linha.children.length < 7) {
      linha.appendChild(document.createElement('td'));
    }
    corpoDaTabela.appendChild(linha);
  }
}

// ---------------------------------------------------------------------------
// 6. Navegar entre os meses
//    Só aparecem os meses com pelo menos um dia de atendimento dentro dos
//    60 dias (com vaga ou lotado). Assim, nenhum mês aparece vazio.
// ---------------------------------------------------------------------------

// Primeiro e último dia de atendimento dentro do prazo da agenda
let primeiroDiaDeAtendimento = null;
let ultimoDiaDeAtendimento = null;
for (let data = primeiroDiaAberto; data <= ultimoDiaAberto; data = somarDias(data, 1)) {
  const tipo = situacaoDoDia(data).tipo;
  if (tipo === 'livre' || tipo === 'lotado') {
    if (!primeiroDiaDeAtendimento) {
      primeiroDiaDeAtendimento = data;
    }
    ultimoDiaDeAtendimento = data;
  }
}

// Meses são contados como ano * 12 + mês, para facilitar somar e comparar
function numeroDoMes(data) {
  return data.getFullYear() * 12 + data.getMonth();
}
const primeiroMes = numeroDoMes(primeiroDiaDeAtendimento || primeiroDiaAberto);
const ultimoMes = numeroDoMes(ultimoDiaDeAtendimento || primeiroDiaAberto);
let mesExibido = primeiroMes;

// Botões de mês anterior e próximo, acima da tabela
const navegacao = document.createElement('div');
navegacao.className = 'navegacao-meses';

const botaoAnterior = document.createElement('button');
botaoAnterior.type = 'button';
botaoAnterior.textContent = '‹ Mês anterior';

const botaoProximo = document.createElement('button');
botaoProximo.type = 'button';
botaoProximo.textContent = 'Próximo mês ›';

navegacao.append(botaoAnterior, botaoProximo);
tabela.insertAdjacentElement('beforebegin', navegacao);

// Leitores de tela anunciam o novo mês quando ele muda
legenda.setAttribute('aria-live', 'polite');

// Mostra o mês atual da navegação e liga ou desliga os botões nos limites
function atualizarCalendario() {
  // Guarda qual botão estava com o foco do teclado antes de desativá-lo
  const focoNoAnterior = document.activeElement === botaoAnterior;
  const focoNoProximo = document.activeElement === botaoProximo;

  desenharMes(Math.floor(mesExibido / 12), mesExibido % 12);
  botaoAnterior.disabled = mesExibido <= primeiroMes;
  botaoProximo.disabled = mesExibido >= ultimoMes;

  // Um botão desativado perde o foco do teclado. Para a pessoa não voltar ao
  // topo da página, o foco passa para o outro botão.
  if (focoNoProximo && botaoProximo.disabled && !botaoAnterior.disabled) {
    botaoAnterior.focus();
  } else if (focoNoAnterior && botaoAnterior.disabled && !botaoProximo.disabled) {
    botaoProximo.focus();
  }
}

botaoAnterior.addEventListener('click', () => {
  mesExibido = mesExibido - 1;
  atualizarCalendario();
});

botaoProximo.addEventListener('click', () => {
  mesExibido = mesExibido + 1;
  atualizarCalendario();
});

atualizarCalendario();

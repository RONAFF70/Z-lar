/*
  Z-Lar | Datas e feriados (src/comum/datas.js)
  Usados pela agenda (dias bloqueados), pela área do cliente (prazo de
  cancelamento em dias úteis), pelo painel do administrador e pelas etapas
  do agendamento (data escolhida).
*/

/*
  Dias sem atendimento além de sábados e domingos (RN04): feriados nacionais,
  o estadual de SP, os municipais de Jundiaí e os pontos facultativos.
  Fonte: decretos da Prefeitura de Jundiaí nº 35.682/2025 (ano de 2026) e
  nº 36.753/2026 (ano de 2027). Na fase de backend, esta lista virá do
  cadastro de feriados do administrador.
*/
export const FERIADOS = {
  '2026-11-20': 'Dia da Consciência Negra',
  '2026-12-24': 'Véspera de Natal (ponto facultativo)',
  '2026-12-25': 'Natal',
  '2026-12-31': 'Véspera de Ano-Novo (ponto facultativo)',
  '2027-01-01': 'Confraternização Universal',
  '2027-02-08': 'Carnaval (ponto facultativo)',
  '2027-02-09': 'Carnaval (ponto facultativo)',
  '2027-03-25': 'Véspera da Paixão (ponto facultativo)',
  '2027-03-26': 'Paixão do Senhor',
  '2027-04-21': 'Tiradentes',
  '2027-05-01': 'Dia do Trabalho',
  '2027-05-27': 'Corpus Christi',
  '2027-07-09': 'Revolução Constitucionalista (feriado estadual)',
  '2027-08-15': 'Padroeira de Jundiaí',
  '2027-09-07': 'Independência do Brasil',
  '2027-10-12': 'Nossa Senhora Aparecida',
  '2027-10-28': 'Dia do Funcionário Público (ponto facultativo)',
  '2027-11-01': 'Todos os Santos (ponto facultativo)',
  '2027-11-02': 'Finados',
  '2027-11-15': 'Proclamação da República',
  '2027-11-20': 'Dia da Consciência Negra',
  '2027-12-24': 'Véspera de Natal (ponto facultativo)',
  '2027-12-25': 'Natal',
  '2027-12-31': 'Véspera de Ano-Novo (ponto facultativo)',
};

// Data de hoje, à meia-noite (para comparar só os dias)
export function hoje() {
  const agora = new Date();
  return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
}

// "2026-12-15" vira uma data (meia-noite daquele dia)
export function lerData(texto) {
  const [ano, mes, dia] = texto.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

// Data no formato AAAA-MM-DD, o mesmo usado na lista de feriados
export function chaveDaData(data) {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return data.getFullYear() + '-' + mes + '-' + dia;
}

// "2026-12-25" vira "25/12/2026"
export function dataBrasileira(texto) {
  const [ano, mes, dia] = texto.split('-');
  return dia + '/' + mes + '/' + ano;
}

// Soma (ou subtrai, com número negativo) dias corridos
export function somarDias(data, dias) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias);
}

// Sábado (6) ou domingo (0)
export function fimDeSemana(data) {
  return data.getDay() === 0 || data.getDay() === 6;
}

// Dia útil: de segunda a sexta e fora da lista de feriados
export function diaUtil(data) {
  return !fimDeSemana(data) && !FERIADOS[chaveDaData(data)];
}

// Volta "quantidade" dias úteis: 3 dias úteis antes de uma quinta = segunda
export function voltarDiasUteis(data, quantidade) {
  let resultado = data;
  while (quantidade > 0) {
    resultado = somarDias(resultado, -1);
    if (diaUtil(resultado)) {
      quantidade = quantidade - 1;
    }
  }
  return resultado;
}

// Texto por extenso: "terça-feira, 15 de dezembro de 2026"
export function dataPorExtenso(data) {
  return data.toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

// ---------------------------------------------------------------------------
// Data escolhida na agenda
// A agenda abre /conta?data=AAAA-MM-DD. As etapas seguintes mostram essa
// data no lugar do exemplo e a levam adiante no endereço.
// Na fase de backend, a data ficará gravada na reserva do agendamento.
// ---------------------------------------------------------------------------

// Lê a data do endereço; devolve null se não houver ou se for inválida
export function dataEscolhida() {
  const texto = new URLSearchParams(window.location.search).get('data');
  if (!texto || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return null;
  }
  const data = lerData(texto);
  // Recusa datas que não existem (2026-02-30) e datas que já passaram
  if (chaveDaData(data) !== texto || data <= hoje()) {
    return null;
  }
  return data;
}

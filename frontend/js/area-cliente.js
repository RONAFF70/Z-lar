/*
  Z-Lar | Área do cliente (js/area-cliente.js)
  1. Calcula o valor do reembolso do agendamento escolhido, conforme as
     condições aceitas no agendamento (RN18, RN19, RN26 e RN27):
     - vistoria já realizada (ou marcada para hoje), sem ausência: não há reembolso
     - 2ª ausência no mesmo agendamento: multa de 20% (R$ 400,00)
     - 1ª ausência no dia da vistoria: multa de 10% (R$ 450,00)
     - cancelamento em até 7 dias após o agendamento: reembolso integral,
       mesmo a menos de 3 dias úteis da vistoria (direito de arrependimento)
     - depois de 7 dias: só é possível cancelar até 3 dias úteis antes da
       vistoria, com taxa de 10% (R$ 450,00)
  2. Valida o formulário de pedido de reembolso.

  Nesta fase, os dados de cada agendamento ficam no próprio HTML:
    value            = data da vistoria (AAAA-MM-DD)
    data-agendado-em = dia em que o cliente fez o agendamento (AAAA-MM-DD)
    data-ausencias   = quantas vezes o cliente faltou à vistoria (0, 1 ou 2)
  O cancelamento é considerado feito hoje.
  Depende das funções de datas de js/comum.js, que é carregado antes.

  Importante: este cálculo só mostra o valor ao cliente. Na fase de backend,
  a API calcula o valor oficial e é ele que vale para a devolução por PIX.
*/

// ---------------------------------------------------------------------------
// 1. Regras de valor
// ---------------------------------------------------------------------------

const PRECO_VISTORIA = 500;
const PRAZO_ARREPENDIMENTO_DIAS = 7; // Código de Defesa do Consumidor
const PRAZO_CANCELAMENTO_DIAS_UTEIS = 3; // até 3 dias úteis antes da vistoria

// Quantos dias corridos se passaram entre duas datas
function diasEntre(dataInicial, dataFinal) {
  const UM_DIA_EM_MS = 24 * 60 * 60 * 1000;
  return Math.round((dataFinal - dataInicial) / UM_DIA_EM_MS);
}

// Devolve { permitido, valor, motivo } para um pedido de reembolso feito hoje
function calcularReembolso(dataVistoria, agendadoEm, ausencias, canceladoEm) {
  if (ausencias >= 2) {
    return { permitido: true, valor: PRECO_VISTORIA * 0.8, motivo: '(2ª ausência no mesmo agendamento: multa de 20%)' };
  }
  if (ausencias === 1) {
    return { permitido: true, valor: PRECO_VISTORIA * 0.9, motivo: '(1ª ausência no dia da vistoria: multa de 10%)' };
  }
  if (dataVistoria <= canceladoEm) {
    return { permitido: false, valor: 0, motivo: '(a vistoria já foi realizada ou é hoje: não há reembolso)' };
  }
  if (diasEntre(agendadoEm, canceladoEm) <= PRAZO_ARREPENDIMENTO_DIAS) {
    return { permitido: true, valor: PRECO_VISTORIA, motivo: '(cancelamento em até 7 dias após o agendamento)' };
  }
  const ultimoDiaParaCancelar = voltarDiasUteis(dataVistoria, PRAZO_CANCELAMENTO_DIAS_UTEIS);
  if (canceladoEm > ultimoDiaParaCancelar) {
    return { permitido: false, valor: 0, motivo: '(fora do prazo: o cancelamento vai até 3 dias úteis antes da vistoria)' };
  }
  return { permitido: true, valor: PRECO_VISTORIA * 0.9, motivo: '(cancelamento depois de 7 dias: taxa de 10%)' };
}

// 450 vira "R$ 450,00"
function formatarReais(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ---------------------------------------------------------------------------
// 2. Mostrar o valor quando o cliente escolhe o agendamento
// ---------------------------------------------------------------------------

const listaAgendamentos = document.getElementById('agendamento-reembolso');
const textoValor = document.getElementById('valor-reembolso');
const textoMotivo = document.getElementById('motivo-valor');

// Calcula o reembolso da opção escolhida; devolve null se nenhuma foi escolhida
function reembolsoDaOpcaoEscolhida() {
  const opcao = listaAgendamentos.selectedOptions[0];
  if (!opcao || !opcao.dataset.agendadoEm) {
    return null;
  }
  return calcularReembolso(
    lerData(opcao.value),
    lerData(opcao.dataset.agendadoEm),
    Number(opcao.dataset.ausencias) || 0,
    hoje()
  );
}

function mostrarValorDoReembolso() {
  const resultado = reembolsoDaOpcaoEscolhida();

  if (!resultado) {
    textoValor.textContent = '—';
    textoMotivo.textContent = '(escolha o agendamento para ver o valor)';
    return;
  }
  textoValor.textContent = resultado.permitido ? formatarReais(resultado.valor) : 'sem reembolso';
  textoMotivo.textContent = resultado.motivo;
}

listaAgendamentos.addEventListener('change', mostrarValorDoReembolso);
mostrarValorDoReembolso();

// ---------------------------------------------------------------------------
// 3. Validar o pedido de reembolso
// ---------------------------------------------------------------------------

ativarValidacao(document.querySelector('#reembolso form'), [
  {
    campo: listaAgendamentos,
    verificar: () => {
      const resultado = reembolsoDaOpcaoEscolhida();
      if (!resultado) {
        return 'Escolha o agendamento.';
      }
      return resultado.permitido ? '' : 'Não é possível pedir reembolso para este agendamento ' + resultado.motivo + '.';
    },
  },
]);

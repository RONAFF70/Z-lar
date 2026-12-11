/*
  Z-Lar | Área do cliente (src/paginas/AreaCliente.jsx) — era area-cliente.html + js/area-cliente.js
  Mostra os agendamentos, o laudo, os imóveis e o pedido de reembolso do cliente.
  Todos os dados são de exemplo. O login real vem com o backend.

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

  O cancelamento é considerado feito hoje.
  Importante: este cálculo só mostra o valor ao cliente. Na fase de backend,
  a API calcula o valor oficial e é ele que vale para a devolução por PIX.
*/

import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import { useFormulario, MensagemErro } from '../componentes/Formulario.jsx';
import { usePagina } from '../comum/pagina.js';
import { hoje, lerData, voltarDiasUteis } from '../comum/datas.js';

// ---------------------------------------------------------------------------
// 1. Dados de exemplo
// ---------------------------------------------------------------------------

/*
  Agendamentos que podem ter reembolso:
    data       = data da vistoria (AAAA-MM-DD)
    agendadoEm = dia em que o cliente fez o agendamento (AAAA-MM-DD)
    ausencias  = quantas vezes o cliente faltou à vistoria (0, 1 ou 2)
  Na fase de backend, esta lista virá da API.
*/
const AGENDAMENTOS_REEMBOLSAVEIS = [
  { data: '2026-12-15', agendadoEm: '2026-11-10', ausencias: 0, texto: '15/12/2026 | Rua Exemplo, 120' },
];

// ---------------------------------------------------------------------------
// 2. Regras de valor
// ---------------------------------------------------------------------------

const PRECO_VISTORIA = 500;
const PRAZO_ARREPENDIMENTO_DIAS = 7; // Código de Defesa do Consumidor
const PRAZO_CANCELAMENTO_DIAS_UTEIS = 3; // até 3 dias úteis antes da vistoria

// Quantos dias corridos se passaram entre duas datas
function diasEntre(dataInicial, dataFinal) {
  const UM_DIA_EM_MS = 24 * 60 * 60 * 1000;
  return Math.round((dataFinal - dataInicial) / UM_DIA_EM_MS);
}

// Devolve { permitido, valor, motivo } para um pedido de reembolso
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

// Calcula o reembolso do agendamento escolhido; devolve null se nenhum foi escolhido
function reembolsoDoAgendamento(dataEscolhida) {
  const agendamento = AGENDAMENTOS_REEMBOLSAVEIS.find((item) => item.data === dataEscolhida);
  if (!agendamento) {
    return null;
  }
  return calcularReembolso(
    lerData(agendamento.data),
    lerData(agendamento.agendadoEm),
    agendamento.ausencias,
    hoje()
  );
}

// 450 vira "R$ 450,00"
function formatarReais(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ---------------------------------------------------------------------------
// 3. Formulário de reembolso
// ---------------------------------------------------------------------------

function FormularioReembolso() {
  const form = useFormulario({ 'agendamento-reembolso': '', motivo: '' });
  const { valores, erros } = form;

  // O valor é recalculado sempre que o cliente escolhe outro agendamento
  const resultado = reembolsoDoAgendamento(valores['agendamento-reembolso']);

  function enviar(evento) {
    evento.preventDefault();
    const tudoCerto = form.validar([
      {
        campo: 'agendamento-reembolso',
        verificar: () => {
          if (!resultado) {
            return 'Escolha o agendamento.';
          }
          return resultado.permitido ? '' : 'Não é possível pedir reembolso para este agendamento ' + resultado.motivo + '.';
        },
      },
    ]);
    if (tudoCerto) {
      // Nada é salvo nesta fase: o formulário volta ao início, como se a
      // página fosse recarregada. Na fase de backend, o pedido vai para a API.
      form.limpar();
      window.scrollTo(0, 0);
    }
  }

  return (
    <form method="post" noValidate onSubmit={enviar}>
      <p>
        <label htmlFor="agendamento-reembolso">Agendamento</label><br />
        <select
          id="agendamento-reembolso" name="agendamento" required
          value={valores['agendamento-reembolso']}
          onChange={(e) => form.alterar('agendamento-reembolso', e.target.value)}
          ref={form.registrar('agendamento-reembolso')} {...form.acessibilidade('agendamento-reembolso')}
        >
          <option value="">Selecione</option>
          {AGENDAMENTOS_REEMBOLSAVEIS.map((item) => (
            <option value={item.data} key={item.data}>{item.texto}</option>
          ))}
        </select>
        <MensagemErro id="agendamento-reembolso" erros={erros} />
      </p>
      <p aria-live="polite">
        Valor a receber (exemplo):{' '}
        <strong id="valor-reembolso">
          {!resultado ? '—' : resultado.permitido ? formatarReais(resultado.valor) : 'sem reembolso'}
        </strong>{' '}
        <span id="motivo-valor">{resultado ? resultado.motivo : '(escolha o agendamento para ver o valor)'}</span>
      </p>
      <p>
        <label htmlFor="motivo">Motivo (opcional)</label><br />
        <textarea
          id="motivo" name="motivo" rows="3" cols="40"
          value={valores.motivo}
          onChange={(e) => form.alterar('motivo', e.target.value)}
        />
      </p>
      <p><button type="submit">Solicitar reembolso</button></p>
    </form>
  );
}

// ---------------------------------------------------------------------------
// 4. Página
// ---------------------------------------------------------------------------

export default function AreaCliente() {
  usePagina({
    titulo: 'Área do cliente | Z-Lar',
    descricao: 'Consulte seus agendamentos, baixe o laudo da vistoria e peça reembolsos na área do cliente Z-Lar.',
  });

  return (
    <>
      <Cabecalho paginaAtual="cliente" linkCliente="/area-cliente" />

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Sua conta</p>
          <h1>Área do cliente</h1>
        </div>
        <p>Olá, <strong>Maria Exemplo da Silva</strong> (CPF ***.456.789-**). <Link para="/">Sair</Link></p>

        <section id="agendamentos">
          <h2>Meus agendamentos</h2>
          <table>
            <caption>Histórico de vistorias</caption>
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">Imóvel</th>
                <th scope="col">Profissional</th>
                <th scope="col">Status</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>15/12/2026</td>
                <td>Rua Exemplo, 120, Centro</td>
                <td>Arq. Ana Fictícia</td>
                <td>Agendamento confirmado</td>
                <td><Link para="/agenda">Reagendar</Link> | <a href="#reembolso">Cancelar</a></td>
              </tr>
              <tr>
                <td>10/11/2026</td>
                <td>Avenida Modelo, 45, apto. 32, Vila Exemplo</td>
                <td>Eng. Carlos Fictício</td>
                <td>Laudo disponível</td>
                <td><a href="#laudo">Ver laudo</a></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section id="laudo">
          <h2>Laudo da vistoria de 10/11/2026</h2>
          <p>Imóvel: Avenida Modelo, 45, apto. 32, Vila Exemplo, Jundiaí (SP).</p>
          <p>O laudo traz o resultado da inspeção das 5 áreas (civil, mecânica, hidráulica, elétrica e automação), os reparos recomendados por prioridade e, se você pediu no agendamento, os parceiros indicados para cada um.</p>
          <p><a href="/arquivos/laudo-exemplo.pdf" download>Baixar laudo em PDF</a></p>
        </section>

        <section id="imoveis">
          <h2>Meus imóveis</h2>
          <ul>
            <li>Rua Exemplo, 120, Centro, Jundiaí (SP) | Proprietária</li>
            <li>Avenida Modelo, 45, apto. 32, Vila Exemplo, Jundiaí (SP) | Inquilina</li>
          </ul>
        </section>

        <section id="reembolso">
          <h2>Pedir reembolso</h2>
          <p>Para pedir o reembolso, o agendamento precisa estar cancelado. O valor é calculado conforme as condições aceitas no agendamento e devolvido por PIX em até 2 dias úteis.</p>
          <FormularioReembolso />
        </section>

      </main>

      <Rodape linkCliente="/area-cliente" />
    </>
  );
}

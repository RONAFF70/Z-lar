/*
  Z-Lar | Imóvel e condições (src/paginas/Condicoes.jsx) — era condicoes.html + js/condicoes.js
  O cliente escolhe ou cadastra o imóvel, lê as condições do agendamento e as aceita.
  Valida: escolha do imóvel, campos do novo imóvel (só quando a pessoa
  escolhe cadastrar um), vínculo com o imóvel e aceite das condições.
  Nenhum dado é salvo: com tudo certo, segue para o pagamento.

  Área atendida: só Jundiaí (SP), CEPs de 13200-000 a 13219-999.
*/

import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import DataEscolhida from '../componentes/DataEscolhida.jsx';
import { useFormulario, MensagemErro } from '../componentes/Formulario.jsx';
import { usePagina } from '../comum/pagina.js';
import { navegar } from '../comum/roteador.js';
import { mascaraCEP, somenteNumeros } from '../comum/validacao.js';

// --- Faixa de CEP de Jundiaí ------------------------------------------------
const CEP_JUNDIAI_INICIO = 13200000;
const CEP_JUNDIAI_FIM = 13219999;

// CEP com 8 números e dentro da faixa de Jundiaí
function cepDeJundiai(cep) {
  const numeros = somenteNumeros(cep);
  if (numeros.length !== 8) {
    return false;
  }
  const valor = Number(numeros);
  return valor >= CEP_JUNDIAI_INICIO && valor <= CEP_JUNDIAI_FIM;
}

// Campo de texto obrigatório apenas para o novo imóvel
function exigirSeNovoImovel(nome, mensagem) {
  return (v) => (v.imovel !== 'novo' || v[nome].trim() !== '' ? '' : mensagem);
}

// --- Regras de validação ----------------------------------------------------
const REGRAS = [
  {
    campo: 'imovel-cadastrado',
    verificar: (v) => (v.imovel ? '' : 'Escolha o imóvel a ser vistoriado.'),
  },
  {
    campo: 'cep',
    verificar: (v) => {
      if (v.imovel !== 'novo') {
        return '';
      }
      if (somenteNumeros(v.cep).length !== 8) {
        return 'Informe o CEP com 8 números, por exemplo 13201-000.';
      }
      if (!cepDeJundiai(v.cep)) {
        return 'Este CEP não é de Jundiaí. No momento, atendemos apenas imóveis em Jundiaí (SP).';
      }
      return '';
    },
  },
  { campo: 'rua', verificar: exigirSeNovoImovel('rua', 'Informe a rua.') },
  { campo: 'numero', verificar: exigirSeNovoImovel('numero', 'Informe o número. Se não houver, escreva "s/n".') },
  { campo: 'bairro', verificar: exigirSeNovoImovel('bairro', 'Informe o bairro.') },
  {
    campo: 'vinculo-proprietario',
    verificar: (v) => (v.vinculo ? '' : 'Informe se você é proprietário ou inquilino.'),
  },
  {
    campo: 'aceite-condicoes',
    verificar: (v) => (v['aceite-condicoes'] ? '' : 'Para continuar, aceite as condições do agendamento.'),
  },
];

// --- Página -----------------------------------------------------------------

export default function Condicoes() {
  usePagina({
    titulo: 'Imóvel e condições do agendamento | Z-Lar',
    descricao: 'Informe o imóvel a ser vistoriado e confira as condições de cancelamento, reembolso e faltas da vistoria Z-Lar.',
  });

  const form = useFormulario({
    imovel: '', cep: '', rua: '', numero: '', complemento: '', bairro: '',
    vinculo: '', 'indicar-parceiros': false, 'aceite-condicoes': false,
  });
  const { valores, erros } = form;

  // Campo de texto do novo imóvel
  function ligarCampo(id, mascara) {
    return {
      id,
      name: id,
      type: 'text',
      value: valores[id],
      onChange: (e) => form.alterar(id, mascara ? mascara(e.target.value) : e.target.value),
      ref: form.registrar(id),
      ...form.acessibilidade(id),
    };
  }

  // Opção de um grupo de radio. O erro do grupo fica na 1ª opção.
  function ligarOpcao(grupo, valor, idDaPrimeiraOpcao) {
    return {
      type: 'radio',
      name: grupo,
      value: valor,
      checked: valores[grupo] === valor,
      onChange: () => form.alterar(grupo, valor, idDaPrimeiraOpcao),
    };
  }

  function enviar(evento) {
    evento.preventDefault();
    if (form.validar(REGRAS)) {
      // Segue para o pagamento levando a data escolhida na agenda
      navegar('/pagamento' + window.location.search);
    }
  }

  return (
    <>
      <Cabecalho />

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Agendamento | etapa 3 de 4</p>
          <h1>Imóvel e condições do agendamento</h1>
        </div>
        <p>Data escolhida: <DataEscolhida />, das 9h às 17h.</p>

        <form method="post" noValidate onSubmit={enviar}>

          <section id="imovel">
            <h2>Imóvel a ser vistoriado</h2>

            <fieldset>
              <legend>Escolha o imóvel</legend>
              <p>
                <input
                  id="imovel-cadastrado" required {...ligarOpcao('imovel', 'cadastrado', 'imovel-cadastrado')}
                  ref={form.registrar('imovel-cadastrado')} {...form.acessibilidade('imovel-cadastrado')}
                />{' '}
                <label htmlFor="imovel-cadastrado">Rua Exemplo, 120, Centro, Jundiaí (SP)</label>
              </p>
              <p>
                <input id="imovel-novo" {...ligarOpcao('imovel', 'novo', 'imovel-cadastrado')} />{' '}
                <label htmlFor="imovel-novo">Cadastrar um novo imóvel (preencha os campos abaixo)</label>
              </p>
              <MensagemErro id="imovel-cadastrado" erros={erros} />
            </fieldset>

            <fieldset>
              <legend>Novo imóvel</legend>
              <p>
                <label htmlFor="cep">CEP</label><br />
                <input inputMode="numeric" maxLength="9" placeholder="00000-000" {...ligarCampo('cep', mascaraCEP)} />
                <MensagemErro id="cep" erros={erros} />
              </p>
              <p>
                <label htmlFor="rua">Rua</label><br />
                <input {...ligarCampo('rua')} />
                <MensagemErro id="rua" erros={erros} />
              </p>
              <p>
                <label htmlFor="numero">Número</label><br />
                <input {...ligarCampo('numero')} />
                <MensagemErro id="numero" erros={erros} />
              </p>
              <p>
                <label htmlFor="complemento">Complemento</label><br />
                <input placeholder="Apartamento, bloco etc." {...ligarCampo('complemento')} />
              </p>
              <p>
                <label htmlFor="bairro">Bairro</label><br />
                <input {...ligarCampo('bairro')} />
                <MensagemErro id="bairro" erros={erros} />
              </p>
              <p>
                <label htmlFor="cidade">Cidade</label><br />
                <input type="text" id="cidade" name="cidade" value="Jundiaí" readOnly />
              </p>
              <p>
                <label htmlFor="uf">UF</label><br />
                <input type="text" id="uf" name="uf" value="SP" readOnly />
              </p>
            </fieldset>

            <fieldset>
              <legend>Você é</legend>
              <p>
                <input
                  id="vinculo-proprietario" required {...ligarOpcao('vinculo', 'proprietario', 'vinculo-proprietario')}
                  ref={form.registrar('vinculo-proprietario')} {...form.acessibilidade('vinculo-proprietario')}
                />{' '}
                <label htmlFor="vinculo-proprietario">Proprietário</label>
              </p>
              <p>
                <input id="vinculo-inquilino" {...ligarOpcao('vinculo', 'inquilino', 'vinculo-proprietario')} />{' '}
                <label htmlFor="vinculo-inquilino">Inquilino</label>
              </p>
              <MensagemErro id="vinculo-proprietario" erros={erros} />
            </fieldset>
          </section>

          <section id="condicoes">
            <h2>Condições do agendamento</h2>

            <h3>Preço e pagamento</h3>
            <p>A vistoria custa R$ 500,00, pagos por PIX. Depois de gerado o código, você tem 2 horas para pagar. O agendamento só é confirmado após o pagamento.</p>

            <h3>Dia da vistoria</h3>
            <p>O profissional chega a partir das 9h, e a vistoria termina até as 17h. Uma pessoa maior de idade precisa estar no imóvel para garantir o acesso a todos os ambientes.</p>

            <h3>Confirmação</h3>
            <p>3 dias úteis antes da vistoria, você recebe uma mensagem no WhatsApp e tem 24 horas para confirmar ou reagendar. Sem resposta, o agendamento é cancelado e a vaga é liberada. Agendamentos feitos com menos de 3 dias úteis de antecedência já ficam confirmados com o pagamento.</p>

            <h3>Cancelamento e reagendamento</h3>
            <ul>
              <li>Você pode cancelar ou reagendar até 3 dias úteis antes da vistoria.</li>
              <li>O reagendamento não tem custo, mas só pode ser feito 1 vez por agendamento.</li>
            </ul>

            <h3>Reembolso</h3>
            <ul>
              <li>Cancelamento em até 7 dias após o agendamento: reembolso integral (R$ 500,00), mesmo a menos de 3 dias úteis da vistoria, desde que ela ainda não tenha sido realizada, conforme o direito de arrependimento do Código de Defesa do Consumidor.</li>
              <li>Cancelamento depois de 7 dias: reembolso com taxa de 10% (R$ 450,00).</li>
              <li>O reembolso é pedido na área do cliente e devolvido por PIX em até 2 dias úteis.</li>
            </ul>

            <h3>Ausência no dia da vistoria</h3>
            <ul>
              <li>1ª ausência: você pode reagendar ou pedir o reembolso com multa de 10% (R$ 450,00). Se você já tiver usado o reagendamento, resta apenas o reembolso.</li>
              <li>2ª ausência no mesmo agendamento: multa de 20%, sem reagendamento. Você pede o reembolso do saldo (R$ 400,00) e, se quiser, faz um novo agendamento.</li>
            </ul>

            <h3>Laudo</h3>
            <p>O laudo fica disponível na área do cliente em até 3 dias úteis após a vistoria. Se você quiser (opção abaixo), ele também indica parceiros para cada reparo. A contratação dos reparos é feita diretamente com os parceiros.</p>

            {/* Opcional: o cliente escolhe se quer a indicação de parceiros (vem desmarcada) */}
            <p>
              <input
                type="checkbox" id="indicar-parceiros" name="indicar-parceiros" value="sim"
                checked={valores['indicar-parceiros']}
                onChange={(e) => form.alterar('indicar-parceiros', e.target.checked)}
              />{' '}
              <label htmlFor="indicar-parceiros">Desejo receber, junto com o laudo técnico, a indicação de empresas parceiras para execução de eventuais serviços necessários</label>
            </p>

            <p>
              <input
                type="checkbox" id="aceite-condicoes" name="aceite-condicoes" required
                checked={valores['aceite-condicoes']}
                onChange={(e) => form.alterar('aceite-condicoes', e.target.checked)}
                ref={form.registrar('aceite-condicoes')} {...form.acessibilidade('aceite-condicoes')}
              />{' '}
              <label htmlFor="aceite-condicoes">Li e aceito as condições do agendamento</label>
            </p>
            <MensagemErro id="aceite-condicoes" erros={erros} />
          </section>

          <p><button type="submit">Gerar PIX</button></p>

        </form>

      </main>

      <Rodape />
    </>
  );
}

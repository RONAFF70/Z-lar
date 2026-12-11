/*
  Z-Lar | Painel do administrador (src/paginas/Admin.jsx) — era admin.html + js/admin.js
  Tela de DEMONSTRAÇÃO da área da empresa: agenda do dia, profissionais, faltas,
  laudos, reembolsos e feriados. Todos os dados são de exemplo.
  Esta página não tem link no menu do site: abre-se digitando o endereço /admin.

  1. Protege o painel: sem a sessão de demonstração (aberta no login do
     administrador), volta para /admin-login. "Sair" encerra a sessão.
  2. Valida os formulários do painel (campos obrigatórios).
  3. Mostra o resultado de cada ação na própria página.

  Novidade do React: as tabelas e listas são desenhadas a partir de "estados"
  (useState). Cada ação só muda o estado; o React atualiza a tela sozinho.
  Os números do resumo (laudos e reembolsos pendentes) são contados a partir
  desses estados, então nunca ficam diferentes das tabelas.

  Nesta fase, nada é salvo: ao recarregar a página, os dados de exemplo
  voltam. Na fase de backend, cada ação será enviada para a API, que grava
  no banco de dados e confere se quem pediu é mesmo o administrador.
*/

import { useEffect, useState } from 'react';
import { Marca } from '../componentes/Cabecalho.jsx';
import { RodapeRestrito } from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import { useFormulario, MensagemErro } from '../componentes/Formulario.jsx';
import { usePagina } from '../comum/pagina.js';
import { navegar } from '../comum/roteador.js';
import { encerrarSessaoAdmin, sessaoAdminAberta } from '../comum/sessao.js';
import { chaveDaData, dataBrasileira, hoje, lerData } from '../comum/datas.js';
import '../css/admin.css';

// ---------------------------------------------------------------------------
// 1. Dados de exemplo (na fase de backend, virão da API)
// ---------------------------------------------------------------------------

const PROFISSIONAIS = [
  { valor: 'carlos', nome: 'Eng. Carlos Fictício', area: 'Engenharia civil' },
  { valor: 'ana', nome: 'Arq. Ana Fictícia', area: 'Arquitetura' },
  { valor: 'bruno', nome: 'Eng. Bruno Substituto (exemplo)', area: 'Substituto' },
];

// Ordem dos profissionais na lista de escolha (igual à do site antigo)
const ORDEM_NA_ESCOLHA = ['ana', 'carlos', 'bruno'];

const VAGAS_INICIAIS = [
  { vaga: '1', cliente: 'Maria Exemplo da Silva', imovel: 'Rua Exemplo, 120, Centro', profissional: 'Arq. Ana Fictícia', status: 'Vistoria confirmada', alerta: false },
  { vaga: '2', cliente: 'João Modelo Souza', imovel: 'Rua Ilustrativa, 300, Vila Teste', profissional: 'Eng. Carlos Fictício', status: 'Vistoria confirmada', alerta: false },
];

const LAUDOS_INICIAIS = [
  { data: '2026-12-14', cliente: 'Paula Amostra Lima', profissional: 'Eng. Carlos Fictício', status: 'Vence em 17/12', alerta: true, enviado: false },
];

const REEMBOLSOS_INICIAIS = [
  { id: 1, cliente: 'Roberto Teste Alves', agendamento: '22/12/2026', motivo: 'Cancelamento em até 7 dias', valor: 'R$ 500,00', prazo: 'Vence em 16/12', pagoEm: null },
];

const FERIADOS_INICIAIS = [
  { data: '2026-11-20', nome: 'Dia da Consciência Negra (nacional)' },
  { data: '2026-12-24', nome: 'Véspera de Natal (ponto facultativo)' },
  { data: '2026-12-25', nome: 'Natal (nacional)' },
  { data: '2026-12-31', nome: 'Véspera de Ano-Novo (ponto facultativo)' },
  { data: '2027-01-01', nome: 'Confraternização Universal (nacional)' },
];

// ---------------------------------------------------------------------------
// 2. Ferramentas usadas pelos formulários
// ---------------------------------------------------------------------------

const MENSAGEM_LISTA = 'Escolha uma opção da lista.';
const MENSAGEM_CAMPO = 'Preencha este campo.';

// Regra de campo obrigatório
function obrigatorio(campo, nome, mensagem) {
  return { campo, verificar: (v) => (String(v[nome]).trim() !== '' ? '' : mensagem) };
}

// Mensagem de confirmação no fim do formulário (lida por leitores de tela)
function MensagemSucesso({ texto }) {
  if (!texto) {
    return null;
  }
  return <p className="mensagem-sucesso" role="status">{texto}</p>;
}

// Etiqueta colorida de situação
function Status({ texto, alerta }) {
  return <span className={alerta ? 'status status-alerta' : 'status'}>{texto}</span>;
}

// ---------------------------------------------------------------------------
// 3. Atribuir ou substituir profissional (RF37, RN31, RN32)
// ---------------------------------------------------------------------------

function FormularioProfissional({ vagas, aoSalvar }) {
  const form = useFormulario({ 'vistoria-profissional': '', profissional: '' });
  const { valores, erros } = form;
  const [sucesso, setSucesso] = useState('');

  function enviar(evento) {
    evento.preventDefault();
    const tudoCerto = form.validar([
      obrigatorio('vistoria-profissional', 'vistoria-profissional', MENSAGEM_LISTA),
      obrigatorio('profissional', 'profissional', MENSAGEM_LISTA),
    ]);
    if (!tudoCerto) {
      return;
    }
    const vaga = valores['vistoria-profissional'];
    const profissional = PROFISSIONAIS.find((p) => p.valor === valores.profissional).nome;
    aoSalvar(vaga, profissional);
    form.limpar();
    setSucesso('Profissional salvo na vaga ' + vaga + '. Na fase de backend, o cliente recebe o aviso por e-mail.');
  }

  return (
    <form method="post" noValidate onSubmit={enviar}>
      <p>
        <label htmlFor="vistoria-profissional">Vistoria</label><br />
        <select
          id="vistoria-profissional" name="vistoria" required
          value={valores['vistoria-profissional']}
          onChange={(e) => form.alterar('vistoria-profissional', e.target.value)}
          ref={form.registrar('vistoria-profissional')} {...form.acessibilidade('vistoria-profissional')}
        >
          <option value="">Selecione</option>
          {vagas.map((v) => <option value={v.vaga} key={v.vaga}>Vaga {v.vaga} | {v.cliente}</option>)}
        </select>
        <MensagemErro id="vistoria-profissional" erros={erros} />
      </p>
      <p>
        <label htmlFor="profissional">Profissional</label><br />
        <select
          id="profissional" name="profissional" required
          value={valores.profissional}
          onChange={(e) => form.alterar('profissional', e.target.value)}
          ref={form.registrar('profissional')} {...form.acessibilidade('profissional')}
        >
          <option value="">Selecione</option>
          {ORDEM_NA_ESCOLHA.map((valor) => (
            <option value={valor} key={valor}>{PROFISSIONAIS.find((p) => p.valor === valor).nome}</option>
          ))}
        </select>
        <MensagemErro id="profissional" erros={erros} />
      </p>
      <p>Ao salvar, o cliente recebe por e-mail o nome, a foto e parte do RG do profissional (RN31). Em caso de substituição, ele é avisado da troca (RN32).</p>
      <p><button type="submit">Salvar profissional</button></p>
      <MensagemSucesso texto={sucesso} />
    </form>
  );
}

// ---------------------------------------------------------------------------
// 4. Registrar o resultado da visita (RF38)
// ---------------------------------------------------------------------------

function FormularioResultado({ vagas, aoRegistrar }) {
  const form = useFormulario({ 'vistoria-resultado': '', resultado: '' });
  const { valores, erros } = form;
  const [sucesso, setSucesso] = useState('');

  function enviar(evento) {
    evento.preventDefault();
    const tudoCerto = form.validar([
      obrigatorio('vistoria-resultado', 'vistoria-resultado', MENSAGEM_LISTA),
      obrigatorio('resultado-realizada', 'resultado', 'Escolha uma das opções.'),
    ]);
    if (!tudoCerto) {
      return;
    }
    const vaga = valores['vistoria-resultado'];
    aoRegistrar(vaga, valores.resultado === 'falta');
    form.limpar();
    setSucesso('Resultado registrado na vaga ' + vaga + ' (veja a agenda do dia).');
  }

  // Opção do grupo "Resultado". O erro do grupo fica na 1ª opção.
  function ligarOpcao(valor) {
    return {
      type: 'radio',
      name: 'resultado',
      value: valor,
      checked: valores.resultado === valor,
      onChange: () => form.alterar('resultado', valor, 'resultado-realizada'),
    };
  }

  return (
    <form method="post" noValidate onSubmit={enviar}>
      <p>
        <label htmlFor="vistoria-resultado">Vistoria</label><br />
        <select
          id="vistoria-resultado" name="vistoria" required
          value={valores['vistoria-resultado']}
          onChange={(e) => form.alterar('vistoria-resultado', e.target.value)}
          ref={form.registrar('vistoria-resultado')} {...form.acessibilidade('vistoria-resultado')}
        >
          <option value="">Selecione</option>
          {vagas.map((v) => <option value={v.vaga} key={v.vaga}>Vaga {v.vaga} | {v.cliente}</option>)}
        </select>
        <MensagemErro id="vistoria-resultado" erros={erros} />
      </p>
      <fieldset>
        <legend>Resultado</legend>
        <p>
          <input
            id="resultado-realizada" required {...ligarOpcao('realizada')}
            ref={form.registrar('resultado-realizada')} {...form.acessibilidade('resultado-realizada')}
          />{' '}
          <label htmlFor="resultado-realizada">Vistoria realizada</label>
        </p>
        <p>
          <input id="resultado-falta" {...ligarOpcao('falta')} />{' '}
          <label htmlFor="resultado-falta">Cliente ausente: o profissional não pôde atender</label>
        </p>
        <MensagemErro id="resultado-realizada" erros={erros} />
      </fieldset>
      <p>Na 1ª falta, o cliente pode reagendar ou pedir reembolso com multa de 10%. Na 2ª falta do mesmo agendamento, a multa é de 20% e não há reagendamento (RN26 a RN28).</p>
      <p><button type="submit">Registrar resultado</button></p>
      <MensagemSucesso texto={sucesso} />
    </form>
  );
}

// ---------------------------------------------------------------------------
// 5. Enviar laudo (RF39)
// ---------------------------------------------------------------------------

function FormularioLaudo({ laudosPendentes, aoEnviar }) {
  const form = useFormulario({ 'vistoria-laudo': '', 'arquivo-laudo': '', parceiros: '' });
  const { valores, erros } = form;
  const [sucesso, setSucesso] = useState('');
  // O campo de arquivo não aceita "value" do React. Para limpá-lo, trocamos
  // a "key": o React cria um campo novo, vazio.
  const [versaoDoArquivo, setVersaoDoArquivo] = useState(0);

  function enviar(evento) {
    evento.preventDefault();
    const tudoCerto = form.validar([
      obrigatorio('vistoria-laudo', 'vistoria-laudo', MENSAGEM_LISTA),
      obrigatorio('arquivo-laudo', 'arquivo-laudo', 'Escolha o arquivo PDF do laudo.'),
    ]);
    if (!tudoCerto) {
      return;
    }
    aoEnviar(valores['vistoria-laudo']);
    form.limpar();
    setVersaoDoArquivo(versaoDoArquivo + 1);
    setSucesso('Laudo enviado. Na fase de backend, ele aparece na área do cliente.');
  }

  return (
    <form method="post" noValidate onSubmit={enviar}>
      <p>
        <label htmlFor="vistoria-laudo">Vistoria</label><br />
        <select
          id="vistoria-laudo" name="vistoria" required
          value={valores['vistoria-laudo']}
          onChange={(e) => form.alterar('vistoria-laudo', e.target.value)}
          ref={form.registrar('vistoria-laudo')} {...form.acessibilidade('vistoria-laudo')}
        >
          <option value="">Selecione</option>
          {/* O laudo enviado sai da lista de escolha */}
          {laudosPendentes.map((l) => (
            <option value={l.data} key={l.data}>{dataBrasileira(l.data)} | {l.cliente}</option>
          ))}
        </select>
        <MensagemErro id="vistoria-laudo" erros={erros} />
      </p>
      <p>
        <label htmlFor="arquivo-laudo">Arquivo do laudo (PDF)</label><br />
        <input
          type="file" id="arquivo-laudo" name="laudo" accept=".pdf" required key={versaoDoArquivo}
          onChange={(e) => form.alterar('arquivo-laudo', e.target.files.length > 0 ? e.target.files[0].name : '')}
          ref={form.registrar('arquivo-laudo')} {...form.acessibilidade('arquivo-laudo')}
        />
        <MensagemErro id="arquivo-laudo" erros={erros} />
      </p>
      <p>
        <label htmlFor="parceiros">Parceiros indicados (só se o cliente pediu no agendamento)</label><br />
        <textarea
          id="parceiros" name="parceiros" rows="3" cols="40"
          placeholder="Ex.: Hidráulica: Hidro Exemplo Serviços, (11) 0000-0001"
          value={valores.parceiros}
          onChange={(e) => form.alterar('parceiros', e.target.value)}
        />
      </p>
      <p>Ao enviar, o laudo aparece na área do cliente e ele recebe um aviso (RF33).</p>
      <p><button type="submit">Enviar laudo</button></p>
      <MensagemSucesso texto={sucesso} />
    </form>
  );
}

// ---------------------------------------------------------------------------
// 6. Cadastrar feriado (RF40)
// ---------------------------------------------------------------------------

function FormularioFeriado({ feriados, aoCadastrar }) {
  const form = useFormulario({ 'data-feriado': '', 'nome-feriado': '' });
  const { valores, erros } = form;
  const [sucesso, setSucesso] = useState('');

  function enviar(evento) {
    evento.preventDefault();
    const tudoCerto = form.validar([
      {
        campo: 'data-feriado',
        // A data do feriado não pode estar no passado nem repetida
        verificar: (v) => {
          const data = v['data-feriado'];
          if (data === '') {
            return MENSAGEM_CAMPO;
          }
          if (lerData(data) < hoje()) {
            return 'Informe uma data a partir de hoje.';
          }
          if (feriados.some((f) => f.data === data)) {
            return 'Esta data já está cadastrada.';
          }
          return '';
        },
      },
      obrigatorio('nome-feriado', 'nome-feriado', MENSAGEM_CAMPO),
    ]);
    if (!tudoCerto) {
      return;
    }
    const data = valores['data-feriado'];
    aoCadastrar({ data, nome: valores['nome-feriado'].trim() });
    form.limpar();
    setSucesso('Feriado de ' + dataBrasileira(data) + ' cadastrado. Na fase de backend, ele bloqueia a agenda.');
  }

  return (
    <form method="post" noValidate onSubmit={enviar}>
      <p>
        <label htmlFor="data-feriado">Data</label><br />
        <input
          type="date" id="data-feriado" name="data" required
          value={valores['data-feriado']}
          onChange={(e) => form.alterar('data-feriado', e.target.value)}
          ref={form.registrar('data-feriado')} {...form.acessibilidade('data-feriado')}
        />
        <MensagemErro id="data-feriado" erros={erros} />
      </p>
      <p>
        <label htmlFor="nome-feriado">Nome do feriado</label><br />
        <input
          type="text" id="nome-feriado" name="nome" required
          value={valores['nome-feriado']}
          onChange={(e) => form.alterar('nome-feriado', e.target.value)}
          ref={form.registrar('nome-feriado')} {...form.acessibilidade('nome-feriado')}
        />
        <MensagemErro id="nome-feriado" erros={erros} />
      </p>
      <p><button type="submit">Cadastrar feriado</button></p>
      <MensagemSucesso texto={sucesso} />
    </form>
  );
}

// ---------------------------------------------------------------------------
// 7. Página
// ---------------------------------------------------------------------------

export default function Admin() {
  usePagina({
    titulo: 'Painel do administrador | Z-Lar',
    descricao: 'Área restrita da equipe Z-Lar para gerenciar a agenda, os laudos e os reembolsos.',
    restrita: true,
  });

  const [vagas, setVagas] = useState(VAGAS_INICIAIS);
  const [laudos, setLaudos] = useState(LAUDOS_INICIAIS);
  const [reembolsos, setReembolsos] = useState(REEMBOLSOS_INICIAIS);
  const [feriados, setFeriados] = useState(FERIADOS_INICIAIS);

  // Sem sessão: volta para o login ("substituir" não deixa o painel no histórico)
  const sessaoAberta = sessaoAdminAberta();
  useEffect(() => {
    if (!sessaoAberta) {
      navegar('/admin-login', { substituir: true });
    }
  }, [sessaoAberta]);

  if (!sessaoAberta) {
    return null;
  }

  // Números do resumo, contados a partir das tabelas
  const laudosPendentes = laudos.filter((l) => !l.enviado);
  const reembolsosPendentes = reembolsos.filter((r) => !r.pagoEm);

  // --- Ações: cada uma só muda o estado ------------------------------------

  // Troca uma informação da vaga ("1" ou "2") na agenda do dia
  function alterarVaga(numero, mudancas) {
    setVagas(vagas.map((v) => (v.vaga === numero ? { ...v, ...mudancas } : v)));
  }

  function salvarProfissional(numero, profissional) {
    alterarVaga(numero, { profissional });
  }

  function registrarResultado(numero, clienteAusente) {
    alterarVaga(numero, {
      status: clienteAusente ? 'Cliente ausente' : 'Vistoria realizada',
      alerta: clienteAusente,
    });
  }

  function enviarLaudo(dataDaVistoria) {
    setLaudos(laudos.map((l) =>
      l.data === dataDaVistoria ? { ...l, enviado: true, status: 'Laudo enviado', alerta: false } : l
    ));
  }

  function marcarComoPago(id) {
    const hojeBr = dataBrasileira(chaveDaData(hoje()));
    setReembolsos(reembolsos.map((r) => (r.id === id ? { ...r, pagoEm: hojeBr } : r)));
  }

  // Coloca o feriado na posição certa, em ordem de data
  function cadastrarFeriado(feriado) {
    const novaLista = [...feriados, feriado];
    novaLista.sort((a, b) => (a.data < b.data ? -1 : 1));
    setFeriados(novaLista);
  }

  return (
    <>
      <header>
        <Marca subtitulo="Painel do administrador" />
        <nav aria-label="Menu do administrador">
          <ul>
            <li><a href="#agenda">Agenda</a></li>
            <li><a href="#laudos">Laudos</a></li>
            <li><a href="#reembolsos">Reembolsos</a></li>
            {/* "Sair" apaga a sessão antes de ir para a tela de login */}
            <li><Link para="/admin-login" aoClicar={encerrarSessaoAdmin}>Sair</Link></li>
          </ul>
        </nav>
      </header>

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Área restrita | demonstração</p>
          <h1>Painel do administrador</h1>
        </div>

        <p className="aviso"><strong>Tela de demonstração:</strong> o login é simulado no navegador e os dados são de exemplo; as ações aparecem na tela, mas não são salvas. Na fase de backend, só o administrador acessa esta página, com usuário e senha conferidos pelo servidor.</p>

        {/* 1. Resumo do dia */}
        <section id="resumo">
          <h2>Resumo de hoje (terça-feira, 15/12/2026)</h2>
          <div className="grade grade-4">
            <article className="card indicador">
              <strong>2 de 2</strong>
              <p>vagas ocupadas hoje</p>
            </article>
            <article className="card indicador">
              <strong id="indicador-laudos">{laudosPendentes.length}</strong>
              <p>laudo para enviar</p>
            </article>
            <article className="card indicador">
              <strong id="indicador-reembolsos">{reembolsosPendentes.length}</strong>
              <p>reembolso pendente</p>
            </article>
            <article className="card indicador">
              <strong>1</strong>
              <p>confirmação aguardando resposta</p>
            </article>
          </div>
        </section>

        {/* 2. Agenda do dia e atribuição de profissionais (RF35, RF37) */}
        <section id="agenda">
          <h2>Agenda do dia</h2>
          <table>
            <caption>Vistorias de 15/12/2026</caption>
            <thead>
              <tr>
                <th scope="col">Vaga</th>
                <th scope="col">Cliente</th>
                <th scope="col">Imóvel</th>
                <th scope="col">Profissional</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {vagas.map((v) => (
                <tr key={v.vaga}>
                  <td>{v.vaga}</td>
                  <td>{v.cliente}</td>
                  <td>{v.imovel}</td>
                  <td>{v.profissional}</td>
                  <td><Status texto={v.status} alerta={v.alerta} /></td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Atribuir ou substituir profissional</h3>
          <FormularioProfissional vagas={vagas} aoSalvar={salvarProfissional} />
        </section>

        {/* 3. Resultado da visita: realizada ou falta do cliente (RF38) */}
        <section id="resultado">
          <h2>Registrar o resultado da visita</h2>
          <FormularioResultado vagas={vagas} aoRegistrar={registrarResultado} />
        </section>

        {/* 4. Laudos a enviar (RF39) */}
        <section id="laudos">
          <h2>Laudos a enviar</h2>
          <table>
            <caption>Prazo: até 3 dias úteis após a vistoria (RN09)</caption>
            <thead>
              <tr>
                <th scope="col">Vistoria</th>
                <th scope="col">Cliente</th>
                <th scope="col">Profissional</th>
                <th scope="col">Prazo</th>
              </tr>
            </thead>
            <tbody>
              {laudos.map((l) => (
                <tr key={l.data}>
                  <td>{dataBrasileira(l.data)}</td>
                  <td>{l.cliente}</td>
                  <td>{l.profissional}</td>
                  <td><Status texto={l.status} alerta={l.alerta} /></td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Enviar laudo</h3>
          <FormularioLaudo laudosPendentes={laudosPendentes} aoEnviar={enviarLaudo} />
        </section>

        {/* 5. Reembolsos (RF41) */}
        <section id="reembolsos">
          <h2>Pedidos de reembolso</h2>
          <table>
            <caption>Devolução por PIX em até 2 dias úteis após o pedido (RN34)</caption>
            <thead>
              <tr>
                <th scope="col">Cliente</th>
                <th scope="col">Agendamento</th>
                <th scope="col">Motivo</th>
                <th scope="col">Valor</th>
                <th scope="col">Prazo</th>
                <th scope="col">Ação</th>
              </tr>
            </thead>
            <tbody>
              {reembolsos.map((r) => (
                <tr key={r.id}>
                  <td>{r.cliente}</td>
                  <td>{r.agendamento}</td>
                  <td>{r.motivo}</td>
                  <td>{r.valor}</td>
                  <td>{r.pagoEm ? <Status texto="Pago" alerta={false} /> : <Status texto={r.prazo} alerta={true} />}</td>
                  <td>
                    {/* Depois de pago, o botão dá lugar ao texto, para não marcar duas vezes */}
                    {r.pagoEm ? 'Pago em ' + r.pagoEm : (
                      <form method="post" onSubmit={(e) => { e.preventDefault(); marcarComoPago(r.id); }}>
                        <button type="submit" className="botao-pequeno">Marcar como pago</button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* 6. Profissionais e feriados (RF36, RF40) */}
        <section id="cadastros">
          <h2>Profissionais e feriados</h2>

          <h3>Profissionais</h3>
          <ul>
            {PROFISSIONAIS.map((p) => <li key={p.valor}>{p.nome} | {p.area}</li>)}
          </ul>

          <h3>Feriados cadastrados</h3>
          <ul id="lista-feriados">
            {feriados.map((f) => <li key={f.data}>{dataBrasileira(f.data)} | {f.nome}</li>)}
          </ul>

          <h3>Cadastrar feriado</h3>
          <FormularioFeriado feriados={feriados} aoCadastrar={cadastrarFeriado} />
        </section>

      </main>

      <RodapeRestrito texto="Z-Lar | Painel do administrador (demonstração). Empresa fictícia criada para o projeto do curso Fullstack.IA (JYNX)." />
    </>
  );
}

/*
  Z-Lar | Agenda (src/paginas/Agenda.jsx) — era agenda.html + js/agenda.js
  Monta o calendário a partir da data de hoje, seguindo as regras escritas
  na própria página:
  - só dias úteis (segunda a sexta), sem feriados
  - a data mais próxima é o dia seguinte (não há agendamento para hoje)
  - a agenda fica aberta para os próximos 60 dias
  - cada dia tem 2 vagas; dias sem vaga aparecem como "Lotado"

  A pessoa navega entre os meses que têm dias dentro dos próximos 60 dias.
  O mês exibido é um "estado" do React (useState): quando ele muda, o React
  desenha a tabela de novo sozinho.

  As vagas ocupadas são dados de exemplo (seção 2). Na fase de backend,
  feriados e vagas virão da API.
*/

import { useEffect, useRef, useState } from 'react';
import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import { usePagina } from '../comum/pagina.js';
import { FERIADOS, chaveDaData, fimDeSemana, hoje, somarDias } from '../comum/datas.js';
import '../css/agenda.css';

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
// 3. Nomes dos meses e dos dias da semana
// ---------------------------------------------------------------------------

const NOMES_DOS_MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const DIAS_DA_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// ---------------------------------------------------------------------------
// 4. Situação de cada dia
// ---------------------------------------------------------------------------

// Devolve a situação do dia e quantas vagas ele tem
function situacaoDoDia(data, primeiroDiaAberto, ultimoDiaAberto) {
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

// Meses são contados como ano * 12 + mês, para facilitar somar e comparar
function numeroDoMes(data) {
  return data.getFullYear() * 12 + data.getMonth();
}

// Primeiro e último mês com pelo menos um dia de atendimento (com vaga ou
// lotado) dentro dos 60 dias. Assim, nenhum mês aparece vazio.
function limitesDaAgenda() {
  const primeiroDiaAberto = somarDias(hoje(), 1);
  const ultimoDiaAberto = somarDias(hoje(), DIAS_DE_AGENDA_ABERTA);

  let primeiroDiaDeAtendimento = null;
  let ultimoDiaDeAtendimento = null;
  for (let data = primeiroDiaAberto; data <= ultimoDiaAberto; data = somarDias(data, 1)) {
    const tipo = situacaoDoDia(data, primeiroDiaAberto, ultimoDiaAberto).tipo;
    if (tipo === 'livre' || tipo === 'lotado') {
      if (!primeiroDiaDeAtendimento) {
        primeiroDiaDeAtendimento = data;
      }
      ultimoDiaDeAtendimento = data;
    }
  }

  return {
    primeiroDiaAberto,
    ultimoDiaAberto,
    primeiroMes: numeroDoMes(primeiroDiaDeAtendimento || primeiroDiaAberto),
    ultimoMes: numeroDoMes(ultimoDiaDeAtendimento || primeiroDiaAberto),
  };
}

// ---------------------------------------------------------------------------
// 5. Componentes do calendário
// ---------------------------------------------------------------------------

// Célula de um dia, conforme a situação dele
function CelulaDoDia({ data, limites }) {
  const situacao = situacaoDoDia(data, limites.primeiroDiaAberto, limites.ultimoDiaAberto);
  const dia = data.getDate();

  if (situacao.tipo === 'livre') {
    const textoVagas = situacao.vagas === 1 ? '1 vaga' : situacao.vagas + ' vagas';
    const nomeDoMes = NOMES_DOS_MESES[data.getMonth()].toLowerCase();
    return (
      <td>
        {/* A data escolhida segue no endereço para as próximas etapas */}
        <Link para={'/conta?data=' + chaveDaData(data)} aria-label={dia + ' de ' + nomeDoMes + ', ' + textoVagas}>
          {dia}<br />{textoVagas}
        </Link>
      </td>
    );
  }
  if (situacao.tipo === 'lotado') {
    return <td className="lotado">{dia}<br />Lotado</td>;
  }
  if (situacao.tipo === 'feriado') {
    return <td className="feriado" title={situacao.nome}>{dia}<br />Feriado</td>;
  }
  // Fim de semana ou fora do prazo de agendamento: só o número do dia
  return <td className={situacao.tipo}>{dia}</td>;
}

// Divide o mês em semanas: cada semana é uma lista de 7 datas (ou null,
// para as células vazias antes do dia 1 e depois do último dia)
function semanasDoMes(ano, mes) {
  const diasNoMes = new Date(ano, mes + 1, 0).getDate();
  const celulas = [];

  // Células vazias antes do dia 1, para ele cair no dia da semana certo
  for (let i = 0; i < new Date(ano, mes, 1).getDay(); i++) {
    celulas.push(null);
  }
  for (let dia = 1; dia <= diasNoMes; dia++) {
    celulas.push(new Date(ano, mes, dia));
  }
  // Completa a última semana com células vazias
  while (celulas.length % 7 !== 0) {
    celulas.push(null);
  }

  const semanas = [];
  for (let i = 0; i < celulas.length; i = i + 7) {
    semanas.push(celulas.slice(i, i + 7));
  }
  return semanas;
}

// ---------------------------------------------------------------------------
// 6. Página
// ---------------------------------------------------------------------------

export default function Agenda() {
  usePagina({
    titulo: 'Agenda | Z-Lar',
    descricao: 'Escolha a data da sua vistoria preventiva em Jundiaí. Atendimento em dias úteis, com 2 vagas por dia.',
  });

  // Calculado uma vez só, quando a página abre
  const [limites] = useState(limitesDaAgenda);
  const [mesExibido, setMesExibido] = useState(limites.primeiroMes);

  const ano = Math.floor(mesExibido / 12);
  const mes = mesExibido % 12;
  const noPrimeiroMes = mesExibido <= limites.primeiroMes;
  const noUltimoMes = mesExibido >= limites.ultimoMes;

  // Um botão desativado perde o foco do teclado. Para a pessoa não voltar ao
  // topo da página, o foco passa para o outro botão.
  const botaoAnterior = useRef(null);
  const botaoProximo = useRef(null);
  const ultimoBotaoClicado = useRef(null);

  useEffect(() => {
    if (ultimoBotaoClicado.current === 'proximo' && noUltimoMes && !noPrimeiroMes) {
      botaoAnterior.current.focus();
    } else if (ultimoBotaoClicado.current === 'anterior' && noPrimeiroMes && !noUltimoMes) {
      botaoProximo.current.focus();
    }
  }, [mesExibido, noPrimeiroMes, noUltimoMes]);

  function irParaMes(direcao) {
    ultimoBotaoClicado.current = direcao === 1 ? 'proximo' : 'anterior';
    setMesExibido(mesExibido + direcao);
  }

  return (
    <>
      <Cabecalho paginaAtual="agenda" />

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Agendamento | etapa 1 de 4</p>
          <h1>Escolha a data da vistoria</h1>
        </div>

        <section id="regras">
          <h2>Como funciona a agenda</h2>
          <ul>
            <li>As vistorias acontecem apenas em dias úteis, das 9h às 17h.</li>
            <li>A data mais próxima disponível é o dia útil seguinte. Não há agendamento para o próprio dia.</li>
            <li>A agenda fica aberta para os próximos 60 dias.</li>
            <li>Cada dia tem 2 vagas. Dias sem vaga aparecem como "Lotado".</li>
            <li>Sábados, domingos, feriados e pontos facultativos não têm atendimento.</li>
          </ul>
        </section>

        <section id="calendario">
          <h2>Datas disponíveis</h2>
          <p className="aviso"><strong>Atenção:</strong> a data escolhida fica reservada para você por 15 minutos. Se o PIX não for gerado nesse prazo, ela volta a ficar disponível.</p>

          {/* Botões de mês anterior e próximo, acima da tabela */}
          <div className="navegacao-meses">
            <button type="button" ref={botaoAnterior} disabled={noPrimeiroMes} onClick={() => irParaMes(-1)}>
              ‹ Mês anterior
            </button>
            <button type="button" ref={botaoProximo} disabled={noUltimoMes} onClick={() => irParaMes(1)}>
              Próximo mês ›
            </button>
          </div>

          <table className="calendario">
            {/* aria-live: leitores de tela anunciam o novo mês quando ele muda */}
            <caption aria-live="polite">{NOMES_DOS_MESES[mes] + ' de ' + ano}</caption>
            <thead>
              <tr>
                {DIAS_DA_SEMANA.map((dia) => <th scope="col" key={dia}>{dia}</th>)}
              </tr>
            </thead>
            <tbody>
              {semanasDoMes(ano, mes).map((semana, numeroDaSemana) => (
                <tr key={numeroDaSemana}>
                  {semana.map((data, posicao) =>
                    data
                      ? <CelulaDoDia data={data} limites={limites} key={posicao} />
                      : <td key={posicao}></td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          <p>Clique em um dia com vaga para continuar.</p>
        </section>

      </main>

      <Rodape />
    </>
  );
}

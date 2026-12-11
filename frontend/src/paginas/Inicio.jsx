/*
  Z-Lar | Página inicial (src/paginas/Inicio.jsx) — era o index.html
  Apresenta o serviço de vistoria preventiva e leva o visitante ao agendamento.
  Layout inspirado em sites de inspeção predial: faixa principal escura com marca d'água,
  cards com ícones, etapas numeradas, perguntas frequentes e faixa final de chamada.

  Novidade do React: os cards, as etapas e as perguntas, que no HTML se repetiam,
  agora são listas de dados (no início do arquivo) percorridas com .map().
  Para mudar um texto, basta alterar a lista.
*/

import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import { usePagina } from '../comum/pagina.js';
import '../css/index.css';

// --- Dados da página --------------------------------------------------------

const SINAIS = [
  { titulo: 'Manchas e mofo', texto: 'Umidade em paredes e tetos costuma indicar infiltração ou vazamento escondido.' },
  { titulo: 'Trincas e rachaduras', texto: 'Fissuras que aumentam com o tempo podem ter origem estrutural.' },
  { titulo: 'Disjuntor que desarma', texto: 'Desligamentos frequentes e tomadas quentes são sinais de sobrecarga elétrica.' },
  { titulo: 'Conta de água alta', texto: 'Um aumento sem explicação pode ser um vazamento na tubulação.' },
  { titulo: 'Imóvel com mais de 10 anos', texto: 'Instalações antigas pedem uma revisão completa, mesmo sem sinais aparentes.' },
  { titulo: 'Compra, venda ou mudança', texto: 'Conhecer o estado real do imóvel evita surpresas depois do negócio fechado.' },
];

// Cada área tem o desenho do ícone (o conteúdo do <svg>)
const AREAS = [
  {
    titulo: 'Civil',
    texto: 'Estrutura, paredes, pisos, telhado, trincas, umidade e infiltrações.',
    icone: <><rect x="3" y="4" width="18" height="16" rx="1" /><path d="M3 9h18M3 15h18M9 4v5M15 9v6M9 15v5" /></>,
  },
  {
    titulo: 'Mecânica',
    texto: 'Portões, motores, bombas e equipamentos da casa.',
    icone: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></>,
  },
  {
    titulo: 'Hidráulica',
    texto: "Tubulações, registros, caixa-d'água, esgoto e sinais de vazamento.",
    icone: <path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z" />,
  },
  {
    titulo: 'Elétrica',
    texto: 'Quadro de distribuição, disjuntores, tomadas, fiação e aterramento.',
    icone: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  },
  {
    titulo: 'Automação',
    texto: 'Sistemas automatizados, sensores, câmeras e dispositivos inteligentes.',
    icone: <><rect x="7" y="7" width="10" height="10" rx="1" /><path d="M10 7V3M14 7V3M10 21v-4M14 21v-4M7 10H3M7 14H3M21 10h-4M21 14h-4" /></>,
  },
];

const ETAPAS = [
  { titulo: 'Agende', texto: 'Escolha uma data disponível na agenda e informe o endereço do imóvel.' },
  { titulo: 'Pague', texto: 'Pague por PIX para confirmar o agendamento.' },
  { titulo: 'Confirme', texto: '3 dias úteis antes, você recebe uma mensagem para confirmar a data.' },
  { titulo: 'Receba a vistoria', texto: 'Um profissional inspeciona o imóvel, das 9h às 17h.' },
  { titulo: 'Consulte o laudo', texto: 'Em até 3 dias úteis, o laudo fica disponível na área do cliente.' },
];

const BENEFICIOS = [
  'Reparos planejados, sem pressa e com orçamento',
  'Nenhum cômodo interditado de surpresa',
  'Prioridades claras: alta, média e baixa',
  'Histórico de vistorias guardado na área do cliente',
];

const DIFERENCIAIS = [
  { titulo: 'Equipe própria', texto: 'Um engenheiro e um arquiteto. Cada profissional faz uma vistoria por dia e assina o próprio laudo.' },
  { titulo: 'Você sabe quem vai', texto: 'Antes da visita, você recebe por e-mail o nome e a foto do profissional.' },
  { titulo: 'Laudo online', texto: 'O laudo fica guardado na sua área do cliente, pronto para baixar em PDF.' },
  { titulo: 'Parceiros indicados', texto: 'Se você quiser, o laudo indica um parceiro especialista da região para cada reparo.' },
];

const PERGUNTAS = [
  { pergunta: 'Quanto custa a vistoria?', resposta: 'R$ 500,00, pagos por PIX no momento do agendamento. O agendamento só é confirmado depois do pagamento.' },
  { pergunta: 'Quanto tempo dura a vistoria?', resposta: 'O dia inteiro: o profissional chega a partir das 9h, e a vistoria termina até as 17h.' },
  { pergunta: 'Inquilino pode agendar?', resposta: 'Sim. No cadastro do imóvel, você informa se é proprietário ou inquilino.' },
  { pergunta: 'Posso cancelar ou reagendar?', resposta: 'Sim, até 3 dias úteis antes da vistoria. O reagendamento é gratuito e pode ser feito 1 vez. Cancelamentos em até 7 dias após o agendamento têm reembolso integral.' },
  { pergunta: 'A Z-Lar faz os reparos?', resposta: 'Não. Se você quiser, o laudo indica parceiros especialistas para cada área, e a contratação é feita diretamente com eles.' },
];

// --- Página -----------------------------------------------------------------

export default function Inicio() {
  usePagina({
    titulo: 'Z-Lar | Vistoria preventiva residencial em Jundiaí',
    descricao: 'Vistoria preventiva de casas e apartamentos em Jundiaí (SP): civil, mecânica, hidráulica, elétrica e automação, com laudo técnico online.',
  });

  return (
    <>
      <Cabecalho paginaAtual="inicio" />

      <main>

        {/* 1. Faixa principal, com a marca d'água da planta baixa */}
        <section id="apresentacao" className="hero">
          <p className="sobretitulo">Vistoria preventiva residencial | Jundiaí (SP)</p>
          <h1>Descubra os problemas da sua casa <span className="destaque">antes que virem urgência</span></h1>
          <p className="hero-texto">Um profissional da Z-Lar inspeciona o seu imóvel em 5 áreas e você recebe um laudo técnico completo, com os reparos recomendados por prioridade.</p>
          <p className="hero-acoes">
            <Link para="/agenda" className="botao">Agendar vistoria</Link>{' '}
            <a href="#como-funciona" className="botao botao-secundario">Ver como funciona</a>
          </p>
          <ul className="hero-lista">
            <li>Laudo online em até 3 dias úteis</li>
            <li>Engenheiro e arquiteto da equipe própria</li>
            <li>Pagamento por PIX</li>
          </ul>
        </section>

        {/* 2. Sinais de que a casa precisa de vistoria */}
        <section id="sinais" className="secao">
          <p className="sobretitulo">Fique atento</p>
          <h2>Quando sua casa precisa de uma <span className="destaque">vistoria</span>?</h2>
          <p className="secao-intro">Alguns sinais aparecem muito antes de o problema causar estragos. Se você reconhece um deles, vale a pena fazer uma vistoria preventiva.</p>
          <div className="grade grade-3">
            {SINAIS.map((sinal) => (
              <article className="card card-alerta" key={sinal.titulo}>
                <h3>{sinal.titulo}</h3>
                <p>{sinal.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Áreas inspecionadas */}
        <section id="o-que-inspecionamos" className="secao secao-clara">
          <p className="sobretitulo">Vistoria completa</p>
          <h2>O que <span className="destaque">inspecionamos</span></h2>
          <p className="secao-intro">A vistoria cobre os cinco sistemas da casa, do telhado ao quadro de energia.</p>
          <div className="grade grade-5">
            {AREAS.map((area) => (
              <article className="card card-icone" key={area.titulo}>
                <svg className="icone" viewBox="0 0 24 24" aria-hidden="true">{area.icone}</svg>
                <h3>{area.titulo}</h3>
                <p>{area.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Como funciona, em etapas numeradas */}
        <section id="como-funciona" className="secao">
          <p className="sobretitulo">Passo a passo</p>
          <h2>Como <span className="destaque">funciona</span></h2>
          <ol className="etapas">
            {ETAPAS.map((etapa) => (
              <li key={etapa.titulo}>
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
              </li>
            ))}
          </ol>
          <p className="nota nota-alerta">* A Z-Lar não executa reparos. Se você quiser, o laudo indica parceiros para cada área, e você decide se quer contratá-los.</p>
        </section>

        {/* 5. Por que prevenir */}
        <section id="por-que-prevenir" className="secao faixa-escura">
          <p className="sobretitulo">Prevenção</p>
          <h2>Prevenir custa menos do que <span className="destaque">consertar às pressas</span></h2>
          <div className="duas-colunas">
            <div>
              <p>Vazamentos escondidos, fiações antigas e pequenas trincas costumam dar sinais muito antes de causar estragos. Quando são descobertos tarde, o conserto vira urgência: custa mais caro e pode deixar cômodos da casa sem uso por dias.</p>
              <p>A vistoria preventiva mostra o estado real das instalações e indica o que precisa de atenção, para que você planeje os reparos com calma.</p>
            </div>
            <ul className="lista-check">
              {BENEFICIOS.map((beneficio) => <li key={beneficio}>{beneficio}</li>)}
            </ul>
          </div>
        </section>

        {/* 6. Diferenciais e equipe */}
        <section id="equipe" className="secao">
          <p className="sobretitulo">Por que a Z-Lar</p>
          <h2>Uma vistoria feita por quem <span className="destaque">entende de casa</span></h2>
          <div className="grade grade-4">
            {DIFERENCIAIS.map((diferencial) => (
              <article className="card" key={diferencial.titulo}>
                <h3>{diferencial.titulo}</h3>
                <p>{diferencial.texto}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 7. Perguntas frequentes: <details> abre e fecha sozinho, sem JavaScript */}
        <section id="perguntas" className="secao secao-clara">
          <p className="sobretitulo">Dúvidas</p>
          <h2>Perguntas <span className="destaque">frequentes</span></h2>
          <div className="perguntas">
            {PERGUNTAS.map((item) => (
              <details key={item.pergunta}>
                <summary>{item.pergunta}</summary>
                <p>{item.resposta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 8. Privacidade */}
        <section id="privacidade" className="secao">
          <p className="sobretitulo">LGPD</p>
          <h2>Privacidade</h2>
          <p>A Z-Lar coleta apenas os dados necessários para prestar o serviço: nome completo, CPF, celular, e-mail e o endereço do imóvel. Esses dados são usados para identificar você, agendar a vistoria, enviar avisos e emitir o laudo.</p>
          <p>Seus dados não são vendidos nem compartilhados com terceiros. O laudo só pode ser consultado por você, depois de entrar na sua conta. Os dados são tratados conforme a Lei Geral de Proteção de Dados (LGPD).</p>
        </section>

        {/* 9. Faixa final de chamada */}
        <section id="chamada" className="chamada">
          <h2>Agende sua vistoria preventiva</h2>
          <p>Datas disponíveis a partir do próximo dia útil, de segunda a sexta-feira.</p>
          <p><Link para="/agenda" className="botao">Ver datas disponíveis</Link></p>
        </section>

      </main>

      {/* Botão fixo no canto da tela */}
      <Link para="/agenda" className="botao-flutuante">Agendar vistoria</Link>

      <Rodape />
    </>
  );
}

/*
  Z-Lar | Cabeçalho (src/componentes/Cabecalho.jsx)
  No site antigo, o mesmo <header> estava copiado nas 9 páginas.
  Agora ele é escrito uma vez só e cada página diz qual item do menu
  é o dela.

  Marca: logotipo + nome, usado em todos os cabeçalhos.
  Cabecalho: cabeçalho das páginas públicas.
    paginaAtual: 'inicio', 'agenda' ou 'cliente' (marca o item no menu)
    linkCliente: para onde leva "Área do cliente" (padrão: tela de login)
*/

import Link from './Link.jsx';

export function Marca({ subtitulo = 'Vistoria preventiva residencial' }) {
  return (
    <Link para="/" className="marca">
      <img src="/img/logo-z-lar.svg" alt="" width="48" height="48" />
      <span className="marca-texto">
        <span className="marca-nome">Z-Lar</span>
        <span className="marca-sub">{subtitulo}</span>
      </span>
    </Link>
  );
}

// aria-current="page" marca, para o CSS e para leitores de tela, a página atual
function atual(item, paginaAtual) {
  return item === paginaAtual ? 'page' : undefined;
}

export default function Cabecalho({ paginaAtual, linkCliente = '/entrar' }) {
  return (
    <header>
      <Marca />
      <nav aria-label="Menu principal">
        <ul>
          <li><Link para="/" aria-current={atual('inicio', paginaAtual)}>Início</Link></li>
          <li><Link para="/#como-funciona">Como funciona</Link></li>
          <li><Link para="/agenda" aria-current={atual('agenda', paginaAtual)}>Agendar</Link></li>
          <li><Link para={linkCliente} aria-current={atual('cliente', paginaAtual)}>Área do cliente</Link></li>
        </ul>
      </nav>
    </header>
  );
}

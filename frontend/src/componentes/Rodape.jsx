/*
  Z-Lar | Rodapé (src/componentes/Rodape.jsx)
  Rodape: rodapé completo das páginas públicas (era copiado em 7 páginas).
    linkCliente: para onde leva "Área do cliente" (padrão: tela de login)
  RodapeRestrito: rodapé curto das telas do administrador.
*/

import Link from './Link.jsx';

export default function Rodape({ linkCliente = '/entrar' }) {
  return (
    <footer>
      <div className="rodape-colunas">
        <div>
          <p className="rodape-marca"><img src="/img/logo-z-lar.svg" alt="" width="36" height="36" /> Z-Lar</p>
          <p>Vistoria preventiva de casas e apartamentos em Jundiaí (SP).</p>
        </div>
        <div>
          <p className="rodape-titulo">Navegação</p>
          <ul>
            <li><Link para="/#como-funciona">Como funciona</Link></li>
            <li><Link para="/agenda">Agendar vistoria</Link></li>
            <li><Link para={linkCliente}>Área do cliente</Link></li>
            <li><Link para="/#privacidade">Política de privacidade</Link></li>
            <li><Link para="/admin-login">Acesso da equipe</Link></li>
          </ul>
        </div>
        <div>
          <p className="rodape-titulo">Contato</p>
          <p>contato@z-lar.com.br<br />(11) 0000-0000<br />Segunda a sexta, das 8h às 18h</p>
        </div>
      </div>
      <p className="rodape-final"><small>Empresa fictícia criada para o projeto do curso Fullstack.IA (JYNX).</small></p>
    </footer>
  );
}

export function RodapeRestrito({ texto }) {
  return (
    <footer>
      <p className="rodape-final"><small>{texto}</small></p>
    </footer>
  );
}

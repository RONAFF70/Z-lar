/*
  Z-Lar | Aplicação (src/App.jsx)
  Escolhe qual página desenhar a partir do endereço do navegador.
  Cada página do site antigo (arquivo .html) virou um componente em src/paginas/.
*/

import { useEffect } from 'react';
import { caminhoAtual, useEndereco } from './comum/roteador.js';
import Inicio from './paginas/Inicio.jsx';
import Agenda from './paginas/Agenda.jsx';
import Conta from './paginas/Conta.jsx';
import Condicoes from './paginas/Condicoes.jsx';
import Pagamento from './paginas/Pagamento.jsx';
import AreaCliente from './paginas/AreaCliente.jsx';
import Entrar from './paginas/Entrar.jsx';
import AdminLogin from './paginas/AdminLogin.jsx';
import Admin from './paginas/Admin.jsx';
import NaoEncontrada from './paginas/NaoEncontrada.jsx';

// Endereço => página
const ROTAS = {
  '/': Inicio,
  '/agenda': Agenda,
  '/conta': Conta,
  '/condicoes': Condicoes,
  '/pagamento': Pagamento,
  '/area-cliente': AreaCliente,
  '/entrar': Entrar,
  '/admin-login': AdminLogin,
  '/admin': Admin,
};

export default function App() {
  // Redesenha o App sempre que o endereço muda
  const endereco = useEndereco();
  const caminho = caminhoAtual();
  const Pagina = ROTAS[caminho] || NaoEncontrada;

  // Ao trocar de endereço: vai até a âncora (ex.: /#como-funciona) ou ao topo
  useEffect(() => {
    const ancora = window.location.hash.slice(1);
    const alvo = ancora ? document.getElementById(ancora) : null;
    if (alvo) {
      alvo.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [endereco]);

  // "key" faz a página começar do zero quando o endereço muda de página
  return <Pagina key={caminho} />;
}

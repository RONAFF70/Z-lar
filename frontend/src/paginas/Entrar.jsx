/*
  Z-Lar | Entrar (src/paginas/Entrar.jsx) — era entrar.html + js/login.js
  Login do cliente para acessar a área do cliente (RF20).
  Por enquanto, a validação só confere os campos; nenhuma senha é verificada.
  Fase de backend (aula 21): login real e seguro.
*/

import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import FormularioLogin from '../componentes/FormularioLogin.jsx';
import { usePagina } from '../comum/pagina.js';
import { navegar } from '../comum/roteador.js';
import '../css/login.css';

export default function Entrar() {
  usePagina({
    titulo: 'Entrar | Z-Lar',
    descricao: 'Entre na sua conta Z-Lar para ver seus agendamentos e baixar os laudos das vistorias.',
  });

  return (
    <>
      <Cabecalho paginaAtual="cliente" />

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Sua conta</p>
          <h1>Entrar na área do cliente</h1>
        </div>

        <section id="entrar" className="cartao-login">
          <h2>Acesse sua conta</h2>
          <p>Veja seus agendamentos, baixe os laudos e peça reembolsos.</p>
          <FormularioLogin
            idEmail="email" idSenha="senha"
            autoCompleteEmail="email" autoCompleteSenha="current-password"
            textoBotao="Entrar" esqueciSenha="#entrar"
            aoValidar={() => navegar('/area-cliente' + window.location.search)}
          />
          <p className="nota nota-convite">Ainda não tem conta? A conta é criada no primeiro agendamento. <Link para="/agenda">Escolha uma data</Link> para começar.</p>
        </section>

      </main>

      <Rodape />
    </>
  );
}

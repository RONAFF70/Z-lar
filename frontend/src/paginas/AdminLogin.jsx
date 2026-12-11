/*
  Z-Lar | Acesso do administrador (src/paginas/AdminLogin.jsx) — era admin-login.html + js/login.js
  Porta de entrada do painel do administrador (RF34). Não tem link no menu do site.
  Demonstração: abre a sessão de demonstração e vai para o painel; nenhuma
  senha é verificada.
  Fase de backend (aula 21): login real, senha criptografada e rota protegida (RNF01, RNF03).
*/

import { Marca } from '../componentes/Cabecalho.jsx';
import { RodapeRestrito } from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import FormularioLogin from '../componentes/FormularioLogin.jsx';
import { usePagina } from '../comum/pagina.js';
import { navegar } from '../comum/roteador.js';
import { iniciarSessaoAdmin } from '../comum/sessao.js';
import '../css/login.css';

export default function AdminLogin() {
  usePagina({
    titulo: 'Acesso do administrador | Z-Lar',
    descricao: 'Acesso restrito à equipe Z-Lar.',
    restrita: true,
  });

  function entrarNoPainel() {
    iniciarSessaoAdmin();
    navegar('/admin');
  }

  return (
    <>
      <header>
        <Marca subtitulo="Área restrita" />
        <nav aria-label="Menu">
          <ul>
            <li><Link para="/">Voltar ao site</Link></li>
          </ul>
        </nav>
      </header>

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Área restrita | demonstração</p>
          <h1>Acesso do administrador</h1>
        </div>

        <p className="aviso"><strong>Tela de demonstração:</strong> nenhuma senha é verificada. Na fase de backend, o acesso ao painel exige usuário e senha cadastrados.</p>

        <section id="acesso" className="cartao-login">
          <h2>Entrar no painel</h2>
          <FormularioLogin
            idEmail="usuario" idSenha="senha-admin" nomeEmail="usuario"
            rotuloEmail="E-mail do administrador"
            autoCompleteEmail="username" autoCompleteSenha="current-password"
            textoBotao="Entrar no painel" aoValidar={entrarNoPainel}
          />
        </section>

      </main>

      <RodapeRestrito texto="Z-Lar | Área restrita (demonstração). Empresa fictícia criada para o projeto do curso Fullstack.IA (JYNX)." />
    </>
  );
}

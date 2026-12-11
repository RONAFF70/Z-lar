/*
  Z-Lar | Entrar ou criar conta (src/paginas/Conta.jsx) — era conta.html + js/conta.js
  O cliente entra na conta ou cria uma nova antes de continuar o agendamento.
  Valida os dois formulários (RF18, RF19, RN12). Nenhum dado é salvo: com
  tudo certo, segue para as condições levando a data escolhida (?data=...).
  Na fase de backend, os dados irão para a API.
*/

import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import CampoSenha from '../componentes/CampoSenha.jsx';
import DataEscolhida from '../componentes/DataEscolhida.jsx';
import FormularioLogin from '../componentes/FormularioLogin.jsx';
import { useFormulario, MensagemErro } from '../componentes/Formulario.jsx';
import { usePagina } from '../comum/pagina.js';
import { navegar } from '../comum/roteador.js';
import {
  MENSAGEM_EMAIL, celularValido, cpfValido, emailValido, mascaraCelular, mascaraCPF, nomeCompletoValido,
} from '../comum/validacao.js';

// Próxima etapa, levando junto a data escolhida na agenda
function irParaCondicoes() {
  navegar('/condicoes' + window.location.search);
}

// --- Formulário "Criar conta" -----------------------------------------------

function FormularioCriarConta() {
  const form = useFormulario({
    nome: '', cpf: '', celular: '', email: '', senha: '', 'confirmar-senha': '', 'aceite-privacidade': false,
  });
  const { valores, erros } = form;

  // Atributos repetidos em todos os campos de texto: valor, mudança, foco e acessibilidade
  function ligarCampo(id, mascara) {
    return {
      id,
      value: valores[id],
      onChange: (e) => form.alterar(id, mascara ? mascara(e.target.value) : e.target.value),
      ref: form.registrar(id),
      ...form.acessibilidade(id),
    };
  }

  function enviar(evento) {
    evento.preventDefault();
    const tudoCerto = form.validar([
      {
        campo: 'nome',
        // Nome e sobrenome, só com letras (regra em comum/validacao.js)
        verificar: (v) => (nomeCompletoValido(v.nome) ? '' : 'Informe o nome completo (nome e sobrenome), só com letras.'),
      },
      {
        campo: 'cpf',
        verificar: (v) => (cpfValido(v.cpf) ? '' : 'CPF inválido. Confira os números.'),
      },
      {
        campo: 'celular',
        verificar: (v) => (celularValido(v.celular) ? '' : 'Informe o celular com DDD e o 9 na frente, por exemplo (11) 90000-0000.'),
      },
      {
        campo: 'email',
        verificar: (v) => (emailValido(v.email) ? '' : MENSAGEM_EMAIL),
      },
      {
        campo: 'senha',
        verificar: (v) => (v.senha.length >= 8 ? '' : 'A senha precisa ter pelo menos 8 caracteres.'),
      },
      {
        campo: 'confirmar-senha',
        verificar: (v) => (v['confirmar-senha'] !== '' && v['confirmar-senha'] === v.senha ? '' : 'As senhas não são iguais.'),
      },
      {
        campo: 'aceite-privacidade',
        verificar: (v) => (v['aceite-privacidade'] ? '' : 'Para criar a conta, aceite a política de privacidade.'),
      },
    ]);
    if (tudoCerto) {
      irParaCondicoes();
    }
  }

  return (
    <form method="post" noValidate onSubmit={enviar}>
      <p>
        <label htmlFor="nome">Nome completo</label><br />
        <input type="text" name="nome" autoComplete="name" placeholder="Nome e sobrenome" required {...ligarCampo('nome')} />
        <MensagemErro id="nome" erros={erros} />
      </p>
      <p>
        <label htmlFor="cpf">CPF</label><br />
        {/* A máscara formata enquanto a pessoa digita: 12345678909 vira 123.456.789-09 */}
        <input type="text" name="cpf" inputMode="numeric" maxLength="14" placeholder="000.000.000-00" required {...ligarCampo('cpf', mascaraCPF)} />
        <MensagemErro id="cpf" erros={erros} />
      </p>
      <p>
        <label htmlFor="celular">Celular (WhatsApp)</label><br />
        <input type="tel" name="celular" autoComplete="tel" placeholder="(11) 90000-0000" required {...ligarCampo('celular', mascaraCelular)} />
        <MensagemErro id="celular" erros={erros} />
      </p>
      <p>
        <label htmlFor="email">E-mail</label><br />
        <input type="email" name="email" autoComplete="email" required {...ligarCampo('email')} />
        <MensagemErro id="email" erros={erros} />
      </p>
      <p>
        <label htmlFor="senha">Senha (mínimo de 8 caracteres)</label><br />
        <CampoSenha name="senha" minLength="8" autoComplete="new-password" required {...ligarCampo('senha')} />
        <MensagemErro id="senha" erros={erros} />
      </p>
      <p>
        <label htmlFor="confirmar-senha">Confirmar senha</label><br />
        <CampoSenha name="confirmar-senha" minLength="8" autoComplete="new-password" required {...ligarCampo('confirmar-senha')} />
        <MensagemErro id="confirmar-senha" erros={erros} />
      </p>
      <p>
        <input
          type="checkbox" id="aceite-privacidade" name="aceite-privacidade" required
          checked={valores['aceite-privacidade']}
          onChange={(e) => form.alterar('aceite-privacidade', e.target.checked)}
          ref={form.registrar('aceite-privacidade')} {...form.acessibilidade('aceite-privacidade')}
        />{' '}
        <label htmlFor="aceite-privacidade">Li e aceito a <Link para="/#privacidade">política de privacidade</Link></label>
      </p>
      <MensagemErro id="aceite-privacidade" erros={erros} />
      <p><button type="submit">Criar conta e continuar</button></p>
    </form>
  );
}

// --- Página -----------------------------------------------------------------

export default function Conta() {
  usePagina({
    titulo: 'Entrar ou criar conta | Z-Lar',
    descricao: 'Entre na sua conta Z-Lar ou crie uma nova para concluir o agendamento da vistoria preventiva.',
  });

  return (
    <>
      <Cabecalho />

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Agendamento | etapa 2 de 4</p>
          <h1>Entre ou crie sua conta</h1>
        </div>
        <p>Data escolhida: <DataEscolhida />. Para continuar o agendamento, entre na sua conta ou crie uma nova.</p>

        <div className="duas-colunas">

          <section id="entrar">
            <h2>Já tenho conta</h2>
            <FormularioLogin
              idEmail="entrar-email" idSenha="entrar-senha"
              textoBotao="Entrar" esqueciSenha="#entrar" aoValidar={irParaCondicoes}
            />
          </section>

          <section id="criar-conta">
            <h2>Criar conta</h2>
            <FormularioCriarConta />
          </section>

        </div>

      </main>

      <Rodape />
    </>
  );
}

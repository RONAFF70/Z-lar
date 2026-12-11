/*
  Z-Lar | Formulário de login: e-mail + senha (src/componentes/FormularioLogin.jsx)
  Usado em 3 telas: conta (cliente que já tem conta), entrar (cliente) e
  admin-login (administrador). Era o ativarValidacaoLogin() do js/comum.js.
  Confere se o e-mail está no formato certo e se a senha foi preenchida.
  Atenção: não verifica se a senha está correta. Isso só é seguro no servidor,
  na fase de backend (aula 21: RF20, RF34, RNF01, RNF03).

  Propriedades:
    idEmail, idSenha   ids dos campos (cada tela tem os seus)
    nomeEmail          atributo name do campo de e-mail (padrão: "email")
    rotuloEmail        texto do rótulo do e-mail (padrão: "E-mail")
    autoCompleteEmail, autoCompleteSenha   sugestões do navegador
    textoBotao         texto do botão de envio
    esqueciSenha       mostra o link "Esqueci minha senha" (âncora da seção)
    aoValidar          o que fazer quando tudo está certo
*/

import CampoSenha from './CampoSenha.jsx';
import { useFormulario, MensagemErro } from './Formulario.jsx';
import { MENSAGEM_EMAIL, emailValido } from '../comum/validacao.js';

export default function FormularioLogin({
  idEmail, idSenha, nomeEmail = 'email', rotuloEmail = 'E-mail',
  autoCompleteEmail, autoCompleteSenha, textoBotao, esqueciSenha, aoValidar,
}) {
  const form = useFormulario({ [idEmail]: '', [idSenha]: '' });
  const { valores, erros } = form;

  function enviar(evento) {
    evento.preventDefault();
    const tudoCerto = form.validar([
      { campo: idEmail, verificar: (v) => (emailValido(v[idEmail]) ? '' : MENSAGEM_EMAIL) },
      { campo: idSenha, verificar: (v) => (v[idSenha] !== '' ? '' : 'Informe a senha.') },
    ]);
    if (tudoCerto) {
      aoValidar();
    }
  }

  return (
    <form method="post" noValidate onSubmit={enviar}>
      <p>
        <label htmlFor={idEmail}>{rotuloEmail}</label><br />
        <input
          type="email" id={idEmail} name={nomeEmail} autoComplete={autoCompleteEmail} required
          value={valores[idEmail]}
          onChange={(e) => form.alterar(idEmail, e.target.value)}
          ref={form.registrar(idEmail)} {...form.acessibilidade(idEmail)}
        />
        <MensagemErro id={idEmail} erros={erros} />
      </p>
      <p>
        <label htmlFor={idSenha}>Senha</label><br />
        <CampoSenha
          id={idSenha} name="senha" autoComplete={autoCompleteSenha} required
          value={valores[idSenha]}
          onChange={(e) => form.alterar(idSenha, e.target.value)}
          ref={form.registrar(idSenha)} {...form.acessibilidade(idSenha)}
        />
        <MensagemErro id={idSenha} erros={erros} />
      </p>
      {esqueciSenha && (
        <p><a href={esqueciSenha}>Esqueci minha senha</a> (disponível em uma próxima fase)</p>
      )}
      <p><button type="submit">{textoBotao}</button></p>
    </form>
  );
}

/*
  Z-Lar | Validação de formulários (src/componentes/Formulario.jsx)
  Faz no React o que o ativarValidacao() do js/comum.js fazia:
  - ao enviar, confere cada regra e mostra a mensagem abaixo do campo errado
  - leva o cursor ao primeiro campo com erro
  - quando a pessoa corrige o campo, a mensagem some
  - marca o campo com aria-invalid e aria-describedby (leitores de tela)

  Como usar numa página:
    const form = useFormulario({ email: '', senha: '' });
    <input id="email" value={form.valores.email}
      onChange={(e) => form.alterar('email', e.target.value)}
      ref={form.registrar('email')} {...form.acessibilidade('email')} />
    <MensagemErro id="email" erros={form.erros} />

    function enviar(evento) {
      evento.preventDefault();
      const tudoCerto = form.validar([
        { campo: 'email', verificar: (v) => (emailValido(v.email) ? '' : 'Mensagem') },
      ]);
      if (tudoCerto) { ...próximo passo... }
    }

  "campo" é o id do campo que recebe a mensagem e o foco. Num grupo de
  opções (radio), é o id da primeira opção, como no site antigo.
  "verificar" recebe todos os valores do formulário e devolve a mensagem de
  erro, ou '' se estiver certo.

  O <form> usa noValidate: desliga as mensagens do navegador para usar as nossas.
*/

import { useRef, useState } from 'react';

export function useFormulario(valoresIniciais) {
  const [valores, setValores] = useState(valoresIniciais);
  const [erros, setErros] = useState({});
  // Guarda os elementos dos campos, para poder dar foco no primeiro com erro
  const campos = useRef({});

  // Tira a mensagem de erro de um campo, se houver
  function limparErro(campo) {
    setErros((atuais) => {
      if (!atuais[campo]) {
        return atuais;
      }
      const novos = { ...atuais };
      delete novos[campo];
      return novos;
    });
  }

  // Muda um valor. A mensagem de erro do campo some quando a pessoa corrige.
  // "campoDoErro" serve para grupos de radio (o erro fica na 1ª opção).
  function alterar(nome, valor, campoDoErro = nome) {
    setValores((atuais) => ({ ...atuais, [nome]: valor }));
    limparErro(campoDoErro);
  }

  // Usado no atributo ref do campo: <input ref={form.registrar('email')} />
  function registrar(campo) {
    return (elemento) => {
      campos.current[campo] = elemento;
    };
  }

  // Confere as regras; devolve true se está tudo certo
  function validar(regras) {
    const novosErros = {};
    let primeiroCampoComErro = null;

    for (const regra of regras) {
      const mensagem = regra.verificar(valores);
      if (mensagem) {
        novosErros[regra.campo] = mensagem;
        if (!primeiroCampoComErro) {
          primeiroCampoComErro = regra.campo;
        }
      }
    }

    setErros(novosErros);
    if (primeiroCampoComErro && campos.current[primeiroCampoComErro]) {
      campos.current[primeiroCampoComErro].focus();
    }
    return primeiroCampoComErro === null;
  }

  // Volta aos valores iniciais e apaga as mensagens
  function limpar() {
    setValores(valoresIniciais);
    setErros({});
  }

  // Atributos de acessibilidade do campo, quando ele está com erro
  function acessibilidade(campo) {
    if (!erros[campo]) {
      return {};
    }
    return { 'aria-invalid': 'true', 'aria-describedby': campo + '-erro' };
  }

  return { valores, alterar, erros, registrar, validar, limpar, acessibilidade };
}

// Mensagem de erro logo abaixo do campo (só aparece se houver erro)
export function MensagemErro({ id, erros }) {
  if (!erros[id]) {
    return null;
  }
  return (
    <span className="mensagem-erro" id={id + '-erro'}>{erros[id]}</span>
  );
}

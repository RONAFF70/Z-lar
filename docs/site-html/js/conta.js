/*
  Z-Lar | Entrar ou criar conta (js/conta.js)
  Valida os dois formulários da página conta.html (RF18, RF19, RN12).
  Depende das funções de js/comum.js, que é carregado antes deste arquivo.
*/

// --- Formulário "Já tenho conta" -------------------------------------------
ativarValidacaoLogin(document.querySelector('#entrar form'));

// --- Formulário "Criar conta" ----------------------------------------------
const campoNome = document.getElementById('nome');
const campoCPF = document.getElementById('cpf');
const campoCelular = document.getElementById('celular');
const campoEmail = document.getElementById('email');
const campoSenha = document.getElementById('senha');
const campoConfirmarSenha = document.getElementById('confirmar-senha');
const campoAceite = document.getElementById('aceite-privacidade');

// Formata CPF e celular enquanto a pessoa digita
aplicarMascaraCPF(campoCPF);
aplicarMascaraCelular(campoCelular);

ativarValidacao(document.querySelector('#criar-conta form'), [
  {
    campo: campoNome,
    // Nome e sobrenome, só com letras (regra em comum.js)
    verificar: (c) =>
      nomeCompletoValido(c.value) ? '' : 'Informe o nome completo (nome e sobrenome), só com letras.',
  },
  {
    campo: campoCPF,
    verificar: (c) => (cpfValido(c.value) ? '' : 'CPF inválido. Confira os números.'),
  },
  {
    campo: campoCelular,
    verificar: (c) =>
      celularValido(c.value) ? '' : 'Informe o celular com DDD e o 9 na frente, por exemplo (11) 90000-0000.',
  },
  {
    campo: campoEmail,
    verificar: (c) =>
      emailValido(c.value) ? '' : 'Informe um e-mail válido, por exemplo nome@email.com.',
  },
  {
    campo: campoSenha,
    verificar: (c) => (c.value.length >= 8 ? '' : 'A senha precisa ter pelo menos 8 caracteres.'),
  },
  {
    campo: campoConfirmarSenha,
    verificar: (c) =>
      c.value !== '' && c.value === campoSenha.value ? '' : 'As senhas não são iguais.',
  },
  {
    campo: campoAceite,
    verificar: (c) => (c.checked ? '' : 'Para criar a conta, aceite a política de privacidade.'),
  },
]);

/*
  Z-Lar | Telas de login (js/login.js)
  Usado em entrar.html (cliente) e admin-login.html (administrador).
  Confere se o e-mail está no formato certo e se a senha foi preenchida.
  Atenção: não verifica se a senha está correta. Isso só é seguro no servidor,
  na fase de backend (aula 21: RF20, RF34, RNF01, RNF03).
*/

const formularioLogin = document.querySelector('main form');

// Login do administrador: abre a sessão de demonstração e vai para o painel
if (formularioLogin.getAttribute('action') === 'admin.html') {
  ativarValidacaoLogin(formularioLogin, () => {
    iniciarSessaoAdmin();
    window.location.href = 'admin.html';
  });
} else {
  // Login do cliente: segue para a área do cliente
  ativarValidacaoLogin(formularioLogin);
}

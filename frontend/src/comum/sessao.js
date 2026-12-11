/*
  Z-Lar | Sessão do administrador, demonstração (src/comum/sessao.js)
  Simula o "estar logado": o login do administrador grava uma marca na
  aba do navegador (sessionStorage), o painel confere essa marca e o
  "Sair" a apaga. Fechar a aba também encerra a sessão.
  ATENÇÃO: isto NÃO é segurança. Qualquer pessoa pode criar a marca pelo
  navegador. Na fase de backend, a marca será trocada pelo token devolvido
  pela API, e a API recusará pedidos sem token válido (aula 21).
*/

const CHAVE_SESSAO_ADMIN = 'z-lar-sessao-admin';

// Grava a marca de sessão (alguns navegadores bloqueiam o armazenamento)
export function iniciarSessaoAdmin() {
  try {
    sessionStorage.setItem(CHAVE_SESSAO_ADMIN, 'demonstracao');
  } catch (erro) {
    // Sem armazenamento: o painel abre mesmo assim (é só demonstração)
  }
}

// Apaga a marca de sessão
export function encerrarSessaoAdmin() {
  try {
    sessionStorage.removeItem(CHAVE_SESSAO_ADMIN);
  } catch (erro) {
    // Nada a apagar
  }
}

// Há sessão aberta? Se o navegador bloquear o armazenamento, considera que sim
export function sessaoAdminAberta() {
  try {
    return sessionStorage.getItem(CHAVE_SESSAO_ADMIN) !== null;
  } catch (erro) {
    return true;
  }
}

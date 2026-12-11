/*
  Z-Lar | Roteador (src/comum/roteador.js)
  Troca de página sem recarregar o site, usando só o JavaScript do navegador
  (History API), sem biblioteca de rotas.

  Como funciona:
  1. navegar('/agenda') muda o endereço na barra do navegador (pushState)
     e avisa o App com um evento.
  2. O App (src/App.jsx) ouve esse evento e os botões Voltar/Avançar do
     navegador (evento "popstate") e desenha a página do novo endereço.

  Endereços do site: '/', '/agenda', '/conta', '/condicoes', '/pagamento',
  '/area-cliente', '/entrar', '/admin-login' e '/admin'.
  Os endereços antigos com ".html" (ex.: agenda.html) continuam valendo.
*/

import { useEffect, useState } from 'react';

// Nome do evento que avisa o App de que o endereço mudou
const EVENTO_NAVEGACAO = 'z-lar-navegacao';

// "/agenda.html" vira "/agenda" e "/index.html" vira "/"
export function caminhoAtual() {
  const caminho = window.location.pathname.replace(/\.html$/, '');
  return caminho === '/index' ? '/' : caminho;
}

// Vai para outro endereço do site.
// "substituir: true" troca o endereço atual em vez de criar um novo no
// histórico (o botão Voltar não volta para ele).
export function navegar(endereco, { substituir = false } = {}) {
  if (substituir) {
    window.history.replaceState(null, '', endereco);
  } else {
    window.history.pushState(null, '', endereco);
  }
  window.dispatchEvent(new Event(EVENTO_NAVEGACAO));
}

// Endereço completo atual: caminho + ?busca + #âncora
function enderecoAtual() {
  return window.location.pathname + window.location.search + window.location.hash;
}

// Hook usado pelo App: devolve o endereço atual e redesenha quando ele muda
export function useEndereco() {
  const [endereco, setEndereco] = useState(enderecoAtual);

  useEffect(() => {
    const atualizar = () => setEndereco(enderecoAtual());
    window.addEventListener('popstate', atualizar);
    window.addEventListener(EVENTO_NAVEGACAO, atualizar);
    // O React roda os efeitos das páginas antes deste. Se uma página já
    // mudou o endereço ao abrir (ex.: o painel mandando para o login),
    // o aviso saiu antes de começarmos a ouvir. Por isso, confere agora.
    atualizar();
    // Ao sair, o React remove os "ouvintes" para não duplicá-los
    return () => {
      window.removeEventListener('popstate', atualizar);
      window.removeEventListener(EVENTO_NAVEGACAO, atualizar);
    };
  }, []);

  return endereco;
}

/*
  Z-Lar | Link entre páginas (src/componentes/Link.jsx)
  Um <a> comum que, ao ser clicado, troca a página pelo roteador
  (src/comum/roteador.js) em vez de recarregar o site inteiro.
  Ctrl+clique, clique do meio etc. continuam abrindo em outra aba.
  Para âncoras da mesma página (href="#laudo"), use um <a> comum.
*/

import { navegar } from '../comum/roteador.js';

export default function Link({ para, aoClicar, children, ...outrosAtributos }) {
  function tratarClique(evento) {
    if (aoClicar) {
      aoClicar(evento);
    }
    // Só o clique simples com o botão esquerdo fica com o roteador
    const cliqueEspecial = evento.button !== 0 ||
      evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey;
    if (cliqueEspecial) {
      return;
    }
    evento.preventDefault();
    navegar(para);
  }

  return (
    <a href={para} onClick={tratarClique} {...outrosAtributos}>
      {children}
    </a>
  );
}

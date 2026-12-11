/*
  Z-Lar | Título e descrição de cada página (src/comum/pagina.js)
  No site antigo, cada arquivo HTML tinha o próprio <title> e a própria
  <meta name="description">. No React há um só index.html, então cada
  página troca esses dados quando aparece na tela.
*/

import { useEffect } from 'react';

// "restrita: true" pede aos buscadores (Google etc.) que não mostrem a página
export function usePagina({ titulo, descricao, restrita = false }) {
  useEffect(() => {
    document.title = titulo;
    document.querySelector('meta[name="description"]').setAttribute('content', descricao);

    let robots = document.querySelector('meta[name="robots"]');
    if (restrita) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.name = 'robots';
        document.head.appendChild(robots);
      }
      robots.content = 'noindex, nofollow';
    } else if (robots) {
      robots.remove();
    }
  }, [titulo, descricao, restrita]);
}

/*
  Z-Lar | Ponto de partida do React (src/main.jsx)
  Carrega o CSS comum a todas as páginas e desenha o componente App
  dentro do <div id="root"> do index.html.
  O CSS de cada página é carregado pela própria página (src/paginas/).
*/

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './css/comum.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

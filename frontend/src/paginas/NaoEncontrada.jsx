/*
  Z-Lar | Página não encontrada (src/paginas/NaoEncontrada.jsx)
  Aparece quando o endereço não é de nenhuma página do site.
  Novidade da Fase 5: no site antigo, o próprio servidor mostrava o erro.
*/

import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import { usePagina } from '../comum/pagina.js';

export default function NaoEncontrada() {
  usePagina({
    titulo: 'Página não encontrada | Z-Lar',
    descricao: 'O endereço procurado não existe no site da Z-Lar.',
  });

  return (
    <>
      <Cabecalho />
      <main>
        <div className="faixa-titulo">
          <p className="sobretitulo">Erro 404</p>
          <h1>Página não encontrada</h1>
        </div>
        <p>O endereço digitado não existe. <Link para="/">Volte para a página inicial</Link> ou <Link para="/agenda">escolha uma data</Link> para a sua vistoria.</p>
      </main>
      <Rodape />
    </>
  );
}

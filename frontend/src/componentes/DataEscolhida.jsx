/*
  Z-Lar | Data escolhida na agenda (src/componentes/DataEscolhida.jsx)
  Mostra a data que veio da agenda (?data=AAAA-MM-DD no endereço).
  Sem data válida, mostra a data de exemplo e a palavra "(exemplo)".
    negrito: true usa <strong> (conta e condições); false usa <span> (pagamento)
    marcarExemplo: false não escreve "(exemplo)" (resumo do pagamento)
*/

import { dataEscolhida, dataPorExtenso } from '../comum/datas.js';

const DATA_DE_EXEMPLO = 'terça-feira, 15 de dezembro de 2026';

export default function DataEscolhida({ negrito = true, marcarExemplo = true }) {
  const data = dataEscolhida();
  const texto = data ? dataPorExtenso(data) : DATA_DE_EXEMPLO;
  const Etiqueta = negrito ? 'strong' : 'span';

  return (
    <>
      <Etiqueta className="data-escolhida">{texto}</Etiqueta>
      {!data && marcarExemplo && <span className="data-exemplo"> (exemplo)</span>}
    </>
  );
}

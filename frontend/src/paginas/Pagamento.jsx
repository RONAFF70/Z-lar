/*
  Z-Lar | Pagamento por PIX (src/paginas/Pagamento.jsx) — era pagamento.html + js/pagamento.js
  Mostra o PIX de R$ 500,00 e o prazo de 2 horas para pagar.
  1. Botão "Copiar código" do PIX copia e cola
  2. Contagem regressiva do prazo de 2 horas. Quando o prazo acaba, o QR
     Code, o código e o botão "Já fiz o pagamento" somem.

  O QR Code e o código são de exemplo. A confirmação automática vem com o backend.
*/

import { useEffect, useRef, useState } from 'react';
import Cabecalho from '../componentes/Cabecalho.jsx';
import Rodape from '../componentes/Rodape.jsx';
import Link from '../componentes/Link.jsx';
import DataEscolhida from '../componentes/DataEscolhida.jsx';
import { usePagina } from '../comum/pagina.js';
import '../css/pagamento.css';

const CODIGO_PIX_EXEMPLO =
  '00020126580014BR.GOV.BCB.PIX0136codigo-ficticio-z-lar-exemplo520400005303986540650000.005802BR5905ZLAR6007JUNDIAI6304ABCD';

// Prazo de 2 horas, contado a partir de quando a página abre.
// Na fase de backend, o horário-limite virá da API (gravado quando o PIX é
// gerado), para que recarregar a página não reinicie a contagem.
const DUAS_HORAS_EM_MS = 2 * 60 * 60 * 1000;

// Completa com zero à esquerda: 5 vira "05"
function doisDigitos(numero) {
  return String(numero).padStart(2, '0');
}

// 5025 segundos viram "01:23:45"
function tempoFormatado(restanteEmMs) {
  const totalSegundos = Math.ceil(restanteEmMs / 1000);
  const horas = Math.floor(totalSegundos / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;
  return doisDigitos(horas) + ':' + doisDigitos(minutos) + ':' + doisDigitos(segundos);
}

export default function Pagamento() {
  usePagina({
    titulo: 'Pagamento por PIX | Z-Lar',
    descricao: 'Pague a vistoria preventiva Z-Lar por PIX para confirmar o seu agendamento.',
  });

  // --- 1. Copiar o código PIX -----------------------------------------------

  const campoCodigoPix = useRef(null);
  const [avisoCopia, setAvisoCopia] = useState('');
  const temporizadorAviso = useRef(null);

  // Mostra a mensagem por 4 segundos e depois apaga
  function avisarCopia(mensagem) {
    setAvisoCopia(mensagem);
    clearTimeout(temporizadorAviso.current);
    temporizadorAviso.current = setTimeout(() => setAvisoCopia(''), 4000);
  }

  // Ao sair da página, cancela o temporizador da mensagem
  useEffect(() => () => clearTimeout(temporizadorAviso.current), []);

  async function copiarCodigo() {
    try {
      await navigator.clipboard.writeText(CODIGO_PIX_EXEMPLO);
      avisarCopia('Código copiado! Agora cole no aplicativo do seu banco.');
    } catch (erro) {
      // Alguns navegadores bloqueiam a cópia automática: o código fica
      // selecionado para a pessoa copiar com Ctrl+C (ou "Copiar" no celular)
      campoCodigoPix.current.focus();
      campoCodigoPix.current.select();
      avisarCopia('Não foi possível copiar automaticamente. O código está selecionado: copie com Ctrl+C.');
    }
  }

  // --- 2. Contagem regressiva do prazo para pagar ---------------------------

  // O prazo é calculado uma vez só, quando a página abre
  const [prazoFinal] = useState(() => Date.now() + DUAS_HORAS_EM_MS);
  const [agora, setAgora] = useState(() => Date.now());
  const restanteEmMs = prazoFinal - agora;
  const prazoEncerrado = restanteEmMs <= 0;

  // Atualiza a cada segundo enquanto o prazo não acaba. O cálculo usa o
  // relógio do aparelho (Date.now), então o contador não atrasa mesmo se o
  // navegador pausar a aba.
  useEffect(() => {
    if (prazoEncerrado) {
      return undefined;
    }
    const relogio = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(relogio);
  }, [prazoEncerrado]);

  return (
    <>
      <Cabecalho />

      <main>

        <div className="faixa-titulo">
          <p className="sobretitulo">Agendamento | etapa 4 de 4</p>
          <h1>Pagamento por PIX</h1>
        </div>

        <section id="resumo">
          <h2>Resumo do agendamento</h2>
          <ul>
            <li><strong>Data:</strong> <DataEscolhida negrito={false} marcarExemplo={false} />, das 9h às 17h</li>
            <li><strong>Imóvel:</strong> Rua Exemplo, 120, Centro, Jundiaí (SP)</li>
            <li><strong>Valor:</strong> R$ 500,00</li>
          </ul>
        </section>

        <section id="aviso-prazo">
          <h2>Prazo para pagamento</h2>
          <p><strong>Você tem 2 horas para pagar.</strong> Depois desse prazo, o agendamento é cancelado e a vaga é liberada para outros clientes.</p>
          {prazoEncerrado ? (
            // Prazo vencido: o código não vale mais. Oferece a escolha de uma nova data.
            <p className="contador-pix" role="alert">
              Prazo encerrado. Este código PIX não vale mais. <Link para="/agenda">Escolha uma nova data</Link>.
            </p>
          ) : (
            <p className="contador-pix">Tempo restante: {tempoFormatado(restanteEmMs)}</p>
          )}
        </section>

        <section id="pix" hidden={prazoEncerrado}>
          <h2>Pague com o QR Code ou com o código</h2>
          <p><img src="/img/qr-code.png" alt="QR Code de exemplo para pagamento por PIX" width="200" height="200" /></p>
          <p>
            <label htmlFor="codigo-pix">PIX copia e cola (código de exemplo)</label><br />
            <textarea id="codigo-pix" rows="4" cols="40" readOnly value={CODIGO_PIX_EXEMPLO} ref={campoCodigoPix} />
          </p>
          <p>
            <button type="button" onClick={copiarCodigo} disabled={prazoEncerrado}>Copiar código</button>{' '}
            {/* Mensagem lida também por leitores de tela (aria-live) */}
            <span className="aviso-copia" aria-live="polite">{avisoCopia}</span>
          </p>
          <p>Abra o aplicativo do seu banco, escolha pagar com PIX e leia o QR Code ou cole o código.</p>
        </section>

        <section id="concluir" hidden={prazoEncerrado}>
          <h2>Já pagou?</h2>
          <p>Assim que o pagamento for aprovado, o agendamento aparece como confirmado na área do cliente.</p>
          <p><Link para="/area-cliente" className="botao">Já fiz o pagamento</Link></p>
        </section>

      </main>

      <Rodape />
    </>
  );
}

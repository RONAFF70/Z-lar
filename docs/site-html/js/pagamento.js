/*
  Z-Lar | Pagamento por PIX (js/pagamento.js)
  Dois comportamentos da página pagamento.html:
  1. Botão "Copiar código" do PIX copia e cola
  2. Contagem regressiva do prazo de 2 horas para pagar. Quando o prazo
     acaba, o QR Code, o código e o botão "Já fiz o pagamento" somem.

  Os elementos novos (botão e contador) são criados aqui, pelo JavaScript.
  Sem JavaScript, a página continua igual a antes: o código pode ser
  selecionado e copiado à mão, e o aviso "Você tem 2 horas" continua visível.
*/

// ---------------------------------------------------------------------------
// 1. Copiar o código PIX
// ---------------------------------------------------------------------------

const campoCodigoPix = document.getElementById('codigo-pix');

// Cria o botão e a mensagem de retorno logo abaixo do código
const linhaCopiar = document.createElement('p');
const botaoCopiar = document.createElement('button');
botaoCopiar.type = 'button'; // "button" para não enviar formulário nenhum
botaoCopiar.textContent = 'Copiar código';

// Mensagem lida também por leitores de tela (aria-live)
const avisoCopia = document.createElement('span');
avisoCopia.className = 'aviso-copia';
avisoCopia.setAttribute('aria-live', 'polite');

linhaCopiar.append(botaoCopiar, ' ', avisoCopia);
campoCodigoPix.parentElement.insertAdjacentElement('afterend', linhaCopiar);

// Mostra a mensagem por 4 segundos e depois apaga
let temporizadorAviso = null;
function avisarCopia(mensagem) {
  avisoCopia.textContent = mensagem;
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => {
    avisoCopia.textContent = '';
  }, 4000);
}

// Ao clicar, copia o código para a área de transferência
botaoCopiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(campoCodigoPix.value);
    avisarCopia('Código copiado! Agora cole no aplicativo do seu banco.');
  } catch (erro) {
    // Alguns navegadores bloqueiam a cópia automática: o código fica
    // selecionado para a pessoa copiar com Ctrl+C (ou "Copiar" no celular)
    campoCodigoPix.focus();
    campoCodigoPix.select();
    avisarCopia('Não foi possível copiar automaticamente. O código está selecionado: copie com Ctrl+C.');
  }
});

// ---------------------------------------------------------------------------
// 2. Contagem regressiva do prazo para pagar
// ---------------------------------------------------------------------------

// Prazo de 2 horas, contado a partir de agora.
// Na fase de backend, o horário-limite virá da API (gravado quando o PIX é
// gerado), para que recarregar a página não reinicie a contagem.
const DUAS_HORAS_EM_MS = 2 * 60 * 60 * 1000;
const prazoFinal = Date.now() + DUAS_HORAS_EM_MS;

// Cria a linha do contador dentro do aviso de prazo
const linhaContador = document.createElement('p');
linhaContador.className = 'contador-pix';
document.getElementById('aviso-prazo').appendChild(linhaContador);

// Completa com zero à esquerda: 5 vira "05"
function doisDigitos(numero) {
  return String(numero).padStart(2, '0');
}

// Prazo vencido: o código não vale mais. Esconde o QR Code, o código e o botão
// "Já fiz o pagamento", e oferece a escolha de uma nova data.
function encerrarPrazo() {
  clearInterval(relogio);
  botaoCopiar.disabled = true;
  document.getElementById('pix').hidden = true;
  document.getElementById('concluir').hidden = true;

  linhaContador.textContent = 'Prazo encerrado. Este código PIX não vale mais. ';
  const linkNovaData = document.createElement('a');
  linkNovaData.href = 'agenda.html';
  linkNovaData.textContent = 'Escolha uma nova data';
  linhaContador.append(linkNovaData, '.');
  linhaContador.setAttribute('role', 'alert'); // avisa leitores de tela
}

// Atualiza o texto do contador; quando o tempo acaba, encerra o pagamento
function atualizarContador() {
  const restanteEmMs = prazoFinal - Date.now();

  if (restanteEmMs <= 0) {
    encerrarPrazo();
    return;
  }

  const totalSegundos = Math.ceil(restanteEmMs / 1000);
  const horas = Math.floor(totalSegundos / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  linhaContador.textContent =
    'Tempo restante: ' + doisDigitos(horas) + ':' + doisDigitos(minutos) + ':' + doisDigitos(segundos);
}

// Atualiza a cada segundo. O cálculo usa o relógio do aparelho (Date.now),
// então o contador não atrasa mesmo se o navegador pausar a aba.
const relogio = setInterval(atualizarContador, 1000);
atualizarContador();

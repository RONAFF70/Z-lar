/*
  Z-Lar | Painel do administrador (js/admin.js)
  1. Protege o painel: sem a sessão de demonstração (aberta no login do
     administrador), volta para admin-login.html. "Sair" encerra a sessão.
  2. Valida os formulários do painel (campos obrigatórios).
  3. Mostra o resultado de cada ação na própria página: atualiza a tabela,
     a lista ou o indicador e exibe uma mensagem de confirmação.

  Nesta fase, nada é salvo: ao recarregar a página, os dados de exemplo
  voltam. Na fase de backend, cada ação será enviada para a API, que grava
  no banco de dados e confere se quem pediu é mesmo o administrador.
  Depende de js/comum.js, carregado antes.
*/

// ---------------------------------------------------------------------------
// 1. Proteção do painel e saída
// ---------------------------------------------------------------------------

// Sem sessão: volta para o login ("replace" não deixa o painel no histórico)
if (!sessaoAdminAberta()) {
  window.location.replace('admin-login.html');
}

// "Sair" apaga a sessão antes de ir para a tela de login
document.querySelector('nav a[href="admin-login.html"]').addEventListener('click', () => {
  encerrarSessaoAdmin();
});

// ---------------------------------------------------------------------------
// 2. Ferramentas usadas pelas ações
// ---------------------------------------------------------------------------

// Mensagem de confirmação no fim do formulário (lida por leitores de tela)
function mostrarSucesso(formulario, texto) {
  let mensagem = formulario.querySelector('.mensagem-sucesso');
  if (!mensagem) {
    mensagem = document.createElement('p');
    mensagem.className = 'mensagem-sucesso';
    mensagem.setAttribute('role', 'status');
    formulario.appendChild(mensagem);
  }
  mensagem.textContent = texto;
}

// Linha da tabela da agenda pela vaga ("vaga-1" = linha com "1" na 1ª coluna)
function linhaDaVaga(valorDaVaga) {
  const numero = valorDaVaga.replace('vaga-', '');
  const linhas = document.querySelectorAll('#agenda tbody tr');
  return Array.from(linhas).find((linha) => linha.cells[0].textContent.trim() === numero);
}

// Troca o texto e a cor de uma etiqueta de situação
function trocarStatus(etiqueta, texto, alerta) {
  etiqueta.textContent = texto;
  etiqueta.classList.toggle('status-alerta', alerta);
}

// Diminui em 1 o número de um indicador do resumo ("1" vira "0")
function diminuirIndicador(id) {
  const indicador = document.getElementById(id);
  const valor = Number(indicador.textContent);
  if (valor > 0) {
    indicador.textContent = String(valor - 1);
  }
}

// "2026-12-25" vira "25/12/2026"
function dataBrasileira(texto) {
  const [ano, mes, dia] = texto.split('-');
  return dia + '/' + mes + '/' + ano;
}

// ---------------------------------------------------------------------------
// 3. Regras de validação: todo campo com "required" precisa ser preenchido
// ---------------------------------------------------------------------------

function mensagemDoCampo(campo) {
  if (campo.type === 'radio') {
    return 'Escolha uma das opções.';
  }
  if (campo.type === 'file') {
    return 'Escolha o arquivo PDF do laudo.';
  }
  if (campo.tagName === 'SELECT') {
    return 'Escolha uma opção da lista.';
  }
  return 'Preencha este campo.';
}

function campoPreenchido(campo) {
  if (campo.type === 'radio') {
    return campo.form.querySelector('input[name="' + campo.name + '"]:checked') !== null;
  }
  if (campo.type === 'file') {
    return campo.files.length > 0;
  }
  return campo.value.trim() !== '';
}

// Monta as regras a partir dos campos "required" do formulário.
// Num grupo de radio, só a primeira opção entra na lista (ver comum.js).
function regrasObrigatorias(formulario) {
  const gruposVistos = [];
  const regras = [];
  formulario.querySelectorAll('[required]').forEach((campo) => {
    if (campo.type === 'radio') {
      if (gruposVistos.includes(campo.name)) {
        return;
      }
      gruposVistos.push(campo.name);
    }
    regras.push({ campo: campo, verificar: (c) => (campoPreenchido(c) ? '' : mensagemDoCampo(c)) });
  });
  return regras;
}

// ---------------------------------------------------------------------------
// 4. Atribuir ou substituir profissional (RF37, RN31, RN32)
// ---------------------------------------------------------------------------

const formularioProfissional = document.querySelector('#agenda form');
ativarValidacao(formularioProfissional, regrasObrigatorias(formularioProfissional), (formulario) => {
  const vaga = formulario.elements.vistoria.value;
  const profissional = formulario.elements.profissional.selectedOptions[0].textContent;
  linhaDaVaga(vaga).cells[3].textContent = profissional;
  formulario.reset();
  mostrarSucesso(formulario, 'Profissional salvo na vaga ' + vaga.replace('vaga-', '') +
    '. Na fase de backend, o cliente recebe o aviso por e-mail.');
});

// ---------------------------------------------------------------------------
// 5. Registrar o resultado da visita (RF38)
// ---------------------------------------------------------------------------

const formularioResultado = document.querySelector('#resultado form');
ativarValidacao(formularioResultado, regrasObrigatorias(formularioResultado), (formulario) => {
  const vaga = formulario.elements.vistoria.value;
  const clienteAusente = formulario.elements.resultado.value === 'falta';
  const etiqueta = linhaDaVaga(vaga).querySelector('.status');
  trocarStatus(etiqueta, clienteAusente ? 'Cliente ausente' : 'Vistoria realizada', clienteAusente);
  formulario.reset();
  mostrarSucesso(formulario, 'Resultado registrado na vaga ' + vaga.replace('vaga-', '') + ' (veja a agenda do dia).');
});

// ---------------------------------------------------------------------------
// 6. Enviar laudo (RF39)
// ---------------------------------------------------------------------------

const formularioLaudo = document.querySelector('#laudos form');
ativarValidacao(formularioLaudo, regrasObrigatorias(formularioLaudo), (formulario) => {
  const opcao = formulario.elements.vistoria.selectedOptions[0];
  const dataDaVistoria = dataBrasileira(opcao.value);

  // Atualiza a linha da tabela de laudos daquela vistoria
  document.querySelectorAll('#laudos tbody tr').forEach((linha) => {
    if (linha.cells[0].textContent.trim() === dataDaVistoria) {
      trocarStatus(linha.querySelector('.status'), 'Laudo enviado', false);
    }
  });

  // O laudo enviado sai da lista de escolha
  opcao.remove();
  diminuirIndicador('indicador-laudos');
  formulario.reset();
  mostrarSucesso(formulario, 'Laudo enviado. Na fase de backend, ele aparece na área do cliente.');
});

// ---------------------------------------------------------------------------
// 7. Marcar reembolso como pago (RF41)
// ---------------------------------------------------------------------------

document.querySelectorAll('#reembolsos tbody form').forEach((formularioPago) => {
  ativarValidacao(formularioPago, [], (formulario) => {
    const linha = formulario.closest('tr');
    trocarStatus(linha.querySelector('.status'), 'Pago', false);
    // O botão dá lugar ao texto, para não marcar duas vezes
    formulario.closest('td').textContent = 'Pago em ' + dataBrasileira(chaveDaData(hoje()));
    diminuirIndicador('indicador-reembolsos');
  });
});

// ---------------------------------------------------------------------------
// 8. Cadastrar feriado (RF40)
// ---------------------------------------------------------------------------

const formularioFeriado = document.querySelector('#cadastros form');
const listaFeriados = document.getElementById('lista-feriados');

// Datas já na lista, no formato "dd/mm/aaaa"
function feriadosNaLista() {
  return Array.from(listaFeriados.children).map((item) => item.textContent.split(' | ')[0]);
}

// "dd/mm/aaaa" vira "aaaammdd", que pode ser comparado em ordem
function ordemDaData(dataBr) {
  const [dia, mes, ano] = dataBr.split('/');
  return ano + mes + dia;
}

const campoDataFeriado = document.getElementById('data-feriado');
const regrasFeriado = regrasObrigatorias(formularioFeriado);

// A data do feriado não pode estar no passado nem repetida
regrasFeriado[0].verificar = (c) => {
  if (c.value === '') {
    return 'Preencha este campo.';
  }
  if (lerData(c.value) < hoje()) {
    return 'Informe uma data a partir de hoje.';
  }
  if (feriadosNaLista().includes(dataBrasileira(c.value))) {
    return 'Esta data já está cadastrada.';
  }
  return '';
};

ativarValidacao(formularioFeriado, regrasFeriado, (formulario) => {
  const dataBr = dataBrasileira(campoDataFeriado.value);
  const novoItem = document.createElement('li');
  novoItem.textContent = dataBr + ' | ' + formulario.elements.nome.value.trim();

  // Coloca o feriado na posição certa, em ordem de data
  const proximo = Array.from(listaFeriados.children).find(
    (item) => ordemDaData(item.textContent.split(' | ')[0]) > ordemDaData(dataBr)
  );
  listaFeriados.insertBefore(novoItem, proximo || null);

  formulario.reset();
  mostrarSucesso(formulario, 'Feriado de ' + dataBr + ' cadastrado. Na fase de backend, ele bloqueia a agenda.');
});

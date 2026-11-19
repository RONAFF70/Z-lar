/*
  Z-Lar | Funções comuns (js/comum.js)
  Fase 4 (JavaScript): usado por todas as páginas que têm JavaScript.

  Índice
  1. Mensagens de erro
  2. Regras de validação (e-mail, CPF, celular)
  3. Máscaras (CPF e celular)
  4. Mostrar ou ocultar a senha (ícone de olho)
  5. Validação de formulários
  6. Datas e feriados
  7. Data escolhida na agenda (segue pelas etapas do agendamento)
  8. Sessão do administrador (demonstração)
  9. Início automático

  Importante: estas validações melhoram a experiência do usuário, mas não
  substituem a validação no servidor. Quem conhece o código pode desligar o
  JavaScript. Na fase de backend, a API repete todas as verificações.
*/

// ---------------------------------------------------------------------------
// 1. Mensagens de erro
// ---------------------------------------------------------------------------

// Mostra uma mensagem de erro logo abaixo do campo
function mostrarErro(campo, mensagem) {
  limparErro(campo);

  const aviso = document.createElement('p');
  aviso.className = 'mensagem-erro';
  aviso.id = campo.id + '-erro';
  aviso.textContent = mensagem;

  // Onde colocar o aviso: depois do grupo campo + olho, depois do parágrafo
  // da caixa de seleção, no fim do grupo de opções (radio) ou logo depois
  // do próprio campo
  let referencia = campo;
  if (campo.closest('.campo-senha')) {
    referencia = campo.closest('.campo-senha');
  } else if (campo.type === 'checkbox') {
    referencia = campo.parentElement;
  } else if (campo.type === 'radio') {
    const grupo = campo.closest('fieldset');
    referencia = grupo ? grupo.lastElementChild : campo.parentElement;
  }
  referencia.insertAdjacentElement('afterend', aviso);

  // Avisa leitores de tela que o campo está com erro (acessibilidade)
  campo.setAttribute('aria-invalid', 'true');
  campo.setAttribute('aria-describedby', aviso.id);
}

// Remove a mensagem de erro de um campo, se existir
function limparErro(campo) {
  const aviso = document.getElementById(campo.id + '-erro');
  if (aviso) {
    aviso.remove();
  }
  campo.removeAttribute('aria-invalid');
  campo.removeAttribute('aria-describedby');
}

// ---------------------------------------------------------------------------
// 2. Regras de validação
// ---------------------------------------------------------------------------

// Tira tudo o que não é número: "123.456.789-09" vira "12345678909"
function somenteNumeros(texto) {
  return texto.replace(/\D/g, '');
}

// E-mail no formato nome@dominio.algo
function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// Celular com DDD (WhatsApp): 11 números, DDD sem zero (11 a 99) e o 9 na frente
// Exemplo válido: (11) 98765-4321. Telefone fixo (10 números) não é aceito.
function celularValido(celular) {
  return /^[1-9]{2}9\d{8}$/.test(somenteNumeros(celular));
}

// Nome completo: pelo menos nome e sobrenome, só com letras (acentos, hífen e
// apóstrofo valem). O primeiro e o último nome precisam ter 2 letras ou mais.
function nomeCompletoValido(nome) {
  const palavras = nome.trim().split(/\s+/);
  const soLetras = palavras.every((palavra) => /^[A-Za-zÀ-ÖØ-öø-ÿ'-]+$/.test(palavra));
  return palavras.length >= 2 && soLetras &&
    palavras[0].length >= 2 && palavras[palavras.length - 1].length >= 2;
}

// CPF: confere os dois dígitos verificadores, como faz a Receita Federal
function cpfValido(cpf) {
  const numeros = somenteNumeros(cpf);

  // Precisa ter 11 números e não pode ser uma sequência repetida (111.111.111-11)
  if (numeros.length !== 11 || /^(\d)\1{10}$/.test(numeros)) {
    return false;
  }

  // Primeiro dígito verificador: pesos de 10 a 2 sobre os 9 primeiros números
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma = soma + Number(numeros[i]) * (10 - i);
  }
  let digito1 = (soma * 10) % 11;
  if (digito1 === 10) {
    digito1 = 0;
  }
  if (digito1 !== Number(numeros[9])) {
    return false;
  }

  // Segundo dígito verificador: pesos de 11 a 2 sobre os 10 primeiros números
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma = soma + Number(numeros[i]) * (11 - i);
  }
  let digito2 = (soma * 10) % 11;
  if (digito2 === 10) {
    digito2 = 0;
  }
  return digito2 === Number(numeros[10]);
}

// ---------------------------------------------------------------------------
// 3. Máscaras: formatam o texto enquanto a pessoa digita
// ---------------------------------------------------------------------------

// 12345678909 vira 123.456.789-09
function aplicarMascaraCPF(campo) {
  campo.addEventListener('input', () => {
    const numeros = somenteNumeros(campo.value).slice(0, 11);
    campo.value = numeros
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  });
}

// 11900000000 vira (11) 90000-0000
function aplicarMascaraCelular(campo) {
  campo.addEventListener('input', () => {
    const numeros = somenteNumeros(campo.value).slice(0, 11);
    campo.value = numeros
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4,5})(\d{4})$/, '$1-$2');
  });
}

// ---------------------------------------------------------------------------
// 4. Mostrar ou ocultar a senha (ícone de olho)
//    Olho aberto = senha visível (sim). Olho fechado = senha oculta (não).
// ---------------------------------------------------------------------------

const ICONE_OLHO_ABERTO =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/>' +
  '<circle cx="12" cy="12" r="3"/></svg>';

const ICONE_OLHO_FECHADO =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M2 10c2.8 3.6 6 5.5 10 5.5s7.2-1.9 10-5.5"/>' +
  '<path d="M5.2 13.4L3.5 16M12 15.5V19M18.8 13.4l1.7 2.6M8.4 15l-.9 3M15.6 15l.9 3"/></svg>';

// Troca o ícone e o texto para leitores de tela conforme o estado
function atualizarBotaoOlho(botao, senhaVisivel) {
  botao.innerHTML = senhaVisivel ? ICONE_OLHO_ABERTO : ICONE_OLHO_FECHADO;
  const texto = senhaVisivel ? 'Ocultar senha' : 'Mostrar senha';
  botao.setAttribute('aria-label', texto);
  botao.setAttribute('aria-pressed', String(senhaVisivel));
  botao.title = texto;
}

// Coloca um botão de olho em todos os campos de senha da página
function prepararCamposDeSenha() {
  const camposDeSenha = document.querySelectorAll('input[type="password"]');

  camposDeSenha.forEach((campo) => {
    // Envolve o campo em um grupo, para o botão ficar dentro dele
    const grupo = document.createElement('span');
    grupo.className = 'campo-senha';
    campo.parentNode.insertBefore(grupo, campo);
    grupo.appendChild(campo);

    const botao = document.createElement('button');
    botao.type = 'button'; // "button" para não enviar o formulário
    botao.className = 'botao-olho';
    botao.setAttribute('aria-controls', campo.id);
    atualizarBotaoOlho(botao, false); // começa com a senha oculta

    botao.addEventListener('click', () => {
      const vaiMostrar = campo.type === 'password';
      campo.type = vaiMostrar ? 'text' : 'password';
      atualizarBotaoOlho(botao, vaiMostrar);
    });

    grupo.appendChild(botao);
  });
}

// ---------------------------------------------------------------------------
// 5. Validação de formulários
// ---------------------------------------------------------------------------

/*
  Liga a validação a um formulário.
  "regras" é uma lista de objetos { campo, verificar }.
  Para um grupo de opções (radio), "campo" é a primeira opção do grupo.
  "verificar" recebe o campo e devolve a mensagem de erro, ou '' se estiver certo.
  "aoValidar" (opcional) é uma função chamada quando tudo está certo. Sem ela,
  o navegador segue para a página do "action" do formulário.
*/
function ativarValidacao(formulario, regras, aoValidar) {
  // Desliga as mensagens padrão do navegador para usar as nossas.
  // Sem JavaScript, o "required" do HTML continua funcionando.
  formulario.noValidate = true;

  formulario.addEventListener('submit', (evento) => {
    let primeiroCampoComErro = null;

    for (const regra of regras) {
      const mensagem = regra.verificar(regra.campo);
      if (mensagem) {
        mostrarErro(regra.campo, mensagem);
        if (!primeiroCampoComErro) {
          primeiroCampoComErro = regra.campo;
        }
      } else {
        limparErro(regra.campo);
      }
    }

    // Não envia o formulário do jeito padrão do navegador
    evento.preventDefault();

    // Se houver erro, leva o cursor ao primeiro campo errado
    if (primeiroCampoComErro) {
      primeiroCampoComErro.focus();
      return;
    }

    // Tudo certo e a página tem um passo próprio (ex.: painel do administrador)
    if (typeof aoValidar === 'function') {
      aoValidar(formulario);
      return;
    }

    // Tudo certo: segue para a próxima página SEM levar os dados no endereço.
    // (O envio padrão colocaria a senha e o CPF na barra de endereço e no
    // histórico do navegador.) Na fase de backend, os dados irão para a API.
    // O endereço leva junto a data escolhida na agenda (?data=...), se houver.
    window.location.href = formulario.getAttribute('action') + window.location.search;
  });

  // Quando a pessoa corrige o campo, a mensagem de erro some
  for (const regra of regras) {
    // Grupo de opções (radio): escolher qualquer uma das opções limpa o erro
    if (regra.campo.type === 'radio') {
      const opcoes = formulario.querySelectorAll('input[name="' + regra.campo.name + '"]');
      opcoes.forEach((opcao) => opcao.addEventListener('change', () => limparErro(regra.campo)));
      continue;
    }
    const tipoDeEvento = regra.campo.type === 'checkbox' ? 'change' : 'input';
    regra.campo.addEventListener(tipoDeEvento, () => limparErro(regra.campo));
  }
}

// Validação padrão de login (e-mail + senha), usada em 3 telas.
// "aoValidar" é opcional, como em ativarValidacao.
function ativarValidacaoLogin(formulario, aoValidar) {
  const email = formulario.querySelector('input[type="email"]');
  const senha = formulario.querySelector('input[type="password"]');

  ativarValidacao(formulario, [
    {
      campo: email,
      verificar: (c) => (emailValido(c.value) ? '' : 'Informe um e-mail válido, por exemplo nome@email.com.'),
    },
    {
      campo: senha,
      verificar: (c) => (c.value !== '' ? '' : 'Informe a senha.'),
    },
  ], aoValidar);
}

// ---------------------------------------------------------------------------
// 6. Datas e feriados
//    Usados pela agenda (dias bloqueados) e pela área do cliente (prazo de
//    cancelamento em dias úteis).
// ---------------------------------------------------------------------------

/*
  Dias sem atendimento além de sábados e domingos (RN04): feriados nacionais,
  o estadual de SP, os municipais de Jundiaí e os pontos facultativos.
  Fonte: decretos da Prefeitura de Jundiaí nº 35.682/2025 (ano de 2026) e
  nº 36.753/2026 (ano de 2027). Na fase de backend, esta lista virá do
  cadastro de feriados do administrador.
*/
const FERIADOS = {
  '2026-11-20': 'Dia da Consciência Negra',
  '2026-12-24': 'Véspera de Natal (ponto facultativo)',
  '2026-12-25': 'Natal',
  '2026-12-31': 'Véspera de Ano-Novo (ponto facultativo)',
  '2027-01-01': 'Confraternização Universal',
  '2027-02-08': 'Carnaval (ponto facultativo)',
  '2027-02-09': 'Carnaval (ponto facultativo)',
  '2027-03-25': 'Véspera da Paixão (ponto facultativo)',
  '2027-03-26': 'Paixão do Senhor',
  '2027-04-21': 'Tiradentes',
  '2027-05-01': 'Dia do Trabalho',
  '2027-05-27': 'Corpus Christi',
  '2027-07-09': 'Revolução Constitucionalista (feriado estadual)',
  '2027-08-15': 'Padroeira de Jundiaí',
  '2027-09-07': 'Independência do Brasil',
  '2027-10-12': 'Nossa Senhora Aparecida',
  '2027-10-28': 'Dia do Funcionário Público (ponto facultativo)',
  '2027-11-01': 'Todos os Santos (ponto facultativo)',
  '2027-11-02': 'Finados',
  '2027-11-15': 'Proclamação da República',
  '2027-11-20': 'Dia da Consciência Negra',
  '2027-12-24': 'Véspera de Natal (ponto facultativo)',
  '2027-12-25': 'Natal',
  '2027-12-31': 'Véspera de Ano-Novo (ponto facultativo)',
};

// Data de hoje, à meia-noite (para comparar só os dias)
function hoje() {
  const agora = new Date();
  return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
}

// "2026-12-15" vira uma data (meia-noite daquele dia)
function lerData(texto) {
  const [ano, mes, dia] = texto.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

// Data no formato AAAA-MM-DD, o mesmo usado na lista de feriados
function chaveDaData(data) {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return data.getFullYear() + '-' + mes + '-' + dia;
}

// Soma (ou subtrai, com número negativo) dias corridos
function somarDias(data, dias) {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias);
}

// Sábado (6) ou domingo (0)
function fimDeSemana(data) {
  return data.getDay() === 0 || data.getDay() === 6;
}

// Dia útil: de segunda a sexta e fora da lista de feriados
function diaUtil(data) {
  return !fimDeSemana(data) && !FERIADOS[chaveDaData(data)];
}

// Volta "quantidade" dias úteis: 3 dias úteis antes de uma quinta = segunda
function voltarDiasUteis(data, quantidade) {
  let resultado = data;
  while (quantidade > 0) {
    resultado = somarDias(resultado, -1);
    if (diaUtil(resultado)) {
      quantidade = quantidade - 1;
    }
  }
  return resultado;
}

// Texto por extenso: "terça-feira, 15 de dezembro de 2026"
function dataPorExtenso(data) {
  return data.toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

// ---------------------------------------------------------------------------
// 7. Data escolhida na agenda
//    A agenda abre conta.html?data=AAAA-MM-DD. As páginas seguintes mostram
//    essa data no lugar do exemplo e a levam adiante (seção 5).
//    Na fase de backend, a data ficará gravada na reserva do agendamento.
// ---------------------------------------------------------------------------

// Lê a data do endereço; devolve null se não houver ou se for inválida
function dataEscolhida() {
  const texto = new URLSearchParams(window.location.search).get('data');
  if (!texto || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return null;
  }
  const data = lerData(texto);
  // Recusa datas que não existem (2026-02-30) e datas que já passaram
  if (chaveDaData(data) !== texto || data <= hoje()) {
    return null;
  }
  return data;
}

// Troca a data de exemplo pela escolhida e esconde a palavra "(exemplo)"
function mostrarDataEscolhida() {
  const data = dataEscolhida();
  if (!data) {
    return; // sem data válida: a página continua mostrando o exemplo
  }
  document.querySelectorAll('.data-escolhida').forEach((elemento) => {
    elemento.textContent = dataPorExtenso(data);
  });
  document.querySelectorAll('.data-exemplo').forEach((elemento) => {
    elemento.hidden = true;
  });
}

// ---------------------------------------------------------------------------
// 8. Sessão do administrador (demonstração)
//    Simula o "estar logado": o login do administrador grava uma marca na
//    aba do navegador (sessionStorage), o painel confere essa marca e o
//    "Sair" a apaga. Fechar a aba também encerra a sessão.
//    ATENÇÃO: isto NÃO é segurança. Qualquer pessoa pode criar a marca pelo
//    navegador. Na fase de backend, a marca será trocada pelo token devolvido
//    pela API, e a API recusará pedidos sem token válido (aula 21).
// ---------------------------------------------------------------------------

const CHAVE_SESSAO_ADMIN = 'z-lar-sessao-admin';

// Grava a marca de sessão (alguns navegadores bloqueiam o armazenamento)
function iniciarSessaoAdmin() {
  try {
    sessionStorage.setItem(CHAVE_SESSAO_ADMIN, 'demonstracao');
  } catch (erro) {
    // Sem armazenamento: o painel abre mesmo assim (é só demonstração)
  }
}

// Apaga a marca de sessão
function encerrarSessaoAdmin() {
  try {
    sessionStorage.removeItem(CHAVE_SESSAO_ADMIN);
  } catch (erro) {
    // Nada a apagar
  }
}

// Há sessão aberta? Se o navegador bloquear o armazenamento, considera que sim
function sessaoAdminAberta() {
  try {
    return sessionStorage.getItem(CHAVE_SESSAO_ADMIN) !== null;
  } catch (erro) {
    return true;
  }
}

// ---------------------------------------------------------------------------
// 9. Início automático
//    O arquivo é carregado com "defer", então a página já está pronta aqui.
// ---------------------------------------------------------------------------
prepararCamposDeSenha();
mostrarDataEscolhida();

/*
  Z-Lar | Imóvel e condições (js/condicoes.js)
  Valida o formulário da página condicoes.html: escolha do imóvel, campos do
  novo imóvel (só quando a pessoa escolhe cadastrar um), vínculo com o imóvel
  e aceite das condições.
  Depende das funções de js/comum.js, que é carregado antes deste arquivo.

  Área atendida: só Jundiaí (SP), CEPs de 13200-000 a 13219-999.
*/

// --- Campos do formulário ---------------------------------------------------
const opcaoImovelCadastrado = document.getElementById('imovel-cadastrado');
const opcaoImovelNovo = document.getElementById('imovel-novo');
const campoCEP = document.getElementById('cep');
const campoRua = document.getElementById('rua');
const campoNumero = document.getElementById('numero');
const campoBairro = document.getElementById('bairro');
const opcaoProprietario = document.getElementById('vinculo-proprietario');
const campoAceiteCondicoes = document.getElementById('aceite-condicoes');

// --- Faixa de CEP de Jundiaí ------------------------------------------------
const CEP_JUNDIAI_INICIO = 13200000;
const CEP_JUNDIAI_FIM = 13219999;

// CEP com 8 números e dentro da faixa de Jundiaí
function cepDeJundiai(cep) {
  const numeros = somenteNumeros(cep);
  if (numeros.length !== 8) {
    return false;
  }
  const valor = Number(numeros);
  return valor >= CEP_JUNDIAI_INICIO && valor <= CEP_JUNDIAI_FIM;
}

// --- Máscara do CEP: 13201000 vira 13201-000 --------------------------------
campoCEP.addEventListener('input', () => {
  const numeros = somenteNumeros(campoCEP.value).slice(0, 8);
  campoCEP.value = numeros.replace(/^(\d{5})(\d)/, '$1-$2');
});

// --- Os campos do novo imóvel só são exigidos se ele for escolhido ----------
function novoImovelEscolhido() {
  return opcaoImovelNovo.checked;
}

// Campo de texto obrigatório apenas para o novo imóvel
function exigirSeNovoImovel(mensagem) {
  return (c) => (!novoImovelEscolhido() || c.value.trim() !== '' ? '' : mensagem);
}

// --- Regras de validação ----------------------------------------------------
ativarValidacao(document.querySelector('main form'), [
  {
    campo: opcaoImovelCadastrado,
    verificar: () =>
      document.querySelector('input[name="imovel"]:checked') ? '' : 'Escolha o imóvel a ser vistoriado.',
  },
  {
    campo: campoCEP,
    verificar: (c) => {
      if (!novoImovelEscolhido()) {
        return '';
      }
      if (somenteNumeros(c.value).length !== 8) {
        return 'Informe o CEP com 8 números, por exemplo 13201-000.';
      }
      if (!cepDeJundiai(c.value)) {
        return 'Este CEP não é de Jundiaí. No momento, atendemos apenas imóveis em Jundiaí (SP).';
      }
      return '';
    },
  },
  {
    campo: campoRua,
    verificar: exigirSeNovoImovel('Informe a rua.'),
  },
  {
    campo: campoNumero,
    verificar: exigirSeNovoImovel('Informe o número. Se não houver, escreva "s/n".'),
  },
  {
    campo: campoBairro,
    verificar: exigirSeNovoImovel('Informe o bairro.'),
  },
  {
    campo: opcaoProprietario,
    verificar: () =>
      document.querySelector('input[name="vinculo"]:checked') ? '' : 'Informe se você é proprietário ou inquilino.',
  },
  {
    campo: campoAceiteCondicoes,
    verificar: (c) => (c.checked ? '' : 'Para continuar, aceite as condições do agendamento.'),
  },
]);

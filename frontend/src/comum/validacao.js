/*
  Z-Lar | Regras de validação e máscaras (src/comum/validacao.js)
  As mesmas regras do js/comum.js do site antigo, agora como funções que
  as páginas importam.

  Importante: estas validações melhoram a experiência do usuário, mas não
  substituem a validação no servidor. Na fase de backend, a API repete
  todas as verificações.
*/

// ---------------------------------------------------------------------------
// 1. Regras
// ---------------------------------------------------------------------------

// Tira tudo o que não é número: "123.456.789-09" vira "12345678909"
export function somenteNumeros(texto) {
  return texto.replace(/\D/g, '');
}

// E-mail no formato nome@dominio.algo
export function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// Celular com DDD (WhatsApp): 11 números, DDD sem zero (11 a 99) e o 9 na frente
// Exemplo válido: (11) 98765-4321. Telefone fixo (10 números) não é aceito.
export function celularValido(celular) {
  return /^[1-9]{2}9\d{8}$/.test(somenteNumeros(celular));
}

// Nome completo: pelo menos nome e sobrenome, só com letras (acentos, hífen e
// apóstrofo valem). O primeiro e o último nome precisam ter 2 letras ou mais.
export function nomeCompletoValido(nome) {
  const palavras = nome.trim().split(/\s+/);
  const soLetras = palavras.every((palavra) => /^[A-Za-zÀ-ÖØ-öø-ÿ'-]+$/.test(palavra));
  return palavras.length >= 2 && soLetras &&
    palavras[0].length >= 2 && palavras[palavras.length - 1].length >= 2;
}

// CPF: confere os dois dígitos verificadores, como faz a Receita Federal
export function cpfValido(cpf) {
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

// Mensagem padrão do e-mail, usada em 4 formulários
export const MENSAGEM_EMAIL = 'Informe um e-mail válido, por exemplo nome@email.com.';

// ---------------------------------------------------------------------------
// 2. Máscaras: recebem o texto digitado e devolvem o texto formatado
// ---------------------------------------------------------------------------

// 12345678909 vira 123.456.789-09
export function mascaraCPF(texto) {
  return somenteNumeros(texto).slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

// 11900000000 vira (11) 90000-0000
export function mascaraCelular(texto) {
  return somenteNumeros(texto).slice(0, 11)
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{4,5})(\d{4})$/, '$1-$2');
}

// 13201000 vira 13201-000
export function mascaraCEP(texto) {
  return somenteNumeros(texto).slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2');
}

/*
  Z-Lar | Campo de senha com o ícone de olho (src/componentes/CampoSenha.jsx)
  Olho aberto = senha visível. Olho fechado = senha oculta.
  Recebe os mesmos atributos de um <input> comum (id, value, onChange...).
  O "ref" passa direto para o <input> (no React 19, ref é um atributo comum).
*/

import { useState } from 'react';

function IconeOlhoAberto() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconeOlhoFechado() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 10c2.8 3.6 6 5.5 10 5.5s7.2-1.9 10-5.5" />
      <path d="M5.2 13.4L3.5 16M12 15.5V19M18.8 13.4l1.7 2.6M8.4 15l-.9 3M15.6 15l.9 3" />
    </svg>
  );
}

export default function CampoSenha(atributosDoCampo) {
  // Começa com a senha oculta
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const texto = senhaVisivel ? 'Ocultar senha' : 'Mostrar senha';

  return (
    <span className="campo-senha">
      <input {...atributosDoCampo} type={senhaVisivel ? 'text' : 'password'} />
      <button
        type="button"
        className="botao-olho"
        aria-controls={atributosDoCampo.id}
        aria-label={texto}
        aria-pressed={senhaVisivel}
        title={texto}
        onClick={() => setSenhaVisivel(!senhaVisivel)}
      >
        {senhaVisivel ? <IconeOlhoAberto /> : <IconeOlhoFechado />}
      </button>
    </span>
  );
}

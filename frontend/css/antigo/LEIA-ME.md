# css/antigo/

Cópia guardada por precaução do estilo.css, o arquivo único de estilos usado até 13/11/2026.
Nenhuma página usa este arquivo hoje.

Desde então, os estilos estão divididos (decisão D17):
- comum.css: o que é usado em 2 ou mais páginas
- index.css, agenda.css, login.css e admin.css: o que é usado só na página de mesmo nome

Para voltar a usar um arquivo único (se o professor pedir):
1. Mova o estilo.css de volta para a pasta css/. Ele precisa ficar lá, porque aponta
   para as fontes com "../fontes/" e esse caminho só funciona a partir de css/.
2. Em cada página HTML, troque as linhas de comum.css e do CSS da página por:
   <link rel="stylesheet" href="css/estilo.css">

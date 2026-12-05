# Mesa dos Eternos

Jogo narrativo de decisões para navegador. Você guia uma sociedade por cinco eras, ouvindo seis Eternos (Gust, Big, Jean, Ângelo, Danilo e Daniel). Cada escolha mexe em 🍞 comida, 👥 gente e 🗺️ território, no humor dos Eternos e na 🧭 **filosofia da sociedade**. No fim, essa filosofia gera o **Grande Mal** que você precisará enfrentar.

Sem dependências, sem build. É HTML, CSS e JavaScript puro.

## Como jogar localmente

Abra o `index.html` no navegador. O jogo salva o progresso automaticamente (`localStorage`) e retoma de onde você parou.

## Como publicar no GitHub Pages

```bash
cd mesa-dos-eternos
git init
git add .
git commit -m "Mesa dos Eternos: primeira versão"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/mesa-dos-eternos.git
git push -u origin main
```

Depois, no repositório: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**. O jogo ficará em `https://SEU_USUARIO.github.io/mesa-dos-eternos/`.

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página, carrega os outros arquivos |
| `style.css` | Visual e animações (claro/escuro automático) |
| `data.js` | Todo o conteúdo: eternos, eixos, eras, eventos, acasos, Grande Mal |
| `game.js` | Motor: estado, regras, som, filosofia, efeitos visuais, save |

## O que o jogo tem

- **Tela única**: o mapa fica no centro e os 6 Eternos embaixo. A cada rodada, até 3 deles aparecem com ❗ e você escolhe quem escutar.
- **Cada situação é contada por um Eterno**, em primeira pessoa. Você decide por ele, e cada alternativa mostra para quem ela beneficia: 🌍 a sociedade, ✨ o próprio Eterno ou 👤 outro Eterno.
- **Consequências no subtítulo** de cada alternativa (ex.: `+1 🍞 · −1 👥 · +1 🏗️ obra`). Depois da escolha, os status atualizam e a cena ganha efeito visual: flash, ícone grande, partículas, obra aparecendo no mapa, tela tremendo nas más notícias.
- **Som sintetizado** (WebAudio, sem arquivos de áudio): efeitos para cada situação e uma música ambiente por era. Botões 🔊 e 🎵 ligam/desligam cada um separadamente.
- **5 eras**: Origens, Idade dos Metais, Impérios Clássicos, Era das Fés, Razão e Vapor.
- **6 eventos por era, mais 1 acaso 🎲** sorteado (7 acasos no pool). Uma partida tem cerca de 35 decisões.
- **Sem segunda chance**: se o humor de um Eterno chegar a 0, ele abandona a mesa para sempre. Suas situações somem, as alternativas que o beneficiam ficam bloqueadas e ele não pode enfrentar o Grande Mal.
- **Filosofia 🧭** (botão no topo): quatro eixos (Harmonia↔Força, Tradição↔Razão, Comunidade↔Ambição, Natureza↔Engenho), o nome da sociedade, seu lema, o **rumo atual** (últimas quatro decisões) e, a partir da Era das Fés, a **Sombra** à espreita. O mesmo painel mostra consequências pendentes e o diário.
- **Consequências que voltam (⏳)** e **escolhas secretas 🔓** que dependem da filosofia.
- **Grande Mal**: oito versões, uma para cada polo dominante. Você escolhe um Eterno para enfrentá-lo; cada opção exige recurso mínimo e humor ≥ 3 do Eterno.
- Salva o progresso automaticamente.

## Como adicionar eventos

Em `data.js`, cada evento é um objeto em `EV` (ou em `ACASOS`, que usa `ea:[eraMin,eraMax]` no lugar de `era`):

```js
{era:2, t:"Título", d:"Descrição da situação.", c:[
 {e:"jean",            // quem propõe (gust, big, jean, angelo, danilo, daniel)
  l:"Rótulo da carta",
  f:[1,0,2],           // efeito em [comida, gente, território]
  m:{jean:1,gust:-1},  // humor dos eternos
  p:{raz:1,amb:-1},    // filosofia: for, raz, amb, eng (positivo = Força/Razão/Ambição/Engenho)
  b:"📜",              // (opcional) construção que aparece no mapa
  w:"Texto do resultado.",
  h:"dica interna"}
]}
```

Quem fala é definido na tabela `VOZ` (no fim do `data.js`), pelo título do evento: `"Título":{by:"jean", all:[1], say:"fala em primeira pessoa"}`. `by` é o Eterno que levanta a questão e `all` são os índices das alternativas que beneficiam a sociedade toda. As demais beneficiam o Eterno indicado em `e` (ele mesmo, se for igual a `by`, ou outro Eterno). Para uma boa mistura, cada evento deve ter uma alternativa de cada tipo.

Opcionais por escolha:

- **Consequência futura**: `fl:"nome", pend:"texto exibido como ⏳"` marca a escolha. Em outra escolha, `alt:{k:"nome", f:[...], m:{...}, w:"Voltou do passado..."}` usa efeitos melhores quando a marca existe.
- **Escolha secreta**: `x:1, req:{ax:"for", s:1, min:4}` aparece só se o eixo `for` tiver valor ≥ 4 (use `s:-1` para o polo negativo).

Para novas eras, adicione um item em `ERAS` (com a pergunta final `q`) e eventos com o `era` correspondente. Se mudar a estrutura do estado salvo, aumente o `v` em `fresh()`/`load()` em `game.js` para invalidar saves antigos.

## Ideias para o futuro

- Mais acasos e eventos por era (cada novo evento aumenta a rejogabilidade).
- Mais eras (Revoluções, Era Digital…) com Grande Mal próprio.
- Mais construções e cenas no mapa, sons gravados e conquistas.

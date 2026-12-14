# tema-mecha

O Mecha é um tema da vitrine nova da Yampi para lojas de cuidados com o cabelo. A plataforma da Yampi monta o
modelo de cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md)
explica o uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets (Salão, Cachos e Brilho).
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`),
  a vitrine com abas (`shelf.tsx`), a vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que
  mais de uma seção usa (`shared.tsx`, com a leitura dos selos e das especificações do produto), os desenhos do
  tema (`art.tsx`: a mecha, os fios de cada tipo de cabelo, o antes e o depois e o selo que gira), os chips de
  "Para qual cabelo" (`hair.tsx`), a ilha do antes e depois (`compare.tsx`), os traçados dos ícones
  (`icons.ts`), o código do navegador e as ilhas (`client.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`.
- `public/`: fontes, ícones, as miniaturas das opções de layout no editor (`editor/`) e as imagens do
  catálogo, servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros e ordenação são popover;
   abas são rádios; carrosséis são scroll-snap, com setas e marcadores do próprio CSS (`::scroll-button`,
   `::scroll-marker`) onde o navegador tem. Uma ilha é um componente `'use client'`, exportado pelo nome, com
   duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. A única ilha do tema é a régua do antes e depois
   (`CompareRange`); sem JavaScript, a comparação fica parada no meio.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--hi`, `--btn`), que o esquema de cores
   (`data-scheme`: fundo, superfície, acento, segundo acento ou contraste) de cada seção troca. As etapas do
   cronograma têm cores próprias (`--c-step-h`, `--c-step-n`, `--c-step-r`). Cor fixa no CSS, só no que fica
   sobre foto. Os desenhos de `src/art.tsx` levam as cores no próprio SVG, também pelos tokens.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, banner principal,
   categorias, carrinho, rodapé, card, layout e miniaturas do produto, filtros e as seções da landing page)
   moram nas configurações globais, e não nas seções: preset só muda o que é global.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte dos títulos e a do texto. Antes de escolher uma fonte de títulos,
   confira os acentos ("você ê â ô ã õ ç ÇÃO") numa captura: circunflexo solto ou til torto não serve.
   A entrelinha dos títulos (`--lh`) é a menor em que um Ç não encosta num acento logo abaixo: 1,2 com a
   Big Shoulders (o mínimo dela é 1,14) e 1,28 com as fontes largas, pelo `data-heading='wide'` (a Albert
   Sans Black pede 1,26; a Red Hat Display e a fonte do sistema, menos de 1,18). Mais apertada, o til de
   "SALÃO" encosta no "O" da linha de cima.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.
12. **Número do lojista leva `manual`.** Seção que mostra número digitado pelo lojista (resultados, pessoas na
    loja, prazo de oferta) declara o aviso `manual` no schema e não traz, por padrão, número que pareça dado
    da loja: os padrões de "Resultados em números" descrevem o próprio cronograma (4 semanas, 3 etapas).

## Dados de cada produto

O tema não inventa campos de produto. O que é de cada produto vem dos selos e das especificações que o
lojista cadastra:

- Os selos chamados Hidratação, Nutrição e Reconstrução viram o selo da etapa (H, N e R) nos cards, na cor
  da etapa, e destacam as lavagens dela na seção Cronograma capilar da página de produto e da landing page.
  Os selos Liso, Ondulado, Cacheado e Crespo (e "Todos os tipos") marcam "Para qual cabelo".
- As linhas "Nome: valor" das especificações (ou da descrição) valem produto a produto: "Tipo de cabelo:
  Cacheado, Crespo", "Etapa: Nutrição", "Modo de uso: ..." (cada frase vira um passo de Como usar) e
  "Ativos: Queratina, Pantenol" (a seção Ativos mostra só esses, com o que cada um faz escrito uma vez na
  própria seção). O nome de cada linha é um campo da seção, com nomes alternativos separados por vírgula.
- Sem o dado no produto, a seção some ou usa o texto da própria seção (Como usar), e o editor mostra uma
  dica de como preencher.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, antes e depois, cronograma, como usar, resultados, comparativo, avaliações, perguntas e a barra de
  compra fixa), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa, aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`) e mostra "Para qual cabelo"
  quando o produto tem o dado.
- O grupo "Landing page" das configurações globais escolhe o estilo das seções (`lp_style`: cartaz, limpo ou
  blocos de cor), da compra (`lp_offer`), da contagem (`lp_countdown`), das garantias (`lp_guarantees`) e das
  avaliações (`lp_reviews`), e a cor do botão de compra (`lp_button`). O `src/page.tsx` passa cada um para o
  `<main>` como `data-lp-*`, e o CSS do fim do `styles/theme.css` faz o resto.
- Têm `landing` em `pages` as seções que só leem os próprios campos ou o produto da página: `actives`,
  `banners`, `before-after`, `buy-bar`, `compare`, `faq`, `how-to`, `image-text`, `logos`, `multicolumn`,
  `results`, `rich-text`, `schedule`, `testimonials`, `trust-bar` e `video`. As outras (`categories`,
  `collection`, `hair-types`, `hero`, `kits`, `newsletter` e `products`) ficaram de fora: listam outros
  produtos, levam para outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo. No estilo "Numa barra no topo", o computador mostra a `FilterBar` (um
  menu por grupo) e o celular continua com o painel.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva os banners até a borda e dá à vitrine de 4 a 6 colunas; o texto longo (`.prose`) fica em 72ch.
- O layout da página de produto (`product_layout`) é global: título gigante no topo (o nome do produto em toda a
  largura, com a galeria e a compra lado a lado embaixo), galeria lateral clássica ou galeria em grade. No
  título no topo, o `<h1>` da `ProductView` fica só para leitores de tela, e o título grande é o mesmo nome,
  com `aria-hidden`; o tamanho dele sai do número de letras (`--chars`). As miniaturas (`product_gallery`)
  ficam ao lado, embaixo ou numeradas.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: sanfonas mínimas, o padrão, e acordeão ou abas, como na configuração global "Descrição,
  detalhes e entrega".
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto.
- Com a seção Barra de compra fixa na página, ela faz o papel da barra do celular: o botão de compra da
  `ProductView` deixa de ficar fixo embaixo.

## Estilo do tema

- **Segmento:** cuidados com o cabelo: cosméticos capilares, tratamento, finalização, cachos e ferramentas.
- **Tom:** profissional de salão e bem brasileiro. Os textos falam com "você", em frases curtas e diretas, com o
  vocabulário do segmento ("fio", "mecha", "cronograma", "hidratação, nutrição e reconstrução", "liso,
  ondulado, cacheado, crespo", "finalizar"). O carrinho é "carrinho".
- **Tipografia:** Big Shoulders Display nos títulos, condensada, no peso 800, em maiúsculas e grande (o banner
  e o nome do produto chegam a 10rem); Albert Sans no texto, com rótulos pequenos em maiúsculas e espaçados.
  Red Hat Display é a alternativa dos presets (títulos em caixa normal no Cachos, texto no Brilho). Com uma
  fonte de títulos larga, o `<main>` leva `data-heading="wide"` e os títulos encolhem (`--hw`).
- **Cores:** contraste forte. O Salão é branco, quase preto e violeta elétrico (`--c-accent`); o segundo acento
  (`--c-accent-2`) contrasta com o primeiro. As etapas do cronograma têm cores claras (água, âmbar e lilás), com
  texto escuro (`--c-step-text`). `--c-sale` e `--c-save` ficam no preço.
- **Formas e ritmo:** cantos retos no Salão (`--radius` 0), linhas grossas de 2px (`--rule`), botões retangulares
  em maiúsculas que ficam violeta no hover, o quadradinho de acento antes de cada sobretítulo e números grandes
  (01, 02...) nos passos, nas perguntas e no ranking. Página de até 1360px; o espaço entre seções vai de 64 a
  128px vezes `--space`. Na rolagem, os blocos sobem de leve.
- **Desenhos:** sem foto, o tema desenha: a mecha do banner (fios grossos que ondulam juntos), a curvatura de cada
  tipo de cabelo (liso, ondulado, cacheado e crespo, também em ícone), o fio arrepiado e o fio alinhado do antes
  e depois e o selo redondo que gira. Sem pessoas, marcas ou logos.
- **Variações:** cabeçalho com os tipos de cabelo na barra, com o logo no centro ou mínimo; menu em gaveta ou
  tela cheia (no acento); banner dividido, cartaz ou imagem cheia; carrinho em gaveta, painel de baixo ou sob o
  ícone; rodapé em colunas, com a marca gigante ou compacto; card com faixa de cor, rótulo ou limpo; produto
  com título no topo, galeria clássica ou em grade; miniaturas ao lado, embaixo ou numeradas; filtros num
  painel, na lateral ou numa barra; categorias em blocos de cor, com foto ou numa lista gigante.
- **Presets:** Salão (o padrão: Big Shoulders e Albert Sans, cantos retos, banner dividido, card com faixa,
  produto com título no topo), Cachos (terracota, creme e verde-oliva; Red Hat Display em caixa normal, botões
  em pílula, cantos de 18px, logo no centro, banner cartaz, card limpo, galeria clássica, filtros na lateral,
  carrinho que sobe de baixo) e Brilho (escuro, champanhe e rosa; tela cheia, cabeçalho mínimo e transparente,
  banner de imagem cheia, card rótulo, galeria em grade com miniaturas numeradas, filtros numa barra, carrinho
  sob o ícone).
- **Fotos:** produto em fundo claro e liso, inteiro no card (o ajuste padrão não corta); banners com espaço para
  o título gigante, sem rostos identificáveis nem logos. No antes e depois, as duas fotos com o mesmo tamanho e
  enquadramento.
- **Evite:** cor de acento em áreas de texto corrido, título gigante em seção que já tem muito texto e número do
  lojista sem fonte.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768 e 1440 px de largura e nos três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.

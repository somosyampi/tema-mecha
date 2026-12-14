# Mecha

Tema da vitrine nova da Yampi para lojas de cuidados com o cabelo: cosméticos capilares, tratamento,
finalização, cachos e ferramentas. Tem cara de salão profissional, com contraste forte, títulos condensados
gigantes e uma cor vibrante, e vende pelo cronograma capilar, pela compra por tipo de cabelo, pelo antes e
depois e pelos kits de tratamento.

## Usar numa loja

Instale o Mecha pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Página inicial:** banner principal (dividido, cartaz ou imagem cheia, com um selo que gira e uma mecha
  desenhada quando ainda não há foto), barra de vantagens, "Qual é o seu cabelo?" (do liso ao crespo, em
  régua ou cartões), vitrine de coleção com até três abas e ranking, cronograma capilar, antes e depois,
  kits tratamento com a economia de cada kit, categorias, resultados em números, depoimentos com o tipo de
  cabelo, perguntas frequentes e chamada.
- **Página de produto:** três layouts (título gigante no topo, galeria lateral clássica e galeria em grade),
  preço com de/por, Pix e parcelas, "Para qual cabelo", cashback, desconto por quantidade e pelo valor,
  kits, garantias perto do botão, rotina completa (kits e compre junto), etapa do cronograma, como usar,
  ativos, avaliações e dúvidas, relacionados e barra de compra fixa.
- **Landing page:** as oito seções do kit de conversão com o desenho do tema e as seções do tema que valem
  nela: cronograma, antes e depois, resultados, como usar, comparativo, ativos, depoimentos e barra de
  compra fixa. O grupo "Landing page" das configurações escolhe o estilo das seções, da compra, da
  contagem, das garantias e das avaliações, e a cor do botão de compra.
- **Dados de cada produto:** os selos Hidratação, Nutrição e Reconstrução viram o selo da etapa (H, N e R)
  nos cards e destacam as lavagens dela no cronograma; os selos Liso, Ondulado, Cacheado e Crespo marcam
  "Para qual cabelo". As linhas "Tipo de cabelo:", "Etapa:", "Modo de uso:" e "Ativos:" nas
  especificações do produto fazem o mesmo, produto a produto.
- **Estilos para escolher:** cabeçalho com os tipos de cabelo na barra, com o logo no centro ou mínimo;
  menu em gaveta ou em tela cheia; carrinho em gaveta, num painel que sobe da borda de baixo ou sob o ícone;
  rodapé em colunas, com a marca gigante ou compacto; card com faixa de cor, rótulo ou limpo; miniaturas ao
  lado, embaixo ou numeradas; filtros num painel, na lateral ou numa barra; categorias em blocos de cor,
  com foto ou numa lista gigante.
- **Presets:** Salão (o padrão: preto, branco e violeta), Cachos (terracota, creme e verde-oliva) e Brilho
  (escuro, com champanhe e rosa), cada um com as cores, as fontes e os estilos de um tema completo.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes, os ícones e as
  miniaturas que o editor mostra nas opções de layout.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display), desenhada para a
  identidade da cidade de Chicago.
- [Albert Sans](https://fonts.google.com/specimen/Albert+Sans), de Andreas Rasmussen.
- [Red Hat Display](https://fonts.google.com/specimen/Red+Hat+Display), da MCKL.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).

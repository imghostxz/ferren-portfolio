# Site de portfólio da Ferren

Site estático (HTML, CSS e JS, sem dependências nem build). Para ver no PC, rode um servidor local nesta pasta, por exemplo `python -m http.server 8000`, e abra `http://localhost:8000`.

As cores vêm só das paletas de referência que a artista mandou (`#730c1e`, `#210207`, `#480415`, `#140f17`, `#000000`, `#6D001A`, `#FFFFFF`), definidas no topo de [css/style.css](css/style.css). O layout partiu do site de referência (cloudbepp.com).

Páginas: `index.html` (portfólio) e `terms.html` (termos e privacidade, só com o que o site já informa).

Fontes: Anton (títulos, parecida com o letreiro pesado que a Ferren pinta nas próprias obras), Schibsted Grotesk (texto) e Mrs Saint Delafield (assinatura). Os arquivos ficam em `fonts/`, com as licenças OFL.

## Onde editar

Tudo que muda com frequência fica no começo de [js/main.js](js/main.js):

| O quê | Onde | Como |
|---|---|---|
| **Preços** | `PLANS` → `usd` / `robux` | Troque `null` pelo texto, ex.: `usd: '$25', robux: '2,500 Robux'`. Quando houver qualquer preço, aparece o seletor USD / Robux. Com `null`, o card mostra "On request". |
| **Pacotes** | `PACKS` | Adicione linhas, ex.: `{ label: '3 artworks', usd: '...', robux: '...' }`. Vazio = "Coming soon, ask in a ticket". |
| **Perguntas frequentes** | `FAQ` | Pares de pergunta e resposta. |
| **Obras da galeria** | `ARTWORKS` | Uma linha por obra (id, categoria, tamanho e descrição). `mature: true` deixa a obra desfocada até o clique. `views` adiciona vistas extras no visualizador (close ou outra versão). |
| **Obras do topo (3D)** | `index.html`, bloco `stage-in` | Cada `<button class="plate ...">` é uma obra. Para trocar, mude `data-piece` (id da obra), o caminho da imagem, `width`/`height` e o `aria-label`. |
| **Faixa "Up close"** | `REEL` | Os closes da faixa logo abaixo do topo. Cada um abre a obra de onde veio. |
| **Miniaturas da apresentação** | `CHIPS` | Os closes que trocam uma vez dentro do texto "Ferren is a digital illustrator". |
| **Mosaico de detalhes** | `BENTO` | Os closes grandes abaixo da apresentação. |
| **Música** | `music` (em `js/main.js`) | Gerada no navegador, sem arquivo de áudio. Só toca quando o visitante aperta "Play music". |
| **Aviso dos filtros** | `FILTER_NOTES` | Ex.: o aviso de que os YCH ainda são esboços. Apague quando houver YCH finalizados. |

## Adicionar ou trocar artes

1. Coloque a imagem original numa pasta.
2. Em [tools/prepare_art.py](tools/prepare_art.py), adicione uma linha em `CROPS` com o id e o recorte. Se for captura de tela do Procreate, o recorte tira as barras do app.
3. Rode `python tools/prepare_art.py <pasta das imagens>` para gerar `art/full` e `art/thumb`.
4. Adicione a obra em `ARTWORKS`.

## Segurança

- O site só carrega arquivos dele mesmo. A regra (Content-Security-Policy) está no `<head>` das duas páginas e em `_headers` (Cloudflare). Script, estilo, fonte ou imagem de outro site é bloqueado, e também código escrito direto no HTML (`<script>...</script>`, `style="..."`).
- `_headers` só funciona na Cloudflare e precisa estar na raiz do que for publicado. Se houver outros sites na mesma publicação, troque `/*` pelo caminho desta pasta.
- Se ligar alguma estatística de visitas (como o Web Analytics da Cloudflare), a regra bloqueia, e o texto de privacidade em `terms.html` deixa de ser verdade: os dois precisam mudar juntos.
- `TERMOS-RASCUNHO.md` guarda cláusulas propostas, ainda não aprovadas. Está no `.gitignore` para não ir ao ar.

## Site no ar

Endereço: **https://ferren.myghostly.com/** (Cloudflare). Cópia antiga: https://imghostxz.github.io/ferren-portfolio/ (GitHub Pages). Um push atualiza só o GitHub; a Cloudflare precisa de `wrangler deploy`.

Para atualizar depois de editar algo, rode nesta pasta:

```bash
git add -A && git commit -m "Update site" && git push
```

O GitHub publica a nova versão em 1 ou 2 minutos. A pasta `tools/` não é enviada (está no `.gitignore`).

# OSA Experience — Edizione 2027 (site completo)

Landing page do evento, em italiano. HTML + CSS + JS puros, sem build e sem backend.

## Como abrir
Descompacte o ZIP inteiro e dê dois cliques em `index.html` (Chrome ou Edge).
As fontes vêm do Google Fonts; sem internet o site usa fontes de reserva (Georgia/Arial).
Para servir em localhost: `python -m http.server 8000` dentro desta pasta.

## O hero (topo da página)
Efeito de camadas com profundidade ("Multiplane Scroll Hero", cena Shoreline):
ao rolar, 7 camadas montam a imagem (céu, montanhas, vila, castelo, mulher, tecido, folhas),
ficam nítidas uma a uma e a câmera aproxima no final. O botão "Vedi la composizione" pula para a imagem montada.
- Código do efeito: `js/hero.js`. Imagens: `images/` (PNG/WebP com transparência, da mais distante para a mais próxima).
- Quanto dura a rolagem: variável `--len` no `.msh` de `css/style.css` (3.6 no desktop, 3 no celular).
- Quem prefere menos movimento (configuração do sistema) vê a imagem final, sem animação.

## O que ainda é placeholder (trocar antes de publicar)
Tudo está em `index.html`:
| Item | Onde procurar |
|---|---|
| Biografia da Kelly e demais relatores (a foto `images/kelly.webp` já está no site; trocar pela oficial se houver) | `id="portrait"` e "Biografia e relatori" |
| Programa detalhado (hoje só 3 horários) | `id="programma"` |
| Preço: **70 CHF é fictício** (só demonstração); colocar o valor real e remover o aviso | `class="price"` e `class="notice"` ao lado |
| Venda de ingressos (hoje só um aviso) | botão `id="reserve"` e a FAQ "Come posso acquistare" |
| Partners: hoje 3 fotos ilustrativas (`images/partner-1..3.webp`), não são logos; trocar pelos logos reais | `class="partners"` |
| Privacy e condições | rodapé |
| Faixa "ANTEPRIMA" no topo | `class="preview"` (apagar ao publicar) |

## Ao publicar
1. Remover `<meta name="robots" content="noindex,nofollow">` do `<head>` (hoje a página não é indexada pelo Google).
2. Em `og:image`, trocar `images/panorama.webp` pela URL completa (https://seudominio/images/panorama.webp), senão a prévia no WhatsApp/redes não aparece.
3. Conferir data, local e horários no bloco `application/ld+json` (dados estruturados de evento).

## Observações
- As imagens do hero e das seções são ilustrações geradas por IA, não fotos do evento (por isso a legenda "immagine illustrativa").
- Nenhum dado pessoal é coletado e nenhum pagamento é processado.

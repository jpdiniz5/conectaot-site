# ConectaOT: site institucional

Site estático, sem build: `index.html` (Início), `produtos.html` (casa dos 5 produtos), `industria.html`, `digital.html`, `privacidade.html` e `termos.html`.
Publicado na Vercel (projeto `conectaot-landing`), domínio www.conectaot.com.br. **Enviar para a branch `main` publica o site.**

## Como está montado (22/12/2026)
- Cada página traz o próprio CSS e JavaScript. O que é comum (menu, rodapé, cores) está repetido nas quatro: mudou em uma, mude nas outras.
- `/produtos` é a página completa de cada produto, com âncoras `#manejo`, `#cozimento`, `#cola`, `#conecta-etica` e `#agenda-saude`. Início, Indústria e Digital só mostram cartões curtos que levam a ela.
- **Indústria:** Cozimento, Cola e serviços sob medida. **Digital:** Manejo Florestal, Conecta Ética e Agenda Saúde. Landing pages e sistemas web sob medida saíram do site em 22/12/2026 (cópia no branch `restauracao-2026-12-22-antes-sem-paginas`).
- Botão que leva ao formulário já escolhe a opção pelo `data-tipo`, que precisa ser igual ao texto da opção.
- Imagens em `img/projetos/`, logotipos em `brand/`.
- Topo da Indústria e da Digital: as telas se alternam e os balões trocam junto. Tela nova precisa de nome, imagem e balões na mesma posição da lista.
- `modelos/` guarda blocos prontos para reusar e não vai para o site. `perfis.html`: cartões por tipo de cliente, que saíram da home em 22/12/2026.
- Trocas automáticas têm pausa e respeitam quem desativa animações.
- Cores: navy #0B132B, azul #5BC0DE e #1E7696, areia #F4D6B0, laranja #D97706, fundo #F3F7FA. Títulos em Plus Jakarta Sans, texto em Inter, números em JetBrains Mono.

## Onde mudar preço e status (atualizar à mão)
| Produto | Preço | Status | Cartões |
|---|---|---|---|
| Manejo Florestal | a partir de R$ 24,90/mês | No ar | produtos, index, digital |
| ConectaOT Cozimento | licença por planta | Em operação | produtos, index, industria |
| ConectaOT Cola | licença por planta | Pronto para instalar | produtos, index, industria |
| Conecta Ética | a partir de R$ 79,90/mês, teste grátis de 7 dias | No ar | produtos, index, digital |
| Agenda Saúde | a partir de R$ 129/mês | Em desenvolvimento | produtos, index, digital |

- Preço: linha `class="prc"` de cada cartão. Em `produtos.html`, mude também o `lowPrice` no JSON-LD do início do arquivo.
- Status: `class="st"` ao lado do nome do produto; em `produtos.html` ele aparece também no índice do topo.
- Agenda Saúde: ao lançar, mude ainda o texto no menu das quatro páginas, o botão "Quero ser avisado", a opção do formulário e o título da tela no topo da Digital.
- Ao mudar qualquer página, suba a versão do cache no `sw.js`.

## Pontos de restauração (branches)
- `versao-aprovada-2026-12-22`: versão atual, aprovada
- `restauracao-2026-12-22-antes-sem-paginas`: com landing pages e sistemas web
- `restauracao-2026-12-22`: site escuro anterior

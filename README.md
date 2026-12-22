# ConectaOT: site institucional

Site estático, sem build: `index.html` (Início), `industria.html`, `digital.html`, `privacidade.html` e `termos.html`.
Publicado na Vercel (projeto `conectaot-landing`), domínio www.conectaot.com.br. **Enviar para a branch `main` publica o site.**

## Como está montado (22/12/2026)
- Cada página traz o próprio CSS e JavaScript. O que é comum (menu, rodapé, cores) está repetido nas três: mudou em uma, mude nas outras.
- Imagens em `img/projetos/`, logotipos em `brand/`.
- Topo da Indústria e da Digital: as telas se alternam e os balões trocam junto. Tela nova precisa de nome, imagem e balões na mesma posição da lista.
- Trocas automáticas têm pausa e respeitam quem desativa animações.
- Cores: navy #0B132B, azul #5BC0DE e #1E7696, areia #F4D6B0, laranja #D97706, fundo #F3F7FA. Títulos em Plus Jakarta Sans, texto em Inter, números em JetBrains Mono.

## Preços escritos no site (atualizar à mão)
- Conecta Ética: a partir de R$ 79,90/mês, teste grátis de 7 dias
- Manejo Florestal: a partir de R$ 24,90/mês
- Agenda Saúde: a partir de R$ 129/mês (em desenvolvimento)

## Pontos de restauração (branches)
- `versao-aprovada-2026-12-22`: versão atual, aprovada
- `restauracao-2026-12-22`: site escuro anterior

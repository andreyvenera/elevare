# Elevare

> *Elevare* vem do latim *elevare*, associado a elevar, levantar, erguer ou fazer subir.

Sistema pessoal para atualizar os saldos das contas bancárias duas vezes por mês, acompanhar se o patrimônio subiu ou desceu e enviar o resumo no WhatsApp.

## Estrutura

| Caminho | O que é |
| --- | --- |
| `index.html` | Página do sistema |
| `assets/style.css` | Visual (tema grafite e paletas) |
| `assets/app.js` | Lógica do site, login, wallets, imóveis, histórico e WhatsApp |
| `assets/*.png` | Logo e ícones |
| `apps-script/Code.js` | Servidor no Google Apps Script (colar como `Code.gs` na planilha do Elevare) |

## Como funciona

O site roda no GitHub Pages e conversa com um App da Web do Google Apps Script. Os dados ficam numa planilha Google própria do Elevare, em blocos de JSON numa aba por usuário. A cotação do dólar vem da AwesomeAPI, com a ExchangeRate API como reserva.

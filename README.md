# Jogos e Tabuleiros PD#1

Landing page estática, mobile-first e acessível para captação de membros do grupo/canal de ofertas no WhatsApp **Jogos e Tabuleiros PD#1**.

## Regra Editorial Crítica

Este projeto monitora exatamente **7 lojas**: **Amazon, Mercado Livre, Shopee, Magazine Luiza, Nike, Shein e Adidas**.

Os links de **Nike, Shein e Adidas** (e das demais lojas) só entram quando têm relação direta com o objetivo do grupo: roupas com referência a jogos, cartas, RPG, cultura geek/retrô, edições/collabs temáticas ou peças confortáveis voltadas ao público de encontros de jogos. **Nada de ofertas genéricas fora do tema.**

## Estrutura de Arquivos

```text
/
├── index.html
├── privacidade.html
├── termos.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── config.js        # Único arquivo central de edição
│   │   └── app.js           # Lógica de FAQ, filtros, marquee, vagas e in-app browser
│   └── img/
│       └── logo-pd1.svg
├── docs/
│   └── operacao-whatsapp.md # Descrição do grupo/canal, templates e checklist de afiliados
└── README.md
```

## Como Editar (`assets/js/config.js`)

Abra [`assets/js/config.js`](assets/js/config.js) e atualize:
- `whatsappGroupUrl`: cole o link real `https://chat.whatsapp.com/...` do grupo.
- `whatsappChannelUrl`: opcional; se preenchido, exibe o botão secundário **Seguir no Canal (número oculto)**.
- `contactEmail`: informe um e-mail dedicado ao projeto (usado no rodapé, Política de Privacidade e Termos de Uso).
- `groupCapacityMode`: mantenha `"open"` para evitar falsa escassez, ou use `"manual_slots"` com `remainingSlots` e `maxSlots` reais.
- `sampleOffers`: revise os exemplos ilustrativos mantendo o selo visível de exemplo.

## Testes Locais

Execute um servidor estático simples na pasta do projeto:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000` e teste no modo celular (`F12`).

## Deploy Gratuito

Por ser 100% estático (HTML + CSS + JS Vanilla), publique gratuitamente em:
- **GitHub Pages**
- **Netlify**
- **Vercel**

Conectar um domínio próprio (`.com.br`) reforça a credibilidade e facilita aprovações em redes de afiliação (especialmente Nike e Adidas).

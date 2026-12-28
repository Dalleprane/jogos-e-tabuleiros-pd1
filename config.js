/**
 * Configuração Central — Jogos e Tabuleiros PD#1
 * Edite APENAS este arquivo para atualizar links, e-mail, vagas e exemplos.
 */
window.PD1_CONFIG = {
  brandName: "Jogos e Tabuleiros PD#1",
  whatsappGroupUrl: "https://chat.whatsapp.com/FfAmPFzz2NkBZM7a6zADKV?s=cl&p=a&iam=2",
  whatsappChannelUrl: "", // Opcional: preencha para exibir botão secundário "Seguir no Canal (número oculto)"
  contactEmail: "contato@SEU-DOMINIO-AQUI.com.br",

  // "open" = sem falsa escassez | "manual_slots" = usa remainingSlots e maxSlots reais
  groupCapacityMode: "open",
  remainingSlots: null,
  maxSlots: null,
  temporaryMessagesDays: 7,

  stores: [
    "Amazon",
    "Mercado Livre",
    "Shopee",
    "Magazine Luiza",
    "Nike",
    "Shein",
    "Adidas"
  ],

  // Exemplos ilustrativos exibidos na seção "Como uma oferta chega no grupo"
  sampleOffers: [
    {
      id: "ex-1",
      category: "jogos",
      tag: "[JOGO]",
      store: "Mercado Livre",
      title: "Ticket To Ride Jogo De Tabuleiro Galápagos",
      meta: "PT-BR • Jogo Base • 31% OFF conferido no anúncio",
      oldPrice: "R$ 449,99",
      newPrice: "R$ 308,56"
    },
    {
      id: "ex-2",
      category: "jogos",
      tag: "[JOGO]",
      store: "Mercado Livre",
      title: "Kingdomino Jogo de Tabuleiro 2025 Papergames",
      meta: "PT-BR • Jogo Base • 2 a 4 Jogadores",
      oldPrice: "",
      newPrice: "R$ 223,00"
    },
    {
      id: "ex-3",
      category: "jogos",
      tag: "[JOGO]",
      store: "Mercado Livre",
      title: "Jogos Clássicos Dama Ludo Baralho Mico Burro Dominó Copag",
      meta: "Kit 8 jogos clássicos • Família e amigos",
      oldPrice: "",
      newPrice: "R$ 59,99"
    },
    {
      id: "ex-4",
      category: "roupas",
      tag: "[ROUPA]",
      store: "Mercado Livre",
      title: "Camiseta Calvin Klein Piquet (Minimalista)",
      meta: "Vendido por Loja Oficial no ML • Confira a tabela de medidas",
      oldPrice: "R$ 299,00",
      newPrice: "R$ 119,00"
    },
    {
      id: "ex-5",
      category: "roupas",
      tag: "[ROUPA]",
      store: "Shopee",
      title: "Blusa Feminina Manga 3/4 Tecido Crepe",
      meta: "Detalhe social elegante • Confira a tabela de medidas antes de fechar",
      oldPrice: "R$ 90,00",
      newPrice: "R$ 29,90"
    }
  ],

  copyrightYear: new Date().getFullYear()
};

export const offers = {
  basic: {
    name: "Fábrica de Mimos de Natal — Edição Essencial",
    price: "8,90",
    checkoutUrl: "https://pay.cakto.com.br/m3cpx6a_1440212",
  },
  complete: {
    name: "Fábrica de Mimos de Natal — Edição Completa",
    price: "15,90",
    checkoutUrl: "https://pay.cakto.com.br/sh39pqi_1440255",
  },
} as const;
export type OfferKind = keyof typeof offers;

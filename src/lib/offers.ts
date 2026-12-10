export const offers = {
  basic: { price: "10,00", checkoutUrl: "https://pay.cakto.com.br/m3cpx6a_1440212" },
  complete: { price: "19,90", checkoutUrl: "https://pay.cakto.com.br/sh39pqi_1440255" },
} as const;
export type OfferKind = keyof typeof offers;

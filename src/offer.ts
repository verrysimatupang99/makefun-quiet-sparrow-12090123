export type Offer = {
  name: string;
  buyers: string;
  priceUsd: number;
  depositUsd: number;
  deliverables: string[];
};

export const offer: Offer = {
  name: 'dormant-quote revival',
  buyers: 'HVAC, plumbing, roofing firms',
  priceUsd: 400,
  depositUsd: 150,
  deliverables: [
    '3-touch text/email sequences',
  ],
};

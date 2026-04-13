export type PartnerKey = "airalo-thailand-esim" | "worldnomads-cover" | "bangkok-airport-transfer";

export type PartnerDefinition = {
  key: PartnerKey;
  interest: "esim" | "insurance" | "transport";
  title: string;
  url: string;
};

export const partners: Record<PartnerKey, PartnerDefinition> = {
  "airalo-thailand-esim": {
    key: "airalo-thailand-esim",
    interest: "esim",
    title: "Airalo Thailand eSIM",
    url: "https://www.airalo.com/thailand-esim",
  },
  "worldnomads-cover": {
    key: "worldnomads-cover",
    interest: "insurance",
    title: "World Nomads travel insurance",
    url: "https://www.worldnomads.com/travel-insurance",
  },
  "bangkok-airport-transfer": {
    key: "bangkok-airport-transfer",
    interest: "transport",
    title: "Bangkok airport transfer",
    url: "https://12go.asia/en/travel/bangkok",
  },
};

export const getPartner = (partnerKey: string) => {
  if (partnerKey in partners) {
    return partners[partnerKey as PartnerKey];
  }

  return null;
};

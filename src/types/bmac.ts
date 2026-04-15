export type CreatorTile = {
  image: string;
  title: string;
  supporters: string;
  href: string;
  side: "left" | "right";
  top: number;
  offset?: number;
  rotate: number;
};

export type MembershipTier = {
  name: string;
  price: string;
  banner: string;
  benefits: string[];
};

export type FeatureStatement = {
  lead: string;
  body: string;
};

export type EarnStat = {
  title: string;
  body: string;
};

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroButton {
  text: string;
  type: 'primary' | 'secondary' | 'tertiary';
  href: string;
  icon?: string;
}

export interface HeroSpec {
  label: string;
  value: string;
}

export interface AdvantageItem {
  icon: string;
  title: string;
  description: string;
  stat: string;
}

export interface RelatedProduct {
  icon: string;
  name: string;
  description: string;
  link: string;
}

export interface CaseItem {
  logo: string;
  name: string;
  case: string;
}

export interface ScenarioItem {
  icon: string;
  title: string;
  industries: string[];
  value: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

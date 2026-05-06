export type SubMenuItem = {
  label: string;
  href: string;
  color?: string;
  weight?: number;
  style?: "normal" | "italic" | "underline";
};

export type NavItem = {
  label: string;
  bold?: boolean;
  link?: string;
  submenu?: SubMenuItem[];
};

export type Benefit = { text: string; url: string };
export type TopLink = { text: string; href: string; image?: string };

export interface HeaderSectionProps {
  showTopBar?: boolean;
  benefits?: Benefit[];
  links?: TopLink[];
  nav?: NavItem[];
}

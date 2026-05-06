export interface FooterProps {
  social: FooterIcon[];
  payment: FooterPayment[];
  security: FooterSecurity[];
  columns: FooterColumn[];
  texts: string[];
}

interface FooterIcon extends FooterImage {
  link: string;
}

interface FooterImage {
  alt: string;
  image: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface FooterLink {
  text: string;
  href: string;
}

interface FooterPayment extends FooterImage {
  width: number;
  height: number;
}

interface FooterSecurity extends FooterImage {
  width: number;
  height: number;
  link: string;
}

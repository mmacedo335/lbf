import { FooterProps } from "./types";

export const footerMock: FooterProps = {
  social: [
    {
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-logo-footer-face-v2.svg",
      alt: "Facebook",
      link: "https://www.facebook.com/lbfjoiasoficial",
    },
    {
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-logo-footer-insta-v2.svg",
      alt: "Instagram",
      link: "https://www.instagram.com/lbfjoiasoficial",
    },
    {
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-logo-footer-pinterest-v2.svg",
      alt: "Pinterest",
      link: "https://br.pinterest.com/lbfjoiasoficial_/",
    },
  ],
  payment: [
    {
      alt: "Mastercard",
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-payments-mastercard.svg",
      width: 28,
      height: 20,
    },
    {
      alt: "Visa",
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-payments-visa.svg",
      width: 36,
      height: 12,
    },
    {
      alt: "American Express",
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-payments-american.svg",
      width: 21,
      height: 16,
    },
    {
      alt: "Elo",
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-payments-elo.svg",
      width: 17,
      height: 17,
    },
    {
      alt: "Pix",
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-payments-pix.svg",
      width: 18.5,
      height: 18.5,
    },
  ],
  security: [
    {
      alt: "Encrypts",
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-logo-encrypts.svg",
      width: 49,
      height: 41,
      link: "https://letsencrypt.org/",
    },
    {
      alt: "Site Seguro",
      image:
        "https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-logo-site-seguro.svg",
      width: 69,
      height: 32,
      link: "/",
    },
  ],
  columns: [
    {
      title: "INSTITUCIONAL",
      links: [
        { href: "/institucional/quem-somos", text: "Quem Somos" },
        {
          href: "/institucional/duvidas-frequentes",
          text: "Dúvidas Frequentes",
        },
      ],
    },
    {
      title: "INFORMAÇÕES",
      links: [
        {
          href: "/institucional/politica-de-privacidade",
          text: "Política de Privacidade",
        },
        {
          href: "/institucional/politica-de-entrega",
          text: "Política de Entrega",
        },
        {
          href: "/institucional/trocas-e-devolucoes",
          text: "Trocas e Devoluções",
        },
        { href: "/nossas-lojas", text: "Nossas Lojas" },
        { href: "/", text: "Ouvidoria" },
      ],
    },
    {
      title: "ATENDIMENTO",
      links: [
        { href: "", text: "Segunda à Sexta das 8:00 às 18:00" },
        { href: "tel:11956524483", text: "(11) 95652-4483" },
        {
          href: "mailto:ecommerce@lbfjoias.com.br",
          text: "ecommerce@lbfjoias.com.br",
        },
      ],
    },
    {
      title: "NOSSOS SHOWROOMS",
      links: [
        {
          href: "",
          text: "<strong>São Paulo</strong> - Rua Frei Caneca, 558\n5º andar - Conjunto 502 - Consolação\n(11) 2339-2559",
        },
        {
          href: "",
          text: "<strong>Limeira</strong> - Av. Mal. Artur da Costa e Silva, 1275\nSalas 19 e 20 - Jardim Gloria - Mercado da Semijoia\n(19) 99850-2526",
        },
        { href: "", text: "<strong>Showroom Online</strong>\n(11) 96409-9880" },
      ],
    },
  ],
  texts: [
    "L Moraes Bijuterias e Acessórios LTDA - Todos os direitos reservados | CNPJ: 29.288.224/0001-22 | Rua Frei Caneca, 558 | Consolação | São Paulo | SP",
  ],
};

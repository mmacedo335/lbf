"use client";

import React, { useMemo, useState, useRef, useEffect } from "react";
import styles from "./VipTabsAndLanding.module.scss";
import { useIsMobile } from "../VipCollectionsShowcase/VipCollectionsShowcase";
import EmpreendaNewsletterContent from "./EmpreendaNewsletterContent";

type ImgBlock = { src: string; alt?: string; caption?: string };
type DuoImgs = {
  left: string;
  right: string;
  altLeft?: string;
  altRight?: string;
};
type Step = { img: string; n: string; title: string; desc: string };
type BenefitItem = {
  src: string;
  alt?: string;
  text: string;
  w: number;
  h: number;
  maxW?: number;
};

type Testimonial = {
  logo: string;
  logoAlt?: string;
  title: string;
  descHtml: string;
  author: string;
  image: string;
  imageAlt?: string;
};

export interface VipTabsAndLandingProps {
  tabs?: Array<{ label: string; href?: string }>;
  leftTitle?: string;
  leftDescription?: string;
  leftMoods?: ImgBlock[];
  rightTitle?: string;
  rightDescriptionHtml?: string;

  leftImageDesktop?: string;
  leftImageMobile?: string;
  leftImageAlt?: string;

  timeTitle?: string;
  rowOneTitle?: string;
  rowOneDesc?: string;
  rowOneImages?: DuoImgs;
  rowTwoTitle?: string;
  rowTwoDesc?: string;
  rowTwoImages?: DuoImgs;
  ctaLabel?: string;

  stepsTitle?: string;
  steps?: Step[];

  benefitsTop?: BenefitItem[];
  benefitsBottom?: BenefitItem[];

  testimonialsTitle?: string;
  testimonials?: Testimonial[];
  testimonialsAutoPlayMs?: number;

  successMessage?: string;
  alreadySubscribedMessage?: string;
  errorMessage?: string;
  invalidEmailMessage?: string;
  namePlaceholder?: string;
  cpfCnpjPlaceholder?: string;
  emailPlaceholder?: string;
  cepPlaceholder?: string;
  ruaPlaceholder?: string;
  numeroPlaceholder?: string;
  complementoPlaceholder?: string;
}

const DEFAULT_TABS = [
  { label: "GUIA DE INFORMAÇÕES LBF" },
  { label: "GUIA DA EMPREENDEDORA" },
  { label: "LBF ECO" },
  { label: "BAIXAR CATÁLOGO" },
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    logo: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-logo-footer-insta-v2.svg",
    title: "80% DO MEU ESTOQUE É LBF!",
    descHtml:
      "Em 2023, durante uma transição de carreira, uma situação simples virou minha solução. Meu esposo tentou me presentear com uma joia, mas o atendimento foi ruim, e ele me sugeriu: por que não abrir sua própria marca? <br /><br />  Nunca imaginei empreender, especialmente com semijoias, mas acessórios sempre foram minha paixão, então decidi arriscar. Pesquisando, descobri a LBF e me apaixonei pelo design exclusivo, qualidade e variedade para mulheres reais. A LBF foi minha primeira parceira e hoje é a base das minhas escolhas. <br /><br />Empreender com a LBF é fazer parte de uma marca feita por mulheres, para mulheres e isso faz toda a diferença.",
    author: "Andreia Menten - Experimenten Moda Joia",
    image:
      "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
  },
];

export default function VipTabsAndLanding({
  tabs = DEFAULT_TABS,

  leftTitle = "CONHEÇA OS NOSSOS MOODS E DESCUBRA COMO CRIAR UMA LINHA DE SEMIJOIAS AUTÊNTICA PARA SUA LOJA!",
  leftDescription = "Com os Moods LBF, seu portfólio de joias folheadas ganha organização estratégica, garantindo compras mais assertivas e potencializando suas vendas",
  leftMoods,

  rightTitle = "HÁ 15 ANOS TRANSFORMANDO PAIXÃO EM NEGÓCIO",
  rightDescriptionHtml = `O momento ideal para investir em joias folheadas
no atacado é agora. Cadastre-se e descubra como transformar <i>semijoias</i> em um negócio exclusivo
e rentável <br /><br /> Aproveite frete grátis e R$ 100 OFF na primeira compra acima de R$ 1.500 com o cupom <strong>"100NAPRIMEIRA".</strong>`,

  timeTitle = "EMPREENDA NO SEU TEMPO",
  rowOneTitle = "Empreenda do seu jeito, com liberdade para crescer.",
  rowOneDesc = "Monte sua vitrine em casa, na sua loja ou em pontos parceiros. Você escolhe como empreender, enquanto a LBF oferece as melhores semijoias para alcançar lucros ilimitados.",
  rowOneImages,
  rowTwoTitle = "Venda online com conteúdo que valoriza suas semijoias.",
  rowTwoDesc = "Com a LBF, você conta com conteúdos estratégicos que facilitam a divulgação e facilitam suas vendas, fortalecendo sua marca.",
  rowTwoImages,
  ctaLabel = "CADASTRAR",

  stepsTitle = "3 PASSOS PARA COMEÇAR",
  steps,

  leftImageDesktop,
  leftImageMobile,
  leftImageAlt,

  benefitsTop,
  benefitsBottom,
  testimonialsTitle = "DEPOIMENTOS",
  testimonials,
  testimonialsAutoPlayMs = 0,

  successMessage = "Cadastro realizado com sucesso!",
  alreadySubscribedMessage = "Você já está cadastrado!",
  errorMessage = "Ocorreu um erro com sua solicitação",
  invalidEmailMessage = "E-mail inválido",
  namePlaceholder = "Nome completo*",
  cpfCnpjPlaceholder = "CPF/CNPJ*",
  emailPlaceholder = "E-mail*",
  cepPlaceholder = "CEP*",
  ruaPlaceholder = "Rua*",
  numeroPlaceholder = "Número",
  complementoPlaceholder = "Complemento",
}: VipTabsAndLandingProps) {
  const isMobile = useIsMobile(1024);
  const formRef = useRef<HTMLDivElement>(null);
  const timeBlockRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.location.hash === "#empreenda-form") {
      setTimeout(() => {
        if (formRef.current) {
          formRef.current.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        } else {
        }
      }, 500);
    } else if (window.location.hash === "#depoimentos") {
      setTimeout(() => {
        if (testimonialsRef.current) {
          const headerOffset = 200
          const elementPosition = testimonialsRef.current.getBoundingClientRect().top + window.scrollY
          const offsetPosition = elementPosition - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }
      }, 500)

    }
  }, []);

  useEffect(() => {
    if (window.location.hash === "#empreenda-form") {
      const timer = setTimeout(() => {
        const element = document.getElementById("empreenda-form");
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 1000);
      return () => clearTimeout(timer);
    } else if (window.location.hash === "#depoimentos") {
      const timer = setTimeout(() => {
        const element = document.getElementById("depoimentos")
        if (element) {
          const headerOffset = 200
          const elementPosition = element.getBoundingClientRect().top + window.scrollY
          const offsetPosition = elementPosition - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          })
        }
      }, 1000)

      return () => clearTimeout(timer);
    }
  }, []);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  console.log(tabs,'tabs')
  const handleTabClick = (index: number) => {
    if (index === tabs.length - 1) {
      window.location.href = tabs[index]?.href ?? '';
      return;
    }

    const sectionRefs = [formRef, timeBlockRef, benefitsRef, testimonialsRef];
    const targetRef = sectionRefs[index];

    if (targetRef) {
      scrollToSection(targetRef);
    }
  };

  const scrollToSection = (sectionRef: React.RefObject<HTMLDivElement>) => {
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const testiList = useMemo<Testimonial[]>(
    () =>
      testimonials && testimonials.length ? testimonials : DEFAULT_TESTIMONIALS,
    [testimonials]
  );

  const [testiIdx, setTestiIdx] = useState(0);
  const nextTesti = () => setTestiIdx((i) => (i + 1) % testiList.length);
  const prevTesti = () =>
    setTestiIdx((i) => (i - 1 + testiList.length) % testiList.length);

  React.useEffect(() => {
    if (!testimonialsAutoPlayMs) return;
    const id = setInterval(nextTesti, testimonialsAutoPlayMs);
    return () => clearInterval(id);
  }, [testimonialsAutoPlayMs, testiList.length]);

  const moods = useMemo<ImgBlock[]>(
    () =>
      leftMoods && leftMoods.length === 4
        ? leftMoods
        : [
          {
            src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
            caption: "Joias versáteis, atemporais e com design minimalista",
          },
          {
            src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
            caption: "Estilo com liberdade e diferentes composições.",
          },
          {
            src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-03.png",
            caption: "Clássicos repaginados na medida certa.",
          },
          {
            src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
            caption:
              "Inspirações do mundo da moda para quem é fã de tendências.",
          },
        ],
    [leftMoods]
  );

  const duo1 = useMemo<DuoImgs>(
    () =>
      rowOneImages ?? {
        left: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
        right:
          "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
      },
    [rowOneImages]
  );
  const duo2 = useMemo<DuoImgs>(
    () =>
      rowTwoImages ?? {
        left: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-03.png",
        right:
          "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
      },
    [rowTwoImages]
  );

  const stepCards = useMemo<Step[]>(
    () =>
      steps ?? [
        {
          img: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
          n: "01",
          title: "FAÇA SEU CADASTRO",
          desc: "Por favor, preencha o formulário com seus dados pessoais e documentos necessários para concluir seu cadastro.",
        },
        {
          img: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
          n: "02",
          title: "PREPARE SEU ESTOQUE INICIAL",
          desc: "Um estoque bem pensado facilita suas vendas e ajuda a encantar suas clientes desde o primeiro pedido.",
        },
        {
          img: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-03.png",
          n: "03",
          title: "RECEBA E VENDA COM CONFIANÇA",
          desc: "Com os produtos LBF em mãos, você está pronta para oferecer joias que encantam, geram lucro e fidelizam",
        },
      ],
    [steps]
  );

  const benefitsRow1 = useMemo<BenefitItem[]>(
    () =>
      benefitsTop ?? [
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
          text: "Tendências em primeira mão",
          w: 81,
          h: 81,
          maxW: 176,
        },
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
          text: "Peças para todos gostos",
          w: 72,
          h: 72,
          maxW: 203,
        },
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-03.png",
          text: "Novidades mensais 100%",
          w: 61,
          h: 66,
        },
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
          text: "Material de marketing exclusivo",
          w: 66,
          h: 66,
          maxW: 285,
        },
      ],
    [benefitsTop]
  );

  const benefitsRow2 = useMemo<BenefitItem[]>(
    () =>
      benefitsBottom ?? [
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-01.png",
          text: "Sua independência financeira garantida",
          w: 84,
          h: 66,
          maxW: 276,
        },
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
          text: "Faça o seu horário",
          w: 72,
          h: 72,
        },
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-03.png",
          text: "Potencial de ganhos ilimitados",
          w: 81,
          h: 71,
          maxW: 247,
        },
        {
          src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-hero-tiles-mock-02.png",
          text: "Peças de alta procura",
          w: 78,
          h: 66,
        },
      ],
    [benefitsBottom]
  );

  return (
    <section className={styles.wrapper}>
      <div className={`${styles.limit} ${styles.tabs}`}>
        {tabs.map((t, i) => (
          <button
            key={`${t.label}-${i}`}
            className={`${styles.tab} ${i === tabs.length - 1 ? styles.primary : ""
              }`}
            type="button"
            aria-label={t.label}
            onClick={() => handleTabClick(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        className={`${styles.limit} ${styles.split}`}
        ref={formRef}
        id="empreenda-form"
      >
        <div className={styles.leftCard}>
          {(leftImageDesktop || leftImageMobile) && (
            <div className={styles.leftImageContainer}>
              <img
                src={isMobile ? leftImageMobile : leftImageDesktop}
                alt={leftImageAlt ?? ""}
                className={styles.leftImage}
              />
            </div>
          )}
        </div>

        <div className={styles.rightCard}>
          <h4 className={styles.rightTitle}>{rightTitle}</h4>
          <div
            className={styles.rightDesc}
            dangerouslySetInnerHTML={{ __html: rightDescriptionHtml }}
          />

          <EmpreendaNewsletterContent
            successMessage={successMessage}
            alreadySubscribedMessage={alreadySubscribedMessage}
            errorMessage={errorMessage}
            invalidEmailMessage={invalidEmailMessage}
            ctaLabel={ctaLabel}
            namePlaceholder={namePlaceholder}
            cpfCnpjPlaceholder={cpfCnpjPlaceholder}
            emailPlaceholder={emailPlaceholder}
            cepPlaceholder={cepPlaceholder}
            ruaPlaceholder={ruaPlaceholder}
            numeroPlaceholder={numeroPlaceholder}
            complementoPlaceholder={complementoPlaceholder}
          />
        </div>
      </div>

      <div className={`${styles.limit} ${styles.timeBlock}`} ref={timeBlockRef}>
        <h3 className={styles.timeTitle}>{timeTitle}</h3>

        <div className={styles.timeRowContent}>
          <div className={styles.timeRow}>
            <div className={styles.timeText}>
              <h4>{rowOneTitle}</h4>
              <p>{rowOneDesc}</p>
            </div>
            <div className={styles.duoImgs}>
              <img src={duo1.left} alt={duo1.altLeft ?? ""} />
            </div>
          </div>

          {isMobile && (
            <button className={styles.btnPrimary} onClick={scrollToForm}>
              {ctaLabel}
            </button>
          )}

          <div className={styles.timeRow}>
            <div className={styles.timeText}>
              <h4>{rowTwoTitle}</h4>
              <p>{rowTwoDesc}</p>
            </div>
            <div className={styles.duoImgs}>
              <img src={duo2.left} alt={duo2.altLeft ?? ""} />
            </div>
          </div>
        </div>

        {!isMobile && (
          <button className={styles.btnPrimary} onClick={scrollToForm}>
            {ctaLabel}
          </button>
        )}
      </div>

      {isMobile && (
        <div className={`${styles.limit} ${styles.benefits}`}>
          <div className={styles.benefitsRow}>
            {benefitsRow1.map((b, idx) => (
              <div className={styles.benefitItem} key={`btop-${idx}`}>
                <div className={styles.benefitItemImg}>
                  <img
                    src={b.src}
                    alt={b.alt ?? ""}
                    style={{ width: b.w, height: b.h }}
                  />
                </div>
                <div
                  className={styles.benefitText}
                  style={b.maxW ? { maxWidth: b.maxW } : undefined}
                >
                  {b.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={`${styles.limit} ${styles.steps}`} ref={stepsRef}>
        <h3 className={styles.stepsTitle}>{stepsTitle}</h3>

        <div className={styles.cards}>
          {stepCards.map((s, i) => (
            <article className={styles.card} key={`${s.n}-${i}`}>
              <figure className={styles.cardMedia}>
                <img src={s.img} alt="" />
              </figure>
              {isMobile && (
                <div className={styles.cardBody}>
                  <div className={styles.cardBodyMob}>
                    <div className={styles.badge}>{s.n}</div>
                    <h4 className={styles.cardTitle}>{s.title}</h4>
                  </div>
                  <p className={styles.cardDesc}>{s.desc}</p>
                </div>
              )}
              {!isMobile && (
                <div className={styles.cardBody}>
                  <div className={styles.badge}>{s.n}</div>
                  <h4 className={styles.cardTitle}>{s.title}</h4>
                  <p className={styles.cardDesc}>{s.desc}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className={`${styles.limit} ${styles.benefits}`} ref={benefitsRef}>
        {!isMobile && (
          <div className={styles.benefitsRow}>
            {benefitsRow1.map((b, idx) => (
              <div className={styles.benefitItem} key={`btop-${idx}`}>
                <div className={styles.benefitItemImg}>
                  <img
                    src={b.src}
                    alt={b.alt ?? ""}
                    style={{ width: b.w, height: b.h }}
                  />
                </div>
                <div
                  className={styles.benefitText}
                  style={b.maxW ? { maxWidth: b.maxW } : undefined}
                >
                  {b.text}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className={`${styles.benefitsRow} ${styles.benefitsRowBottom}`}>
          {benefitsRow2.map((b, idx) => (
            <div className={styles.benefitItem} key={`bbot-${idx}`}>
              <div className={styles.benefitItemImg}>
                <img
                  src={b.src}
                  alt={b.alt ?? ""}
                  style={{ width: b.w, height: b.h }}
                />
              </div>
              <div
                className={styles.benefitText}
                style={b.maxW ? { maxWidth: b.maxW } : undefined}
              >
                {b.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`${styles.limit} ${styles.testimonials}`}
        ref={testimonialsRef}
        id="depoimentos"
      >
        <h3 className={styles.timeTitle}>
          {testimonialsTitle ?? "DEPOIMENTOS"}
        </h3>

        <div className={styles.testiViewportContent}>
          <div className={styles.testiViewport}>
            <div
              className={styles.testiTrack}
              style={{ transform: `translateX(-${testiIdx * 100}%)` }}
            >
              {testiList.map((t, i) => (
                <div className={styles.testiSlide} key={`testi-${i}`}>
                  <div className={styles.testiGrid}>
                    <div className={styles.testiCard}>
                      {t.logo ? (
                        <img
                          className={styles.testiLogo}
                          src={t.logo}
                          alt={t.logoAlt ?? ""}
                          width={35}
                          height={30}
                        />
                      ) : null}

                      <strong className={styles.testiTitle}>{t.title}</strong>

                      <div
                        className={styles.testiDesc}
                        dangerouslySetInnerHTML={{ __html: t.descHtml }}
                      />

                      <div className={styles.testiAuthor}>{t.author}</div>
                    </div>

                    <div className={styles.testiImageWrap}>
                      <img src={t.image} alt={t.imageAlt ?? ""} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {testiList.length > 1 && (
            <>
              <button
                aria-label="Anterior"
                className={`${styles.testiArrow} ${styles.testiArrowPrev}`}
                onClick={prevTesti}
                type="button"
              ></button>
              <button
                aria-label="Próximo"
                className={`${styles.testiArrow} ${styles.testiArrowNext}`}
                onClick={nextTesti}
                type="button"
              ></button>
            </>
          )}
        </div>

        {testiList.length > 1 && (
          <div className={styles.testiDots}>
            {testiList.map((_, i) => (
              <button
                key={`dot-${i}`}
                aria-label={`Ir para slide ${i + 1}`}
                className={`${styles.testiDot} ${i === testiIdx ? styles.isActive : ""
                  }`}
                onClick={() => setTestiIdx(i)}
                type="button"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

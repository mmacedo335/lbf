import { footerMock } from "../../components/general/Footer/footerMock";

const FooterMockedComponent = () => {
  const safe = {
    social: footerMock.social,
    payment: footerMock.payment,
    security: footerMock.security,
    columns: footerMock.columns,
    texts: footerMock.texts,
  };

  const hasTexts = Array.isArray(safe.texts) && safe.texts.length > 0;

  return (
    <>
      <style>
        {`
            .footer {
  background: white;
  padding: 0;
}
.footer .footerContainer {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 20px;
}
@media screen and (min-width: 1023px) {
  .footer .footerContainer {
    margin: 0 auto;
    max-width: 1200px;
    padding: 0;
  }
}
@media (min-width: 1400px) {
  .footer .footerContainer {
    max-width: 1306px;
  }
}
.footer .firstRow {
  display: flex;
  justify-content: space-between;
  padding: 40px 0 32px;
}
.footer .secondRow {
  display: flex;
  justify-content: start;
  padding-bottom: 32px;
  gap: 62px;
  align-items: center;
}
.footer .finalRow {
  border-top: 1px solid rgba(34, 34, 34, 0.2);
  padding: 17px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: space-between;
  margin: 0 30px;
}
.footer .finalRow p {
  color: #615756;
  text-align: center;
  font-size: 11px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  font-family: "Montserrat", sans-serif;
  letter-spacing: 1.5px;
}

.footerPartnerLogos {
  display: flex;
  align-items: center;
  gap: 25px;
}

.footerColumns {
  display: flex;
  width: 100%;
  justify-content: space-between;
  gap: 80px;
}
@media (min-width: 1024px) {
  .footerColumns {
    gap: 40px;
  }
}
@media (min-width: 1400px) {
  .footerColumns {
    gap: 80px;
  }
}
.footerColumns h3 {
  color: #615756;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  margin: 0;
  letter-spacing: 1.5px;
  font-family: "Montserrat", sans-serif;
}
@media (min-width: 1024px) {
  .footerColumns h3 {
    margin: 0 0 17px;
  }
}
.footerColumns .footerSocialInsideMobile {
  margin-bottom: 22px;
}
@media (min-width: 1024px) {
  .footerColumns .footerSocialInsideMobile {
    display: none;
  }
}
.footerColumns .footerSocialInside {
  display: none;
}
@media (min-width: 1024px) {
  .footerColumns .footerSocialInside {
    margin-top: 36px;
    display: block;
  }
}
.footerColumns .footerColumnsContainer {
  padding: 2px 0 11px 0;
  align-items: center;
  border-bottom: 1px solid #c1b1a2;
}
@media (min-width: 1024px) {
  .footerColumns .footerColumnsContainer {
    border: inherit;
    padding: 0;
  }
}
.footerColumns .footerColumnsContainer:nth-child(3) p {
  white-space: nowrap;
}
.footerColumns .footerColumnsContainer:last-child p {
  margin-bottom: 9px;
}
@media (min-width: 1024px) {
  .footerColumns .footerColumnsContainer:last-child p {
    margin-bottom: 17px;
  }
}
.footerColumns .footerColumnsContainer:last-child p:last-child strong {
  display: block;
}
.footerColumns .footerColumnsContainer [aria-expanded=true] .footerColumnArrow svg {
  transform: rotate(180deg);
}
.footerColumns .footerColumnsContainer .footerColumnHeader {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0;
}
@media (min-width: 1024px) {
  .footerColumns .footerColumnsContainer .footerColumnHeader .footerColumnArrow {
    display: none;
  }
}
.footerColumns .footerColumnsContainer .footerColumnHeader .footerColumnArrow svg {
  color: inherit;
  stroke: currentColor;
  -webkit-tap-highlight-color: transparent;
}
.footerColumns .footerColumnLinks {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 225px;
  margin-top: 12px;
}
@media (min-width: 1024px) {
  .footerColumns .footerColumnLinks {
    margin-top: 0;
  }
}
.footerColumns .footerColumnLinks .footerColumnLink,
.footerColumns .footerColumnLinks .footerColumnItem,
.footerColumns .footerColumnLinks .footerColumnLink a,
.footerColumns .footerColumnLinks .footerColumnItem a {
  color: #615756;
  font-size: 11px;
  font-weight: 400;
  line-height: 17px;
  letter-spacing: 1.5px;
  text-decoration: none;
  font-family: "Montserrat", sans-serif;
  text-decoration: none;
}
@media (min-width: 1024px) {
  .footerColumns .footerColumnLinks .footerColumnLink,
.footerColumns .footerColumnLinks .footerColumnItem,
.footerColumns .footerColumnLinks .footerColumnLink a,
.footerColumns .footerColumnLinks .footerColumnItem a {
    font-size: 13px;
    font-weight: 400;
    line-height: 22px;
  }
}
@media (min-width: 1400px) {
  .footerColumns .footerColumnLinks .footerColumnLink,
.footerColumns .footerColumnLinks .footerColumnItem,
.footerColumns .footerColumnLinks .footerColumnLink a,
.footerColumns .footerColumnLinks .footerColumnItem a {
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
  }
}
.footerColumns .footerColumnLinks .footerColumnLink:hover {
  color: #000;
}

.footerColumnPanel[data-open=false] {
  display: none;
}
@media (min-width: 1024px) {
  .footerColumnPanel[data-open=false] {
    display: block;
  }
}

.footerColumnPanel[data-open=true] {
  display: block;
}

.footerSocial {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.footerSocial .footerSocialMedias {
  display: flex;
  gap: 8px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
@media (min-width: 1024px) {
  .footerSocial .footerSocialMedias {
    flex-direction: column;
    align-items: start;
  }
}
.footerSocial .footerSocialMedias .footerSocialMediasContent {
  display: flex;
  gap: 14px;
}
.footerSocial .footerSocialMedias .footerSocialMediasContent img {
  width: 26px;
  height: 26px;
}
@media (min-width: 1024px) {
  .footerSocial .footerSocialMedias .footerSocialMediasContent img {
    width: 34px;
    height: 34px;
  }
}
.footerSocial .footerSocialMedias p {
  color: #615756;
  font-size: 12px;
  font-weight: 600;
  line-height: 100%;
  letter-spacing: 1.5px;
  font-family: "Montserrat", sans-serif;
  margin: 0;
}
@media (min-width: 1024px) {
  .footerSocial .footerSocialMedias p {
    margin: 0 0 21px;
  }
}

.footerPayments {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
@media screen and (min-width: 1023px) {
  .footerPayments {
    flex-direction: row;
  }
}
.footerPayments a {
  text-align: center;
  align-items: center;
  display: flex;
}
.footerPayments p {
  color: #615756;
  font-size: 12px;
  font-weight: 600;
  line-height: 100%;
  letter-spacing: 1.5px;
  font-family: "Montserrat", sans-serif;
  margin: 0;
  text-align: center;
  align-items: center;
  display: flex;
}
.footerPayments .footerPaymentsCards {
  display: flex;
  gap: 13px;
}
.footerPayments .footerPaymentsCards img {
  width: auto;
}

.finalRowContent {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  gap: 18px;
}
@media (min-width: 1023px) {
  .finalRowContent {
    flex-direction: row;
  }
}

.footerSecurity {
  gap: 20px;
  text-align: start;
  align-items: start;
  display: flex;
  flex-direction: column;
}
@media screen and (min-width: 1023px) {
  .footerSecurity {
    flex-direction: row;
    text-align: center;
    align-items: center;
  }
}
.footerSecurity p {
  color: #615756;
  font-size: 12px;
  font-weight: 600;
  line-height: 100%;
  letter-spacing: 1.5px;
  font-family: "Montserrat", sans-serif;
  margin: 0;
  text-align: center;
  align-items: center;
  display: flex;
}
.footerSecurity a {
  text-align: center;
  align-items: center;
  display: flex;
}
.footerSecurity .footerSecurityCards {
  display: flex;
  gap: 13px;
}

@media screen and (max-width: 1023px) {
  .footer {
    padding: 0 0 58px;
  }
  .footer .firstRow,
.footer .secondRow {
    flex-direction: column;
    text-align: start;
    align-items: start;
    gap: 25px;
  }
  .footer .firstRow {
    padding: 30px 0;
  }
  .footer .footerColumnLink {
    gap: 12px;
  }
  .footerColumns {
    margin: 0;
    gap: 8px;
    flex-direction: column;
  }
  .footerPayments .footerPaymentsCards {
    flex-wrap: wrap;
  }
  .footerSecurity .footerSecurityCards {
    flex-wrap: wrap;
  }
}
            `}
      </style>
      <footer className={"footer"} id="footer-page">
        <div className={"footerContainer"}>
          <div className={"firstRow"}>
            <div className={"footerColumns"}>
              <div className={"footerSocialInsideMobile"}>
                <div className={"footerSocial"}>
                  <div className={"footerSocialMedias"}>
                    <p>SIGA A LBF</p>
                    <div className={"footerSocialMediasContent"}>
                      {safe.social?.map((social) => (
                        <a
                          href={social?.link}
                          key={social?.alt}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <img
                            src={social?.image}
                            alt={social?.alt}
                            height={34}
                            width={34}
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {safe.columns.map((column, index) => {
                
                return (
                  <div key={column.title} className={"footerColumnsContainer"}>
                  
                      <h3 className={"footerColumnTitle"}>{column.title}</h3>

                    <div
                      id={`footer-col-panel-${index}`}
                      className={"footerColumnPanel"}
                      // data-open={isOpen ? "true" : "false"}
                    >
                      <div className={"footerColumnLinks"}>
                        {column.links.map((link) => {
                          if (link.href && link.href.length > 0) {
                            return (
                              <a
                                href={link.href}
                                key={link.text}
                                className={"footerColumnLink"}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: link.text,
                                  }}
                                />
                              </a>
                            );
                          }

                          return (
                            <p
                              key={link.text}
                              className={"footerColumnItem"}
                              dangerouslySetInnerHTML={{
                                __html: link.text,
                              }}
                            />
                          );
                        })}
                      </div>

                      {index === 0 && safe.social && safe.social.length > 0 && (
                        <div className={"footerSocialInside"}>
                          <div className={"footerSocial"}>
                            <div className={"footerSocialMedias"}>
                              <p>SIGA A LBF</p>
                              <div className={"footerSocialMediasContent"}>
                                {safe.social?.map((social) => (
                                  <a
                                    href={social?.link}
                                    key={social?.alt}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    <img
                                      src={social?.image}
                                      alt={social?.alt}
                                      height={34}
                                      width={34}
                                    />
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={"secondRow"}>
            <div className={"footerPayments"}>
              <p>PAGAMENTO</p>
              <div className={"footerPaymentsCards"}>
                {safe.payment?.map((payment, index) => (
                  <img
                    width={payment.width}
                    height={payment.height}
                    src={payment.image}
                    key={`${payment.alt ?? ""}-${index}`}
                  />
                ))}
              </div>
            </div>

            <div className={"footerSecurity"}>
              <p>SEGURANÇA</p>
              <div className={"footerSecurityCards"}>
                {safe.security?.map((item) => (
                  <a
                    href={item.link}
                    key={item.alt}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={item?.image}
                      alt={item?.alt}
                      key={item?.alt}
                      height={item?.height}
                      width={item?.width}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={"finalRow"}>
          <div className={"finalRowContent"}>
            {hasTexts &&
              safe.texts.map((text) => (
                <p key={text} className={"finalRowLine"}>
                  {text}
                </p>
              ))}
            <div className={"footerPartnerLogos"}>
              <a
                href={"https://agenciafg.com.br/"}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-logo-agency-fg.svg"
                  alt="Agencia FG Logo"
                  height={22}
                  width={77}
                />
              </a>

              <a href={"https://vtex.com/"} target="_blank" rel="noreferrer">
                <img
                  src="https://lbfsemijoias.vtexassets.com/arquivos/lbf-footer-logo-vtex.svg"
                  alt="VTEX Logo"
                  height={19}
                  width={53}
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterMockedComponent;

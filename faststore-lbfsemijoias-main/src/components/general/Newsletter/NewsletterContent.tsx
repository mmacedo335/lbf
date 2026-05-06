import { useState } from "react";
import { sendNewsletter } from "./sendNewsletter";
import styles from "./Newsletter.module.scss";
import { NewsletterProps } from "./types";
import useDeviceInfo from "../../../hooks/useDeviceInfo";
import Mail from "./assets/Mail.svg";
import Image from "next/image";

const NewsletterContent = ({
  successMessage,
  title,
  description,
  alreadySubscribedMessage,
  errorMessage,
  invalidEmailMessage,
  titleColor,
  descriptionColor,
  inputColor,
  sendColor,
  placeholderText,
  placeholderNameText,
}: NewsletterProps) => {
  const [status, setStatus] = useState<
    null | "error" | "success" | "in use" | "invalid email"
  >();
  const { width } = useDeviceInfo();

  return (
    <>
      <div className={styles.newsletterInfosContainer}>
        <div className={styles.newsletterInfosContainerContent}>
          <h4 className={styles.newsletterTitle} style={{ color: titleColor }}>
            <Image {...Mail} alt="Mail" width={26} height={19.5} />
            {title}
          </h4>
          {description ? (
            <p
              className={styles.newsletterDescription}
              style={{ color: descriptionColor }}
            >
              {description}
            </p>
          ) : null}
        </div>

        {status === "success" ? (
          <div className={styles.newsletterSuccessContainer}>
            <p className={styles.newsletterSuccess}>{successMessage}</p>
          </div>
        ) : (
          <div className={styles.newsletterInputGroup}>
            <input
              type="text"
              placeholder={placeholderNameText}
              style={{ color: inputColor }}
              data-fs-newsletter-name
              name="nome"
            />

            <input
              type="email"
              placeholder={placeholderText}
              required
              style={{ color: inputColor }}
              data-fs-newsletter-email
              name="email"
            />

            <button
              data-fs-newsletter-send
              style={{ backgroundColor: sendColor }}
              onClick={() => sendNewsletter(setStatus, width)}
            >
              ENVIAR
            </button>

            {status === "invalid email" && (
              <p className={styles.newsletterError}>{invalidEmailMessage}</p>
            )}

            {status === "in use" && (
              <p className={styles.newsletterError}>
                {alreadySubscribedMessage}
              </p>
            )}
            {status === "error" && (
              <p className={styles.newsletterError}>{errorMessage}</p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default NewsletterContent;

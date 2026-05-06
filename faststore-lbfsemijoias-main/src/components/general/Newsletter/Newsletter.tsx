import styles from "./Newsletter.module.scss";
import NewsletterContent from "./NewsletterContent";
import { NewsletterProps } from "./types";

const Newsletter = ({
  title = "FIQUE POR DENTRO",
  description = "RECEBA NOVIDADES E PROMOÇÕES POR E-MAIL",
  successMessage = "Obrigado por se inscrever na nossa newsletter",
  alreadySubscribedMessage = "Você já está cadastrado!",
  errorMessage = "Ocorreu um erro com sua solicitação",
  invalidEmailMessage = "E-mail inválido",
  backgroundColor = "#C1B1A2",
  titleColor = "#615756",
  descriptionColor = "#615756",
  inputColor = "#857874",
  sendColor = "#615756",
  placeholderText = "E-mail",
  placeholderNameText = "Nome",
}: NewsletterProps) => {
  return (
    <section className={styles.newsletter}>
      <div
        style={{
          backgroundColor: backgroundColor,
        }}
      >
        <NewsletterContent
          title={title}
          description={description}
          successMessage={successMessage}
          alreadySubscribedMessage={alreadySubscribedMessage}
          errorMessage={errorMessage}
          invalidEmailMessage={invalidEmailMessage}
          titleColor={titleColor}
          descriptionColor={descriptionColor}
          backgroundColor={backgroundColor}
          inputColor={inputColor}
          sendColor={sendColor}
          placeholderText={placeholderText}
          placeholderNameText={placeholderNameText}
        />
      </div>
    </section>
  );
};

Newsletter.displayName = "Newsletter";
export default Newsletter;

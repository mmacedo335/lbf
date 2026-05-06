import { useState } from "react";
import { sendEmpreendaNewsletter } from "./sendEmpreendaNewsletter";
import useDeviceInfo from "../../../hooks/useDeviceInfo";
import styles from "./VipTabsAndLanding.module.scss";

interface EmpreendaNewsletterContentProps {
  successMessage?: string;
  alreadySubscribedMessage?: string;
  errorMessage?: string;
  invalidEmailMessage?: string;
  ctaLabel?: string;
  namePlaceholder?: string;
  cpfCnpjPlaceholder?: string;
  emailPlaceholder?: string;
  cepPlaceholder?: string;
  ruaPlaceholder?: string;
  numeroPlaceholder?: string;
  complementoPlaceholder?: string;
}

const EmpreendaNewsletterContent = ({
  successMessage = "Cadastro realizado com sucesso!",
  alreadySubscribedMessage = "Você já está cadastrado!",
  errorMessage = "Ocorreu um erro com sua solicitação",
  invalidEmailMessage = "E-mail inválido",
  ctaLabel = "CADASTRAR",
  namePlaceholder = "Nome completo*",
  cpfCnpjPlaceholder = "CPF/CNPJ*",
  emailPlaceholder = "E-mail*",
  cepPlaceholder = "CEP*",
  ruaPlaceholder = "Rua*",
  numeroPlaceholder = "Número",
  complementoPlaceholder = "Complemento",
}: EmpreendaNewsletterContentProps) => {
  const [status, setStatus] = useState<
    null | "error" | "success" | "in use" | "invalid email"
  >();
  const { width } = useDeviceInfo();

  const maskCpfCnpj = (v: string) => {
    const d = v.replace(/\D/g, "");
    if (d.length <= 11) {
      return d
        .slice(0, 11)
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    return d
      .slice(0, 14)
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
  };

  const maskCep = (v: string) =>
    v
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/(\d{5})(\d)/, "$1-$2");

  if (status === "success") {
    return (
      <div className={styles.form}>
        <div className={styles.successContainer}>
          <p className={styles.successMessage}>{successMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        sendEmpreendaNewsletter(setStatus, width);
      }}
    >
      <input
        type="text"
        placeholder={namePlaceholder}
        data-fs-empreenda-name
        name="name"
        required
      />

      <input
        type="text"
        placeholder={cpfCnpjPlaceholder}
        data-fs-empreenda-cpf-cnpj
        name="cpfOrCnpj"
        required
        inputMode="numeric"
        onChange={(e) => {
          e.target.value = maskCpfCnpj(e.target.value);
        }}
      />

      <input
        type="email"
        placeholder={emailPlaceholder}
        data-fs-empreenda-email
        name="email"
        required
      />

      <input
        type="text"
        placeholder={cepPlaceholder}
        data-fs-empreenda-cep
        name="cep"
        required
        inputMode="numeric"
        onChange={(e) => {
          e.target.value = maskCep(e.target.value);
        }}
      />

      <input
        type="text"
        placeholder={ruaPlaceholder}
        data-fs-empreenda-rua
        name="rua"
        required
      />

      <div className={styles.row2}>
        <input
          type="text"
          placeholder={numeroPlaceholder}
          data-fs-empreenda-numero
          name="numero"
          inputMode="numeric"
        />
        <input
          type="text"
          placeholder={complementoPlaceholder}
          data-fs-empreenda-complemento
          name="complemento"
        />
      </div>

      <button className={styles.btnPrimary} type="submit">
        {ctaLabel}
      </button>

      {status === "invalid email" && (
        <p className={styles.errorMessage}>{invalidEmailMessage}</p>
      )}

      {status === "in use" && (
        <p className={styles.errorMessage}>{alreadySubscribedMessage}</p>
      )}

      {status === "error" && (
        <p className={styles.errorMessage}>{errorMessage}</p>
      )}
    </form>
  );
};

export default EmpreendaNewsletterContent;

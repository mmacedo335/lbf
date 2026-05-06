import styles from "./TextPartner.module.scss";
import type { TextPartnerProps } from "./types";
import PartnershipCall from "../PartnershipCall";
import PartnershipCallContact from "../PartnershipCallContact";

export default function TextPartner({
  contentText,
  background,
  partnershipProps,
  partnershipContactProps,
}: TextPartnerProps) {
  return (
    <section
      className={styles.containerItem}
      style={{ backgroundColor: background }}
      data-text-partner=""
    >
      <div className={styles.container}>
        <div
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: contentText || "" }}
        />
        <PartnershipCall {...partnershipProps} />
        <PartnershipCallContact {...partnershipContactProps} />
      </div>
    </section>
  );
}

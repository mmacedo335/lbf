import richTextToHtml from "../../utils/richTextToHtml";
import styles from "./RichTextUI.module.scss";
import type { RichText as RichTextProps } from "../../../@generated/cms/RichText";

const RichTextUI = ({
  font = "400 32px 'Alta', serif",
  text,
  textColor = "#615756",
  backgroundColor,
  alignItems = "center",
  textAlign = "center",
  lettersSpacing = "1px",
}: RichTextProps) => {
  if (!text) return null;

  return (
    <div
      className={styles.richText}
      style={{
        backgroundColor,
        color: textColor,
        textAlign: textAlign,
        font: font,
        alignItems: alignItems,
        letterSpacing: lettersSpacing,
      }}
      dangerouslySetInnerHTML={{ __html: richTextToHtml(text) }}
    />
  );
};

export default RichTextUI;

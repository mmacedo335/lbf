import { useEffect, useState } from "react";
import styles from "./RichText.module.scss";
import type { RichText as RichTextProps } from "../../../@generated/cms/RichText";
import RichTextUI from "../../ui/RichTextUI";
import Link from "next/link";

const RichText = ({
  font = "250 30px 'Montserrat', sans-serif",
  text,
  textAlignment,
  textColor = "#222",
  backgroundColor,
  linkSeeAll,
}: RichTextProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div
      className={`${styles.container} ${
        linkSeeAll ? styles.ContainertextSeeAll : ""
      }`}
    >
      <RichTextUI
        font={font}
        text={text}
        textAlignment={textAlignment}
        textColor={textColor}
        backgroundColor={backgroundColor}
      />

      {isMounted && linkSeeAll && (
        <Link href={linkSeeAll} className={styles.link}>
          VER TODOS
        </Link>
      )}
    </div>
  );
};

export default RichText;

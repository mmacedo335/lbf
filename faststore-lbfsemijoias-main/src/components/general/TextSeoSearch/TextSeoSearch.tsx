import { useEffect, useRef, useState } from "react";
import styles from "./TextSeoSearch.module.scss";
import { textSeoSearchMock } from "./mock";
import type { TextSeoSearchProps } from "./types";

const DEFAULT_MAX = 154;

export default function TextSeoSearch({
  title,
  description,
  maxHeight = DEFAULT_MAX,
}: TextSeoSearchProps) {
  const finalTitle = title || textSeoSearchMock.title;
  const raw = description || textSeoSearchMock.description;

  const html = /\<.+\>/.test(raw) ? raw : raw.replace(/\n/g, "<br />");

  const [expanded, setExpanded] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const check = () => setShowToggle(el.scrollHeight > maxHeight + 1);
    check();
    const onResize = () => check();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [html, maxHeight]);

  return (
    <section className={styles.container} data-text-seo="">
      {finalTitle && <h3 className={styles.title}>{finalTitle}</h3>}

      <div
        id="text-seo-content"
        ref={contentRef}
        className={`${styles.content} ${
          expanded ? styles.expanded : styles.collapsed
        }`}
        style={{ ["--collapsed-max" as any]: `${maxHeight}px` }}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {showToggle && (
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="text-seo-content"
        >
          {expanded ? "LER MENOS" : "LER MAIS"}
        </button>
      )}
    </section>
  );
}

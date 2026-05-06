import React, { useState } from "react";
import style from "./FaqItens.module.scss";
import Image from "next/image";
import Plus from "./assets/Plus.svg";
import Minus from "./assets/Minus.svg";

type FAQItem = {
  question: string;
  answerHtml?: string;
};

type FAQProps = {
  title?: string;
  items?: FAQItem[];
  testId?: string;
   colors?:{
    background?:string;
    textColor?:string;
  }
};

const FaqItens = ({ title = "", items = [], testId ,colors = {background:'',textColor:''}}: FAQProps) => {
  const [open, setOpen] = useState<Record<number, boolean>>({});

  const toggle = (i: number) => {
    setOpen((s) => ({ ...s, [i]: !s[i] }));
  };

  return (
    <section data-faq data-testid={testId ?? "faq"} className={style.faq}>
      {title ? <h2 data-faq-title>{title}</h2> : null}

      <div data-faq-list>
        {items.map((it, i) => {
          const isOpen = !!open[i];
          const qId = `faq-q-${i}`;
          const aId = `faq-a-${i}`;

          return (
            <div key={qId} data-faq-item className={isOpen ? style.isOpen : ""} style={isOpen ?{ backgroundColor: colors.background, color: colors.textColor } : undefined}>
              <button
                id={qId}
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={aId}
                data-faq-toggle
                style={{
                  width: "100%",
                  textAlign: "left",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  cursor: "pointer",
                  color:"inherit"
                }}
              >
                <span data-faq-question style={{color:"inherit"}}>{it.question}</span>

                <span
                  aria-hidden
                  style={{
                    display: "inline-block",
                    transition: "transform .2s ease",
                    fontSize: 18,
                    lineHeight: 1,
                    userSelect: "none",
                    color: "#615756",
                    minWidth: 18,
                    textAlign: "center",
                  }}
                >
                  {isOpen ? (
                    <Image {...Minus} alt="Minus" width={13} height={13} />
                  ) : (
                    <Image {...Plus} alt="Plus" width={13} height={13} />
                  )}
                </span>
              </button>

              {isOpen && it.answerHtml ? (
                <div
                  id={aId}
                  role="region"
                  aria-labelledby={qId}
                  data-faq-answer
                  style={{color:"inherit"}}
                >
                  <div 
                  style={{color:"inherit"}}
                  dangerouslySetInnerHTML={{ __html: it.answerHtml }}  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FaqItens;

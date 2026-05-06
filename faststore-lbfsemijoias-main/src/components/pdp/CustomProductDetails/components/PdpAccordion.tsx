import React, { useEffect, useMemo, useState } from "react";
import Plus from "./assets/Plus.svg";
import Minus from "./assets/Minus.svg";
import Image from "next/image";

type PdpAccordionProps = {
  description?: string;
  shippingNode?: React.ReactNode;
};

type Item = {
  key: "descricao" | "especificacoes" | "frete";
  title: string;
  content?: React.ReactNode;
  visible: boolean;
};

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const m = window.matchMedia(query);
    const onChange = () => setMatches(m.matches);
    onChange();
    m.addEventListener?.("change", onChange);
    return () => m.removeEventListener?.("change", onChange);
  }, [query]);
  return matches;
};

const stripAccents = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const normalize = (s: string) =>
  stripAccents(s)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[:\-–—]+$/, "")
    .trim();

const isUpperish = (line: string) => {
  const onlyLetters = stripAccents(line).replace(/[^A-Za-z]/g, "");
  if (onlyLetters.length < 3) return false;
  const uppers = onlyLetters.replace(/[^A-Z]/g, "").length;
  return uppers / onlyLetters.length >= 0.8;
};

const SPEC_KEYS = new Set([
  "especificacoes tecnicas",
  "ficha tecnica",
  "detalhes tecnicos",
  "caracteristicas tecnicas",
]);

const getHeaderKey = (line: string): "descricao" | "specs" | null => {
  const n = normalize(line);

  if (n === "descricao") return "descricao";
  if (SPEC_KEYS.has(n)) return "specs";

  if (isUpperish(line)) {
    if (/\bdescricao\b/.test(n)) return "descricao";
    if (
      /\b(especificacoes tecnicas|ficha tecnica|detalhes tecnicos|caracteristicas tecnicas)\b/.test(
        n
      )
    ) {
      return "specs";
    }
  }
  return null;
};

const splitDescription = (raw?: string) => {
  if (!raw) return { desc: "", specs: "" };

  let text = String(raw)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const lines = text.split("\n").map((l) => l.replace(/\s+/g, " ").trim());

  const headers = lines
    .map((line, idx) => ({ idx, key: getHeaderKey(line) }))
    .filter((h) => h.key !== null) as Array<{
    idx: number;
    key: "descricao" | "specs";
  }>;

  const join = (from: number, to: number) =>
    lines
      .slice(from, to)
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

  if (headers.length === 0) {
    return { desc: text, specs: "" };
  }

  const firstDesc = headers.find((h) => h.key === "descricao");
  const firstSpecs = headers.find((h) => h.key === "specs");

  let desc = "";
  let specs = "";

  if (firstDesc) {
    const next = headers.find((h) => h.idx > firstDesc.idx);
    const endDesc = next ? next.idx : lines.length;
    desc = join(firstDesc.idx + 1, endDesc);

    const startSpecs =
      next && next.key === "specs"
        ? next.idx + 1
        : firstSpecs
        ? firstSpecs.idx + 1
        : -1;

    if (startSpecs >= 0) {
      specs = join(startSpecs, lines.length);
    }
  } else if (firstSpecs) {
    desc = join(0, firstSpecs.idx);
    specs = join(firstSpecs.idx + 1, lines.length);
  } else {
    desc = text;
  }

  return { desc, specs };
};

const PdpAccordion = ({ description, shippingNode }: PdpAccordionProps) => {
  const isMobile = useMediaQuery("(max-width: 767px)");

  const { desc, specs } = useMemo(
    () => splitDescription(description),
    [description]
  );

  const items: Item[] = [
    {
      key: "descricao",
      title: "DESCRIÇÃO",
      content: desc ? (
        <div
          data-pdp-accordion-item--content
          style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}
        >
          {desc}
        </div>
      ) : null,
      visible: !!desc,
    },
    {
      key: "especificacoes",
      title: "ESPECIFICAÇÕES TÉCNICAS",
      content: specs ? (
        <div
          data-pdp-accordion-item--content
          style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}
        >
          {specs}
        </div>
      ) : null,
      visible: !!specs,
    },
    {
      key: "frete",
      title: "CONSULTA DE FRETE E PRAZO",
      content: shippingNode ?? null,
      visible: !!shippingNode,
    },
  ];

  const initialState = useMemo(() => {
    if (isMobile) {
      return {
        descricao: false,
        especificacoes: false,
        frete: true,
      } as Record<Item["key"], boolean>;
    }
    return {
      descricao: true,
      especificacoes: false,
      frete: false,
    } as Record<Item["key"], boolean>;
  }, [isMobile]);

  const [open, setOpen] = useState<Record<Item["key"], boolean>>(initialState);

  useEffect(() => {
    setOpen(initialState);
  }, [initialState]);

  const isAlwaysOpen = (key: Item["key"]) =>
    (!isMobile && key === "descricao") || (isMobile && key === "frete");

  const showToggle = (key: Item["key"]) => !isAlwaysOpen(key);

  const toggle = (key: Item["key"]) =>
    setOpen((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div data-pdp-accordion>
      {items
        .filter((it) => it.visible)
        .map((it) => {
          const alwaysOpen = isAlwaysOpen(it.key);
          const canToggle = showToggle(it.key);
          const isOpen = alwaysOpen ? true : open[it.key];

          return (
            <div key={it.key} data-pdp-accordion-item>
              <div
                role={canToggle ? "button" : undefined}
                onClick={canToggle ? () => toggle(it.key) : undefined}
                aria-expanded={isOpen}
                style={{
                  cursor: canToggle ? "pointer" : "default",
                }}
                data-pdp-accordion-item-button
              >
                <span data-pdp-accordion-item-button-title>{it.title}</span>
                {canToggle ? (
                  <span
                    aria-hidden
                    style={{
                      display: "inline-block",
                      transition: "transform .2s ease",
                      fontSize: 18,
                      lineHeight: 1,
                      userSelect: "none",
                    }}
                  >
                    {isOpen ? (
                      <Image {...Minus} alt="Minus" width={13} height={13} />
                    ) : (
                      <Image {...Plus} alt="Plus" width={13} height={13} />
                    )}
                  </span>
                ) : null}
              </div>

              {isOpen && it.content ? <div>{it.content}</div> : null}
            </div>
          );
        })}
    </div>
  );
};

export default PdpAccordion;

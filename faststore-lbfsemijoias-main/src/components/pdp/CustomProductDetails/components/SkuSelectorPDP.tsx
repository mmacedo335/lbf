import React, { useEffect, useMemo, useState } from "react";

type VarValue =
  | string
  | { value: string; label?: string; src?: string; alt?: string };

type Variations = Record<string, Array<VarValue>>;
type SlugsMap = Record<string, string>;

type PDPProduct = {
  id: string;
  slug?: string;
  name?: string;
  additionalProperty: { name: string; value: string }[];
  isVariantOf: {
    name?: string;
    productGroupID?: string | null;
    skuVariants?: {
      availableVariations?: Variations;
      activeVariations?: Variations;
      slugsMap?: SlugsMap;
    } | null;
  } | null;
  image?: { url: string; alternateName?: string }[];
  offers?: { offers?: Array<{ availability?: string }> };
};

const SIZE_CANDS = [
  "TAMANHO ANEIS",
  "ARO",
  "TAMANHO",
  "Tamanho",
  "Numeração",
  "Medida",
];
const BATH_CANDS = ["BANHO", "Banho"];

const stripAccents = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const normVal = (prop: string, val?: string) => {
  if (!val) return "";
  let t = String(val).trim();
  const allPrefixes = [prop, ...BATH_CANDS, ...SIZE_CANDS];
  for (const p of allPrefixes) {
    if (!p) continue;
    const re = new RegExp(`^${p}\\s*:\\s*`, "i");
    t = t.replace(re, "");
  }
  return stripAccents(t).toLowerCase().trim();
};

const toNorm = (x: VarValue) =>
  typeof x === "string"
    ? {
        value: x,
        label: x,
        src: undefined as string | undefined,
        alt: undefined as string | undefined,
      }
    : { value: x.value, label: x.label ?? x.value, src: x.src, alt: x.alt };

const parseKeyToMap = (key: string) => {
  const map: Record<string, string> = {};

  if (key.includes("&") && key.includes("=")) {
    key.split("&").forEach((pair) => {
      const [k, v] = pair.split("=");
      if (k && v) map[decodeURIComponent(k)] = decodeURIComponent(v);
    });
  } else if (key.includes(";") && key.includes(":")) {
    key.split(";").forEach((pair) => {
      const [k, v] = pair.split(":");
      if (k && v) map[decodeURIComponent(k)] = decodeURIComponent(v);
    });
  } else if (key.includes("-")) {
    const parts = key.split("-");
    let currentProp: string | null = null;
    let currentValue: string[] = [];

    const knownProps = ["BANHO", "ARO", "TAMANHO", "TAMANHO ANEIS"];

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i].trim();

      if (knownProps.includes(part.toUpperCase())) {
        if (currentProp && currentValue.length > 0) {
          map[currentProp] = currentValue.join("-");
        }
        currentProp = part;
        currentValue = [];
      } else {
        if (currentProp) {
          currentValue.push(part);
        }
      }
    }

    if (currentProp && currentValue.length > 0) {
      map[currentProp] = currentValue.join("-");
    }
  }
  return map;
};

const findSlugFor = (slugsMap: SlugsMap, desired: Record<string, string>) => {
  for (const [k, slug] of Object.entries(slugsMap)) {
    const m = parseKeyToMap(k);
    const ok = Object.entries(desired).every(
      ([prop, val]) => (m[prop] ?? "").toLowerCase() === val.toLowerCase()
    );
    if (ok) {
      return slug;
    }
  }

  const singleKeys = Object.entries(desired).map(
    ([prop, val]) => `${prop}-${val}`
  );

  for (const k of singleKeys) {
    if (slugsMap[k]) {
      return slugsMap[k];
    }
  }

  return undefined;
};

const stripSlug = (s?: string) => s?.replace(/^\//, "").replace(/\/p$/, "");

const formatSizeLabel = (prop: string, text?: string) => {
  if (!text) return "";
  let t = String(text).trim();
  const allPrefixes = [prop, ...SIZE_CANDS];
  for (const p of allPrefixes) {
    const re = new RegExp(`^${p}\\s*:\\s*`, "i");
    t = t.replace(re, "");
  }
  const digits = t.match(/\d+/)?.[0];
  return digits ? digits.padStart(2, "0") : t;
};

type Props = {
  product: PDPProduct;
  onSkuChange?: (slugWithSku: string | null) => void;
  outOfStock?: boolean;
};

export default function SkuSelectorPDP({
  product,
  onSkuChange,
  outOfStock,
}: Props) {
  const skuVars = product.isVariantOf?.skuVariants;
  const available = skuVars?.availableVariations ?? {};
  const active = skuVars?.activeVariations ?? {};
  const slugsMap = skuVars?.slugsMap ?? {};

  if (!slugsMap || Object.keys(slugsMap).length === 0) {
    return null;
  }

  const bathProp =
    Object.keys(available).find((p) =>
      BATH_CANDS.some((c) => c.toLowerCase() === p.toLowerCase())
    ) ?? "BANHO";

  const sizeProp =
    Object.keys(available).find((p) =>
      SIZE_CANDS.some((c) => c.toLowerCase() === p.toLowerCase())
    ) ?? "TAMANHO ANEIS";

  let bathOptions = (available[bathProp] ?? []).map(toNorm);
  let sizeOptions = (available[sizeProp] ?? []).map(toNorm);

  if (slugsMap && Object.keys(slugsMap).length > 0) {
    const bathsFromMap = new Set<string>();
    const sizesFromMap = new Set<string>();

    Object.keys(slugsMap).forEach((key) => {
      const parsed = parseKeyToMap(key);
      if (parsed[bathProp]) bathsFromMap.add(parsed[bathProp]);
      if (parsed[sizeProp]) sizesFromMap.add(parsed[sizeProp]);
    });

    if (bathsFromMap.size > bathOptions.length) {
      bathOptions = Array.from(bathsFromMap).map((value) => ({
        value,
        label: value,
        src: undefined,
        alt: undefined,
      }));
    }

    if (sizesFromMap.size > sizeOptions.length) {
      sizeOptions = Array.from(sizesFromMap).map((value) => ({
        value,
        label: value,
        src: undefined,
        alt: undefined,
      }));
    }
  }

  if (!bathOptions.length && !sizeOptions.length) return null;

  const apBath = product.additionalProperty.find(
    (p) => p.name === bathProp
  )?.value;
  const apSize = product.additionalProperty.find(
    (p) => p.name === sizeProp
  )?.value;
  const activeBath = (active as any)?.[bathProp];
  const activeSize = (active as any)?.[sizeProp];

  const currentBathRaw = apBath ?? activeBath ?? bathOptions[0]?.value;
  const currentSizeRaw = apSize ?? activeSize ?? sizeOptions[0]?.value;

  const [selectedBath, setSelectedBath] = useState<string>(currentBathRaw);
  const [selectedSize, setSelectedSize] = useState<string>(currentSizeRaw);

  useEffect(() => {
    setSelectedBath(apBath ?? activeBath ?? bathOptions[0]?.value);
    setSelectedSize(apSize ?? activeSize ?? sizeOptions[0]?.value);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  const sizeOptionsForSelectedBath = useMemo(() => {
    if (!sizeOptions.length) return [] as typeof sizeOptions;

    const nb = normVal(bathProp, selectedBath);
    const allowed = new Set<string>();

    Object.keys(slugsMap).forEach((key) => {
      const m = parseKeyToMap(key);
      const bathFromKey = normVal(bathProp, m[bathProp]);
      if (bathFromKey === nb && m[sizeProp]) {
        allowed.add(normVal(sizeProp, m[sizeProp]));
      }
    });

    if (allowed.size === 0) {
      return sizeOptions;
    }

    return sizeOptions.filter((opt) => {
      const nv = normVal(sizeProp, opt.value);
      const nl = normVal(sizeProp, opt.label ?? "");
      return allowed.has(nv) || allowed.has(nl);
    });
  }, [selectedBath, sizeOptions, bathProp, sizeProp, slugsMap]);

  const goToVariant = (bathVal: string, sizeVal?: string) => {
    const desired: Record<string, string> = { [bathProp]: bathVal };
    if (sizeOptions.length && sizeVal) desired[sizeProp] = sizeVal;

    const slugFromMap = findSlugFor(slugsMap, desired);

    if (!slugFromMap) {
      onSkuChange?.(null);
      return;
    }

    onSkuChange?.(slugFromMap);
  };

  const stripLeadingProp = (
    prop: string,
    text?: string,
    extras: string[] = []
  ) => {
    if (!text) return "";
    let out = String(text).trim();
    const candidates = [prop, ...extras];
    for (const p of candidates) {
      const re = new RegExp(`^\\s*${p}\\s*:\\s*`, "i");
      out = out.replace(re, "");
    }
    return out.trim();
  };

  useEffect(() => {
    if (!sizeOptions.length) return;
    const opts = sizeOptionsForSelectedBath;
    if (!opts.length) return;

    const stillValid = opts.some(
      (opt) => normVal(sizeProp, opt.value) === normVal(sizeProp, selectedSize)
    );

    if (!stillValid) {
      setSelectedSize(opts[0].value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedBath, sizeOptionsForSelectedBath.length]);

  const rawSelectedBathLabel =
    bathOptions.find(
      (o) =>
        normVal(bathProp, o.value) === normVal(bathProp, selectedBath) ||
        normVal(bathProp, o.label ?? "") === normVal(bathProp, selectedBath)
    )?.label ?? selectedBath;

  const selectedBathLabel =
    stripLeadingProp(bathProp, rawSelectedBathLabel, BATH_CANDS) ||
    selectedBath;

  return (
    <div data-pdp-sku-block data-out-of-stock={outOfStock}>
      <div data-pdp-sku-block-titles>
        {!!bathOptions.length && (
          <strong>
            BANHO: <span>{selectedBathLabel}</span>
          </strong>
        )}
        {!!sizeOptions.length && (
          <strong>
            TAMANHO: <span>{formatSizeLabel(sizeProp, selectedSize)}</span>
          </strong>
        )}
      </div>

      <div data-pdp-sku-block-itens>
        {!!bathOptions.length && (
          <div data-pdp-bath-list>
            {bathOptions.map((bath) => {
              const isActive =
                normVal(bathProp, bath.value) ===
                  normVal(bathProp, selectedBath) ||
                normVal(bathProp, bath.label ?? "") ===
                  normVal(bathProp, selectedBath);

              const thumb = bath.src ?? product.image?.[0]?.url;

              return (
                <button
                  key={`bath-${product.id}-${bath.value}`}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    if (!sizeOptions.length) {
                      setSelectedBath(bath.value);
                      goToVariant(bath.value);
                    } else {
                      const nb = normVal(bathProp, bath.value);
                      const allowedForNewBath = new Set<string>();

                      Object.keys(slugsMap).forEach((key) => {
                        const m = parseKeyToMap(key);
                        const bathFromKey = normVal(bathProp, m[bathProp]);
                        if (bathFromKey === nb && m[sizeProp]) {
                          allowedForNewBath.add(normVal(sizeProp, m[sizeProp]));
                        }
                      });

                      const sizesForNewBath = sizeOptions.filter((opt) => {
                        const nv = normVal(sizeProp, opt.value);
                        const nl = normVal(sizeProp, opt.label ?? "");
                        return (
                          allowedForNewBath.has(nv) || allowedForNewBath.has(nl)
                        );
                      });

                      const currentSizeStillValid = sizesForNewBath.some(
                        (opt) =>
                          normVal(sizeProp, opt.value) ===
                          normVal(sizeProp, selectedSize)
                      );

                      const sizeToUse = currentSizeStillValid
                        ? selectedSize
                        : sizesForNewBath[0]?.value ?? sizeOptions[0]?.value;

                      setSelectedBath(bath.value);
                      setSelectedSize(sizeToUse);
                      goToVariant(bath.value, sizeToUse);
                    }
                  }}
                  aria-pressed={isActive}
                  title={bath.label}
                  data-pdp-bath-list-button
                  style={{
                    border: isActive
                      ? "1px solid #615756"
                      : "1px solid transparent",
                    cursor: "pointer",
                  }}
                >
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={bath.label ?? bath.value}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: 12, color: "#615756" }}>
                      {bath.label ?? bath.value}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {!!sizeOptions.length && (
          <div
            data-pdp-size-list
            style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
          >
            {sizeOptionsForSelectedBath.map((size) => {
              const label = formatSizeLabel(sizeProp, size.label ?? size.value);
              const isActive =
                normVal(sizeProp, size.value) ===
                normVal(sizeProp, selectedSize);

              return (
                <button
                  key={`size-${product.id}-${size.value}`}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setSelectedSize(size.value);
                    goToVariant(selectedBath, size.value);
                  }}
                  aria-pressed={isActive}
                  style={{
                    minWidth: 40,
                    height: 40,
                    borderRadius: 8,
                    border: "1px solid #615756",
                    background: isActive ? "#615756" : "#fff",
                    color: isActive ? "#FFFFFF" : "#615756",
                    fontSize: 14,
                    lineHeight: "38px",
                    textAlign: "center",
                    padding: "0 10px",
                    cursor: "pointer",
                  }}
                  title={String(label)}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

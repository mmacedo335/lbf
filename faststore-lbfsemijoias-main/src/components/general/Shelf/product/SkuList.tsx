import React, { useEffect, useMemo, useState } from "react";
import { useProductsQuery } from "@faststore/core";
import { useRouter } from "next/router";

type VarValue =
  | string
  | { value: string; label?: string; src?: string; alt?: string };
type Variations = Record<string, Array<VarValue>>;
type SlugsMap = Record<string, string>;

type SkuProductMinimal = {
  id: string;
  slug?: string;
  productLink?: string | null;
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

const getActiveSingle = (active: Variations | undefined, prop: string) => {
  const arr = active?.[prop];
  if (!arr?.length) return undefined;
  const f = arr[0] as any;
  return typeof f === "string" ? f : f?.value;
};

const toNorm = (x: VarValue) =>
  typeof x === "string"
    ? { value: x, label: x, src: undefined, alt: undefined }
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
    const ok = Object.entries(desired).every(([prop, val]) => m[prop] === val);
    if (ok) return slug;
  }
  return undefined;
};

const stripSlug = (s?: string) => s?.replace(/^\//, "").replace(/\/p$/, "");

const toComparable = (
  prop: string,
  raw?: string,
  bathOptions?: Array<{ value: string; label?: string }>,
  sizeOptions?: Array<{ value: string; label?: string }>
) => {
  if (!raw) return "";
  const isBath = BATH_CANDS.some((c) => prop.toLowerCase() === c.toLowerCase());
  const opts = isBath ? bathOptions ?? [] : sizeOptions ?? [];
  const match =
    opts.find((o) => normVal(prop, o.value) === normVal(prop, raw)) ||
    opts.find((o) => normVal(prop, o.label ?? "") === normVal(prop, raw));
  return (match?.label ?? match?.value ?? raw) as string;
};

const stripPrefixesRaw = (prop: string, text?: string) => {
  if (!text) return "";
  let t = String(text).trim();
  const allPrefixes = [prop, ...BATH_CANDS, ...SIZE_CANDS];
  for (const p of allPrefixes) {
    const re = new RegExp(`^${p}\\s*:\\s*`, "i");
    t = t.replace(re, "");
  }
  return t.trim();
};

const formatSizeLabel = (prop: string, text?: string) => {
  const raw = stripPrefixesRaw(prop, text);
  const digits = raw.match(/\d+/)?.[0];
  return digits ? digits.padStart(2, "0") : raw;
};

type Props = {
  product: SkuProductMinimal;
  onPreviewChange?: (p: {
    image?: string;
    hoverImage?: string;
    title?: string;
    slug?: string;
    sku?: string;
  }) => void;
  previewOnly?: boolean;
};

export default function SkuList({
  product,
  onPreviewChange,
  previewOnly,
}: Props) {
  const router = useRouter();

  const groupId = product.isVariantOf?.productGroupID ?? "";
  const siblingsData = groupId
    ? useProductsQuery({
        selectedFacets: [{ key: "similars", value: groupId }],
        first: 50,
        after: "0",
      })
    : undefined;
  const siblings = siblingsData?.search.products.edges;

  const stockMap = useMemo(() => {
    const map: Record<string, string> = {};

    if (!siblings) {
      return map;
    }

    siblings.forEach((edge: any) => {
      const node = edge.node;
      const sku = node?.sku;
      const availability = node?.offers?.offers?.[0]?.availability;

      if (sku && availability) {
        map[sku] = availability;
      }
    });

    return map;
  }, [siblings]);

  const skuVars = product.isVariantOf?.skuVariants;
  const available = skuVars?.availableVariations ?? {};
  const active = skuVars?.activeVariations ?? {};
  const slugsMap = skuVars?.slugsMap ?? {};

  const bathProp =
    Object.keys(available).find((p) =>
      BATH_CANDS.some((c) => c.toLowerCase() === p.toLowerCase())
    ) ?? "BANHO";
  const sizeProp =
    Object.keys(available).find((p) =>
      SIZE_CANDS.some((c) => c.toLowerCase() === p.toLowerCase())
    ) ?? "TAMANHO ANEIS";

  const bathsFromMap = new Set<string>();
  const sizesFromMap = new Set<string>();

  Object.keys(slugsMap).forEach((key) => {
    const parsed = parseKeyToMap(key);
    if (parsed[bathProp]) bathsFromMap.add(parsed[bathProp]);
    if (parsed[sizeProp]) sizesFromMap.add(parsed[sizeProp]);
  });

  product.additionalProperty?.forEach((prop: any) => {
    if (BATH_CANDS.some((c) => c.toLowerCase() === prop.name.toLowerCase())) {
      bathsFromMap.add(prop.value);
    }
    if (SIZE_CANDS.some((c) => c.toLowerCase() === prop.name.toLowerCase())) {
      sizesFromMap.add(prop.value);
    }
  });

  let bathOptions = (available[bathProp] ?? []).map(toNorm);
  let sizeOptions = (available[sizeProp] ?? []).map(toNorm);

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

  if (!bathOptions.length && !sizeOptions.length) return null;

  const apBath = product.additionalProperty.find(
    (p) => p.name === bathProp
  )?.value;
  const activeBath = getActiveSingle(active, bathProp);
  const currentBathRaw = apBath ?? activeBath;

  const apSize = product.additionalProperty.find(
    (p) => p.name === sizeProp
  )?.value;
  const activeSize = getActiveSingle(active, sizeProp);
  const currentSizeRaw = apSize ?? activeSize;

  const currentBathOpt =
    bathOptions.find(
      (o) => normVal(bathProp, o.value) === normVal(bathProp, currentBathRaw)
    ) ??
    bathOptions.find(
      (o) =>
        normVal(bathProp, o.label ?? "") === normVal(bathProp, currentBathRaw)
    );
  const currentSizeOpt =
    sizeOptions.find(
      (o) => normVal(sizeProp, o.value) === normVal(sizeProp, currentSizeRaw)
    ) ??
    sizeOptions.find(
      (o) =>
        normVal(sizeProp, o.label ?? "") === normVal(sizeProp, currentSizeRaw)
    );

  const [selectedBath, setSelectedBath] = useState<string>(
    currentBathOpt?.value ?? currentBathRaw ?? bathOptions[0]?.value
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    currentSizeOpt?.value ?? currentSizeRaw ?? sizeOptions[0]?.value
  );

  useEffect(() => {
    setSelectedBath(
      currentBathOpt?.value ?? currentBathRaw ?? bathOptions[0]?.value
    );
    setSelectedSize(
      currentSizeOpt?.value ?? currentSizeRaw ?? sizeOptions[0]?.value
    );
  }, [product.id]);

  const findPropName = (
    names: string[],
    pool: Record<string, string | undefined>
  ) =>
    Object.keys(pool).find((n) =>
      names.some((c) => c.toLowerCase() === n.toLowerCase())
    );

  const indexByBathSize = useMemo(() => {
    const idx = new Map<
      string,
      {
        slug?: string;
        image?: string;
        hover?: string;
        available: boolean;
        title?: string;
      }
    >();

    Object.entries(slugsMap).forEach(([key, slug]) => {
      const parsed = parseKeyToMap(key);
      const bath = parsed[bathProp];
      const size = parsed[sizeProp];

      if (bath && size) {
        const indexKey = `${normVal(bathProp, bath)}||${normVal(
          sizeProp,
          size
        )}`;
        idx.set(indexKey, {
          slug: `/${slug}/p`,
          image: undefined,
          hover: undefined,
          available: true,
          title: product.isVariantOf?.name,
        });
      }
    });

    siblings?.forEach(({ node }) => {
      const byName: Record<string, string | undefined> = {};
      node.additionalProperty?.forEach((p: any) => (byName[p.name] = p.value));

      const bathName = findPropName(BATH_CANDS, byName) ?? bathProp;
      const sizeName = findPropName(SIZE_CANDS, byName) ?? sizeProp;

      const bath = byName[bathName];
      const size = byName[sizeName];

      if (bath && size) {
        const key = `${normVal(bathProp, bath)}||${normVal(sizeProp, size)}`;
        const nodeSku = node.sku ?? node.id;
        idx.set(key, {
          slug: node.slug ? `/${node.slug}/p` : undefined,
          image: node.image?.[0]?.url,
          hover: node.image?.[1]?.url ?? node.image?.[0]?.url,
          available: stockMap[nodeSku] !== "https://schema.org/OutOfStock",
          title: node.name ?? node.isVariantOf?.name,
        });
      }
    });

    return idx;
  }, [
    siblings,
    slugsMap,
    product.id,
    bathProp,
    sizeProp,
    product.name,
    product.image,
    stockMap,
  ]);

  const currentHref =
    product.productLink ?? (product.slug ? `/${product.slug}/p` : "#");

  const goOrPreview = (info: {
    slug?: string;
    image?: string;
    hoverImage?: string;
    title?: string;
  }) => {
    if (previewOnly && onPreviewChange) return onPreviewChange(info);
    if (info.slug) router.push(info.slug);
  };

  const resolveCombo = (bathVal: string, sizeVal: string) => {
    const desired = { [bathProp]: bathVal, [sizeProp]: sizeVal };
    const slugFromMap = findSlugFor(slugsMap, desired);

    const bathFull = toComparable(bathProp, bathVal, bathOptions, sizeOptions);
    const sizeFull = toComparable(sizeProp, sizeVal, bathOptions, sizeOptions);
    const key = `${normVal(bathProp, bathFull)}||${normVal(
      sizeProp,
      sizeFull
    )}`;

    let fromIdx = indexByBathSize.get(key);
    let selectedSku = product.id;

    if (slugFromMap) {
      const slugParts = slugFromMap.split("-");
      const extractedSku = slugParts[slugParts.length - 1];
      if (extractedSku && !isNaN(Number(extractedSku))) {
        selectedSku = extractedSku;
      }
    }

    const availability = selectedSku ? stockMap[selectedSku] : undefined;
    const isInStock = availability !== "https://schema.org/OutOfStock";

    if (!fromIdx && slugFromMap) {
      const slugKey = stripSlug(slugFromMap);
      const node = siblings?.find((e) => e.node.slug === slugKey)?.node;
      if (node) {
        selectedSku = node.id;
        fromIdx = {
          slug: `/${node.slug}/p`,
          image: node.image?.[0]?.url,
          hover: node.image?.[1]?.url ?? node.image?.[0]?.url,
          available:
            stockMap[node.sku ?? node.id] !== "https://schema.org/OutOfStock",
          title: node.name ?? node.isVariantOf?.name,
        };
      }
    } else if (fromIdx) {
      const slugKey = stripSlug(fromIdx.slug);
      const node = siblings?.find((e) => e.node.slug === slugKey)?.node;
      if (node) {
        selectedSku = node.id;
        fromIdx.title = node.name ?? node.isVariantOf?.name;
        fromIdx.available =
          stockMap[node.sku ?? node.id] !== "https://schema.org/OutOfStock";
      }
    }

    const bathOpt =
      bathOptions.find(
        (o) =>
          normVal(bathProp, o.value) === normVal(bathProp, bathVal) ||
          normVal(bathProp, o.label ?? "") === normVal(bathProp, bathVal)
      ) ?? undefined;

    const formattedSlug = slugFromMap
      ? `/${slugFromMap}/p`
      : fromIdx?.slug ?? currentHref;

    const finalAvailability = fromIdx
      ? fromIdx.available
      : stockMap[selectedSku] !== "https://schema.org/OutOfStock";

    return {
      slug: formattedSlug,
      image: fromIdx?.image ?? bathOpt?.src ?? product.image?.[0]?.url,
      hoverImage:
        fromIdx?.hover ??
        fromIdx?.image ??
        bathOpt?.src ??
        product.image?.[1]?.url ??
        product.image?.[0]?.url,
      title: fromIdx?.title ?? product.name ?? product.isVariantOf?.name,
      available: finalAvailability,
      sku: selectedSku,
    };
  };

  const sizeOptionsForSelectedBath = useMemo(() => {
    const bathFull = toComparable(
      bathProp,
      selectedBath,
      bathOptions,
      sizeOptions
    );
    const nb = normVal(bathProp, bathFull);

    const allowed = new Set<string>();
    indexByBathSize.forEach((_, key) => {
      const [b, s] = key.split("||");
      if (b === nb) {
        allowed.add(s);
      }
    });

    if (allowed.size === 0) {
      return sizeOptions;
    }

    const filtered = sizeOptions.filter((opt) => {
      const nv = normVal(sizeProp, opt.value);
      const nl = normVal(sizeProp, opt.label ?? "");
      return allowed.has(nv) || allowed.has(nl);
    });
    return filtered;
  }, [selectedBath, indexByBathSize, bathOptions, sizeOptions]);

  const totalVariantButtons =
    (bathOptions?.length ?? 0) + (sizeOptionsForSelectedBath?.length ?? 0);
  const containerClass = totalVariantButtons > 6 ? "has-many" : "";

  useEffect(() => {
    const existsInBath = sizeOptionsForSelectedBath.some(
      (opt) => normVal(sizeProp, opt.value) === normVal(sizeProp, selectedSize)
    );
    if (!existsInBath) {
      const firstAvailable =
        sizeOptionsForSelectedBath.find(
          (opt) => resolveCombo(selectedBath, opt.value).available
        ) ?? sizeOptionsForSelectedBath[0];
      if (firstAvailable) setSelectedSize(firstAvailable.value);
    }
  }, [selectedBath, indexByBathSize]);

  useEffect(() => {
    const combo = resolveCombo(selectedBath, selectedSize);
    onPreviewChange?.(combo);
  }, [selectedBath, selectedSize, indexByBathSize]);

  const handleSelectBath = (bathVal: string, thumb?: string) => {
    const tempBathFull = toComparable(
      bathProp,
      bathVal,
      bathOptions,
      sizeOptions
    );
    const nb = normVal(bathProp, tempBathFull);
    const allowed = new Set<string>();
    indexByBathSize.forEach((_, key) => {
      const [b, s] = key.split("||");
      if (b === nb) allowed.add(s);
    });
    const sizesForBath =
      allowed.size === 0
        ? sizeOptions
        : sizeOptions.filter((opt) => {
            const nv = normVal(sizeProp, opt.value);
            const nl = normVal(sizeProp, opt.label ?? "");
            return allowed.has(nv) || allowed.has(nl);
          });

    let nextSize = selectedSize;
    const stillValid = sizesForBath.some(
      (opt) => normVal(sizeProp, opt.value) === normVal(sizeProp, nextSize)
    );
    if (!stillValid) {
      const avail =
        sizesForBath.find((s) => resolveCombo(bathVal, s.value).available) ??
        sizesForBath[0];
      if (avail) nextSize = avail.value;
    } else if (!resolveCombo(bathVal, nextSize).available) {
      const avail = sizesForBath.find(
        (s) => resolveCombo(bathVal, s.value).available
      );
      if (avail) nextSize = avail.value;
    }

    setSelectedBath(bathVal);
    setSelectedSize(nextSize);

    const combo = resolveCombo(bathVal, nextSize);
    goOrPreview({ ...combo, image: thumb ?? combo.image });
  };

  const handleSelectSize = (sizeVal: string) => {
    const combo = resolveCombo(selectedBath, sizeVal);
    if (!combo.available) return;
    setSelectedSize(sizeVal);
    goOrPreview(combo);
  };

  return (
    <div data-shelf-bath--container className={containerClass}>
      {!!bathOptions.length && (
        <div data-shelf-bath-list>
          {bathOptions.map((bath) => {
            const isActive =
              normVal(bathProp, bath.value) ===
                normVal(bathProp, selectedBath) ||
              normVal(bathProp, bath.label ?? "") ===
                normVal(bathProp, selectedBath);

            const hasAvailableSize = sizeOptions.some((size) => {
              const combo = resolveCombo(bath.value, size.value);
              return combo.available;
            });

            const combo = resolveCombo(bath.value, selectedSize);
            return (
              <button
                key={`bath-${product.id}-${bath.value}-${bath.label}`}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectBath(bath.value, bath.src);
                }}
                aria-pressed={isActive}
                aria-disabled={!hasAvailableSize}
                className={`sku-bath ${isActive ? "is-active" : ""}`}
                title={bath.label}
                data-shelf-bath-list-buttons
                style={{
                  border: isActive
                    ? "1px solid #615756"
                    : "1px solid transparent",
                  cursor: hasAvailableSize ? "pointer" : "not-allowed",
                  opacity: hasAvailableSize ? 1 : 0.5,
                }}
              >
                <img
                  src={bath.src ?? combo.image}
                  alt={bath.label}
                  data-shelf-bath-list-buttons-img
                />
              </button>
            );
          })}
        </div>
      )}

      {!!sizeOptions.length && (
        <div data-shelf-size-list>
          {sizeOptionsForSelectedBath.map((size) => {
            const combo = resolveCombo(selectedBath, size.value);
            const isActive =
              normVal(sizeProp, size.value) === normVal(sizeProp, selectedSize);
            const isOOS = !combo.available;
            return (
              <button
                key={`size-${product.id}-${size.value}-${size.label}`}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectSize(size.value);
                }}
                aria-pressed={isActive}
                aria-disabled={isOOS}
                className={`sku-size ${isActive ? "is-active" : ""}`}
                data-shelf-bath-list-size
                style={{
                  border: isActive ? "1px solid #615756" : "1px solid #615756",
                  background: isActive ? "#615756" : "#fff",
                  color: isActive ? "#FFFFFF" : "#615756",
                  cursor: isOOS ? "not-allowed" : "pointer",
                  opacity: isOOS ? 0.5 : 1,
                }}
              >
                {formatSizeLabel(sizeProp, size.label ?? size.value)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import styles from "./PopupModal.module.scss";

export type PopupModalProps = {
  open?: boolean;
  closeOnOverlayClick?: boolean;
  ariaLabel?: string;

  overlayColor?: string;

  width?: number;
  height?: number;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  backgroundColor?: string;

  imageSrc?: string;
  imageAlt?: string;
  imageHref?: string;
  imageTargetBlank?: boolean;

  closeSize?: number;
  closeGap?: number;
  closeLabel?: string;

  storageKey?: string;
  daysToHide?: number;
};

const PopupModal = ({
  open = false,
  closeOnOverlayClick = true,
  ariaLabel = "Popup",

  overlayColor = "rgba(42, 37, 37, 0.6)",

  width = 509,
  height = 637,
  borderColor = "#FFFFFF",
  borderWidth = 1,
  borderRadius = 16,
  backgroundColor = "#FFFFFF",

  imageSrc = "https://lbfsemijoias.vtexassets.com/arquivos/lbf-popup-modal-mock.png",
  imageAlt = "Popup",
  imageHref = "/",
  imageTargetBlank = true,

  closeSize = 28,
  closeGap = 10,
  closeLabel = "Fechar popup",

  storageKey = "lbf-popup-dismissed",
  daysToHide = 15,
}: PopupModalProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!open) {
      setIsOpen(false);
      return;
    }

    if (typeof window !== "undefined" && storageKey) {
      try {
        const dismissedData = localStorage.getItem(storageKey);

        if (dismissedData) {
          const { timestamp } = JSON.parse(dismissedData);
          const now = Date.now();
          const daysInMs = daysToHide * 24 * 60 * 60 * 1000;

          if (now - timestamp < daysInMs) {
            setIsOpen(false);
            return;
          }
        }
      } catch (error) {
        console.warn("Erro ao verificar localStorage do popup:", error);
      }
    }

    setIsOpen(true);
  }, [open, storageKey, daysToHide]);

  const close = useCallback(() => {
    setIsOpen(false);

    if (storageKey && typeof window !== "undefined") {
      try {
        const dismissedData = {
          timestamp: Date.now(),
          dismissed: true,
        };
        localStorage.setItem(storageKey, JSON.stringify(dismissedData));
      } catch (error) {
        console.warn("Erro ao salvar no localStorage do popup:", error);
      }
    }
  }, [storageKey]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <section
      aria-label={ariaLabel}
      data-fs-section="PopupModal"
      className={styles.wrapper}
    >
      <div
        className={styles.overlay}
        style={{ backgroundColor: overlayColor }}
        onClick={closeOnOverlayClick ? close : undefined}
        role={closeOnOverlayClick ? "button" : undefined}
        aria-label={closeOnOverlayClick ? "Fechar" : undefined}
      />

      <div className={styles.center} aria-modal="true" role="dialog">
        <div
          className={styles.card}
          style={
            {
              "--popup-width": `${width}px`,
              "--popup-height": `${height}px`,
              "--popup-radius": `${borderRadius}px`,
              "--popup-border": `${borderWidth}px solid ${borderColor}`,
              "--popup-bg": backgroundColor,
              "--close-size": `${closeSize}px`,
              "--close-gap": `${closeGap}px`,
              aspectRatio: `${Math.max(1, width)} / ${Math.max(1, height)}`,
            } as React.CSSProperties
          }
        >
          {imageSrc ? (
            imageHref ? (
              <Link
                href={imageHref}
                className={styles.imageLink}
                target={imageTargetBlank ? "_blank" : undefined}
                rel={imageTargetBlank ? "noopener noreferrer" : undefined}
              >
                <img src={imageSrc} alt={imageAlt} className={styles.image} />
              </Link>
            ) : (
              <img src={imageSrc} alt={imageAlt} className={styles.image} />
            )
          ) : null}

          <button
            type="button"
            aria-label={closeLabel}
            className={styles.close}
            onClick={close}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
            >
              <circle cx="14" cy="14" r="14" fill="white" />
              <g clip-path="url(#clip0_2050_11333)">
                <path
                  d="M19.0625 8.9375L8.9375 19.0625"
                  stroke="#615756"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M19.0625 19.0625L8.9375 8.9375"
                  stroke="#615756"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_2050_11333">
                  <rect
                    width="18"
                    height="18"
                    fill="white"
                    transform="translate(5 5)"
                  />
                </clipPath>
              </defs>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

PopupModal.displayName = "PopupModal";
export default PopupModal;
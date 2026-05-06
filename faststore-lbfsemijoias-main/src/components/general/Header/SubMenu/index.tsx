import React, { useId } from "react";
import Link from "next/link";
import { SubMenuItem } from "../types";
import styles from "./SubMenu.module.scss";
import { Label } from "@mui/icons-material";

interface SubmenuProps {
  items: SubMenuItem[];
  isVisible: boolean;
  position: { top: number; left: number };
  isRightAligned?: boolean;
}

export default function Submenu({
  items,
  isVisible,
  position,
  isRightAligned = false,
}: SubmenuProps) {
  return (
    <nav
      className={styles.submenuOverlay}
      aria-label="Navegação do submenu"
      style={{
        display: isVisible ? "" : "none",
      }}
    >
      <ul
        className={`${styles.submenu} ${
          isRightAligned ? styles.submenuRight : ""
        }`}
        style={{
          top: position.top,
          left: !isRightAligned ? position.left : position.left - 140,
        }}
      >
        {items.map((item, index) => {
          const itemId = useId();
          return (
            <li
              key={`${itemId}-${index}`}
              style={{ listStyle: "none" }}
              aria-label="Link de navegação"
            >
              <Link
                href={item.href}
                title={`${item.label} - LBF Semijoias`}
                className={styles.submenuItem}
                {...(item.label === "Fale com uma Consultora"
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                style={{
                  color: item.color || "#615756",
                  fontWeight: item.weight || 400,
                  fontStyle: item.style === "italic" ? "italic" : "normal",
                  textDecoration:
                    item.style === "underline" ? "underline" : "none",
                }}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

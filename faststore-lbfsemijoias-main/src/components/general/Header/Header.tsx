import { useUI } from "@faststore/ui";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { useCart } from "src/sdk/cart";
import { useSession } from "src/sdk/session";
import usePageTracking from "../../hooks/usePageTracking";

import { headerNavItems } from "./headerMock";
import SearchInput from "./search/SearchInput/index";
import Submenu from "./SubMenu/index";

import Logo from "./assets/Logo.svg";
import Menu from "./assets/Menu.svg";
import Minicart from "./assets/Minicart.svg";
import User from "./assets/User.svg";

import IsMobile from "../../hooks/IsMobile";
import styles from "./Header.module.scss";

import type { HeaderSectionProps } from "./types";

import {
  closeLoginModal,
  getModalState,
  useHeaderLoginHandler,
} from "../../../hooks/useGlobalLoginHandler";
import DynamicCanonical from "../../SEO/DynamicCanonical";
import MetaTagCleanup from "../../SEO/PageNoindexNofollow";
import LoginModal from "../../ui/LoginModal";
import ScrollToTop from "../../ui/ScrollToTop";
import WhatsappButton from "../../ui/WhatsappButton";
import CartSidebar from "../CartSidebar";
import Benefits from "./Benefits";
import { headerNavItems as fallbackNav } from "./headerMock";
import MobileMenuModal from "./MobileMenuModal/MobileMenuModal";

export interface LinkHeader {
  text: string;
  href: string;
  image: string;
}

export default function Header({ nav = fallbackNav }: HeaderSectionProps) {
  const cartData = useCart();
  const { person } = useSession();
  const { openCart } = useUI();
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  console.log(nav, "nav");
  usePageTracking();
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0, left: 0 });
  const { handleLoginClick } = useHeaderLoginHandler();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const isMobile = IsMobile();
  const navRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const setNavRef = (label: string) => (el: HTMLDivElement | null) => {
    navRefs.current[label] = el;
  };
  const cartItemsCount = cartData?.items?.length || 0;

  // Normalize and sanitize incoming `nav` data to remove bad whitespace/entries
  const normalizedNav = (nav || []).map((n) => ({
    ...n,
    label: (n.label || "").trim(),
    link: (n.link || (n as any).href || "").trim(),
    submenu: n.submenu?.map((s) => ({
      ...s,
      label: (s.label || "").trim(),
      href: (s.href || "").trim(),
    })),
  }));

  // Remove any accidentally injected 'STEELSHIP' entries (case-insensitive)
  const sanitizedNav = normalizedNav.filter((n) => {
    const label = (n.label || "").trim().toLowerCase();
    const link = (n.link || "").trim().toLowerCase();
    if (
      label === "steelship" ||
      link === "/steelship" ||
      link === "/steelship "
    ) {
      console.warn("Removed suspicious nav item:", n);
      return false;
    }
    return true;
  });

  // Debug: detect STEELSHIP in incoming nav and print stack to help trace origin
  useEffect(() => {
    const found = (nav || []).find(
      (n) =>
        (n.label || "").trim().toLowerCase() === "steelship" ||
        (n.link || (n as any).href || "")
          .trim()
          .toLowerCase()
          .startsWith("/steelship"),
    );
    if (found) {
      console.log("Found STEELSHIP in nav (original):", found);
      // Print a stack trace to help identify origin (where effect ran)
      console.log(new Error("STEELSHIP origin trace").stack);
    }
  }, [nav]);

  // Log initial values
  useEffect(() => {
    console.log(
      "Header mounted. isMobile=",
      isMobile,
      "cartItemsCount=",
      cartItemsCount,
    );
  }, []);

  const [isSearchActive, setIsSearchActive] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMouseEnter = (label: string, element: HTMLDivElement) => {
    console.log("mouse enter on nav item", label);
    if (headerNavItems.find((item) => item.label === label)?.submenu) {
      const rect = element.getBoundingClientRect();
      console.log("submenu rect for", label, rect);
      setSubmenuPosition({ top: rect.bottom, left: rect.left });
      setActiveSubmenu(label);
    }
  };
  const handleMouseLeave = () => setActiveSubmenu(null);

  const handleMouseLeaveWithLog = () => {
    console.log("mouse leave nav");
    handleMouseLeave();
  };

  const handleOpenMobileMenu = () => {
    console.log("open mobile menu");
    setIsMobileMenuOpen(true);
  };

  const handleLogoClick = () => {
    console.log("logo clicked");
  };

  const handleSearchFocusChange = (value: boolean) => {
    console.log("search focus changed:", value);
    setIsSearchActive(value);
  };

  const handleLoginClickWithLog = () => {
    console.log("login clicked");
    handleLoginClick && handleLoginClick();
  };

  const handleOpenCart = () => {
    console.log("open cart clicked");
    openCart && openCart();
  };

  const handleNavItemClick =
    (label: string, link?: string) => (e: React.MouseEvent) => {
      console.log("nav item clicked", label, link);
      // allow default navigation; if needed, preventDefault here
    };

  const closeSearch = () => setIsSearchActive(false);

  const closeSearchWithLog = () => {
    console.log("search closed");
    closeSearch();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isUserDropdownOpen) {
        setIsUserDropdownOpen(false);
      }
    };

    if (isUserDropdownOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isUserDropdownOpen]);

  useEffect(() => {
    console.log("isUserDropdownOpen changed:", isUserDropdownOpen);
  }, [isUserDropdownOpen]);

  useEffect(() => {
    const handleModalStateChange = () => {
      const state = getModalState();
      console.log("modalStateChanged event:", state);
      setIsLoginModalOpen(state.isLoginModalOpen);
    };

    window.addEventListener("modalStateChanged", handleModalStateChange);
    return () => {
      window.removeEventListener("modalStateChanged", handleModalStateChange);
    };
  }, []);

  useEffect(() => {
    const links = document.querySelectorAll(".Header_navItem__n3C33 > a");

    links.forEach((link) => {
      if (link.textContent?.trim() === "SUPER SALE") {
        (link as HTMLElement).style.color = "#ff4343";
        console.log("SUPER SALE link styled");
      }
    });
  }, []);

  useEffect(() => {
    console.log("nav prop changed", nav);
  }, [nav]);

  useEffect(() => {
    console.log("cart items count:", cartItemsCount);
  }, [cartItemsCount]);

  return (
    <>
      <MetaTagCleanup />
      <DynamicCanonical />
      <Benefits />
      <ScrollToTop />
      <WhatsappButton />

      <header
        className={`${styles.header} ${
          isSearchActive ? styles.searchActive : ""
        }`}
      >
        <div className={styles.row}>
          {isMobile && (
            <button
              className={styles.menuMobile}
              onClick={handleOpenMobileMenu}
              aria-label="Toggle Menu"
              aria-haspopup="dialog"
            >
              <Image {...Menu} alt="LBF Menu" />
            </button>
          )}
          <Link href="/" className={styles.logoLink} onClick={handleLogoClick}>
            <Image {...Logo} alt="LBF Logo" />
          </Link>

          <div className={styles.actions}>
            <div className={styles.actionsGroup}>
              <div className={styles.search}>
                <SearchInput
                  placeholder="O que você procura?"
                  isOpen={isSearchActive}
                  onFocusChange={handleSearchFocusChange}
                  onRequestClose={closeSearchWithLog}
                />
              </div>

              {person ? (
                <div className={styles.userDropdown}>
                  <button
                    onClick={() => {
                      console.log("user menu button clicked (logged)");
                      window.location.href = "/api/io/account";
                    }}
                    className={styles.userBtn}
                    aria-label="Menu do usuário"
                  >
                    <Image {...User} alt="Icon User" />
                  </button>
                  {isUserDropdownOpen && (
                    <div className={styles.userDropdownMenu}>
                      <div className={styles.userInfo}>
                        <span className={styles.userName}>
                          Olá, {(person as any)?.firstName || "Usuário"}
                        </span>
                        <span className={styles.userEmail}>
                          {(person as any)?.email || ""}
                        </span>
                      </div>
                      <div className={styles.userMenuItems}>
                        <Link
                          href="/api/io/account"
                          className={styles.userMenuItem}
                        >
                          Meus Pedidos
                        </Link>
                        <Link
                          href="/api/io/account"
                          className={styles.userMenuItem}
                        >
                          Meus Dados
                        </Link>
                        <Link
                          href="/api/io/account"
                          className={styles.userMenuItem}
                        >
                          Endereços
                        </Link>
                        <button
                          onClick={() => {
                            document.cookie =
                              "VtexIdclientAutCookie_lbfsemijoias=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                            document.cookie =
                              "VtexSession=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                            setTimeout(() => window.location.reload(), 100);
                          }}
                          className={styles.userMenuItem}
                        >
                          Sair
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleLoginClickWithLog}
                  className={styles.iconBtn}
                  aria-label="Fazer login"
                >
                  <Image {...User} alt="Icon User" />
                </button>
              )}

              <button
                type="button"
                className={styles.minicartBtn}
                aria-label="Carrinho"
                onClick={handleOpenCart}
              >
                <Image {...Minicart} alt="Icon Minicart" />
                <div className={styles.cartBadge}>{cartItemsCount}</div>
              </button>
            </div>
          </div>
        </div>

        {isMobile && (
          <div className={styles.search}>
            <SearchInput
              placeholder="O que você procura?"
              isOpen={isSearchActive}
              onFocusChange={setIsSearchActive}
              onRequestClose={closeSearch}
            />
          </div>
        )}

        <nav className={styles.nav}>
          <div className={styles.navInner}>
            {nav?.map(({ label, bold, submenu, link }) => {
              console.log(
                "Rendering nav item",
                label,
                link,
                "hasSubmenu=",
                !!submenu,
              );
              return (
                <div
                  key={label}
                  ref={setNavRef(label)}
                  className={`${styles.navItem} ${
                    bold ? styles.navItemBold : ""
                  } ${activeSubmenu === label ? styles.navItemActive : ""}`}
                  onMouseEnter={(e) => handleMouseEnter(label, e.currentTarget)}
                  onMouseLeave={handleMouseLeaveWithLog}
                >
                  <a href={link} onClick={handleNavItemClick(label, link)}>
                    {label}
                  </a>
                  {submenu && (
                    <Submenu
                      items={submenu}
                      isVisible={activeSubmenu === label}
                      position={submenuPosition}
                      isRightAligned={
                        headerNavItems.findIndex(
                          (item) => item.label === label,
                        ) >= 8
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {isSearchActive && (
          <div
            className={styles.searchOverlay}
            onClick={closeSearch}
            aria-hidden="true"
          />
        )}
      </header>

      <MobileMenuModal
        open={!!isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        nav={nav}
      />

      <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />

      <CartSidebar />
    </>
  );
}

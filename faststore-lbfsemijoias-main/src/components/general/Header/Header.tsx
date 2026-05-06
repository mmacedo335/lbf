import React, { useState, useRef, useEffect } from "react";
import { useSession } from "src/sdk/session";
import { useCart } from "src/sdk/cart";
import { useUI } from "@faststore/ui";
import Image from "next/image";
import Link from "next/link";
import usePageTracking from "../../hooks/usePageTracking";

import SearchInput from "./search/SearchInput/index";
import Submenu from "./SubMenu/index";
import { headerNavItems } from "./headerMock";

import Logo from "./assets/Logo.svg";
import User from "./assets/User.svg";
import Minicart from "./assets/Minicart.svg";
import Menu from "./assets/Menu.svg";

import styles from "./Header.module.scss";
import IsMobile from "../../hooks/IsMobile";

import type { HeaderSectionProps } from "./types";

import { headerNavItems as fallbackNav } from "./headerMock";
import Benefits from "./Benefits";
import WhatsappButton from "../../ui/WhatsappButton";
import ScrollToTop from "../../ui/ScrollToTop";
import MobileMenuModal from "./MobileMenuModal/MobileMenuModal";
import LoginModal from "../../ui/LoginModal";
import CartSidebar from "../CartSidebar";
import {
  useHeaderLoginHandler,
  closeLoginModal,
  getModalState,
} from "../../../hooks/useGlobalLoginHandler";
import MetaTagCleanup from "../../SEO/PageNoindexNofollow";
import DynamicCanonical from "../../SEO/DynamicCanonical";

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
  console.log(nav,'nav')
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

  const [isSearchActive, setIsSearchActive] = useState(false);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMouseEnter = (label: string, element: HTMLDivElement) => {
    if (headerNavItems.find((item) => item.label === label)?.submenu) {
      const rect = element.getBoundingClientRect();
      setSubmenuPosition({ top: rect.bottom, left: rect.left });
      setActiveSubmenu(label);
    }
  };
  const handleMouseLeave = () => setActiveSubmenu(null);

  const closeSearch = () => setIsSearchActive(false);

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
    const handleModalStateChange = () => {
      const state = getModalState();
      setIsLoginModalOpen(state.isLoginModalOpen);
    };

    window.addEventListener("modalStateChanged", handleModalStateChange);
    return () => {
      window.removeEventListener("modalStateChanged", handleModalStateChange);
    };
  }, []);

  useEffect(() => {
    const links = document.querySelectorAll('.Header_navItem__n3C33 > a');

    links.forEach((link) => {
      if (link.textContent?.trim() === 'SUPER SALE') {
        (link as HTMLElement).style.color = '#ff4343'
      }
    })

  }, []);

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
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Toggle Menu"
              aria-haspopup="dialog"
            >
              <Image {...Menu} alt="LBF Menu" />
            </button>
          )}
          <Link href="/" className={styles.logoLink}>
            <Image {...Logo} alt="LBF Logo" />
          </Link>

          <div className={styles.actions}>
            <div className={styles.actionsGroup}>
              <div className={styles.search}>
                <SearchInput
                  placeholder="O que você procura?"
                  isOpen={isSearchActive}
                  onFocusChange={setIsSearchActive}
                  onRequestClose={closeSearch}
                />
              </div>

              {person ? (
                <div className={styles.userDropdown}>
                  <button
                    onClick={() => (window.location.href = "/api/io/account")}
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
                  onClick={handleLoginClick}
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
                onClick={openCart}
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
              return (
                <div
                  key={label}
                  ref={setNavRef(label)}
                  className={`${styles.navItem} ${
                    bold ? styles.navItemBold : ""
                  } ${activeSubmenu === label ? styles.navItemActive : ""}`}
                  onMouseEnter={(e) => handleMouseEnter(label, e.currentTarget)}
                  onMouseLeave={handleMouseLeave}
                >
                  <a href={link}>{label}</a>
                  {submenu && ( 
                    <Submenu
                      items={submenu}
                      isVisible={activeSubmenu === label}
                      position={submenuPosition}
                      isRightAligned={
                        headerNavItems.findIndex(
                          (item) => item.label === label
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

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { NavItem, SubMenuItem } from "../types";
import styles from "./MobileMenuModal.module.scss";
import UserMobile from "../assets/UserMobile.svg";
import Image from "next/image";
import { useSession } from "src/sdk/session";
import { useGlobalLoginHandler } from "../../../../hooks/useGlobalLoginHandler";

type MobileMenuModalProps = {
  open: boolean;
  onClose: () => void;
  nav: NavItem[];
};

type View =
  | { type: "root" }
  | { type: "submenu"; title: string; items: SubMenuItem[] };

const MobileMenuModal: React.FC<MobileMenuModalProps> = ({
  open,
  onClose,
  nav,
}) => {
  const { person } = useSession();
  const { handleLoginClick } = useGlobalLoginHandler();
  const [view, setView] = useState<View>({ type: "root" });

  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const linksMobile = document.querySelectorAll('.MobileMenuModal_rowText__sM6_r');
  
    linksMobile.forEach((link) => {
      if (link.textContent?.trim() === 'SUPER SALE') {
        (link as HTMLElement).style.color = '#ff4343'
      }
    })

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    
  }, [open, onClose]);

  const rootItems = useMemo(() => nav ?? [], [nav]);

  const openSubmenu = (item: NavItem) => {
    if (!item.submenu) return;
    setView({ type: "submenu", title: item.label, items: item.submenu });
  };

  const isBold = (n?: NavItem) => !!n?.bold;

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={onClose} aria-hidden>
      <aside
        className={`${styles.panel} ${
          view.type === "submenu" ? styles.panelSub : ""
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        onClick={(e) => e.stopPropagation()}
      >
        <header className={styles.header}>
          <div>
            <button
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Fechar menu"
            >
              <svg viewBox="0 0 24 24" className={styles.icon}>
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className={styles.userRow}>
              <div className={styles.userIcon} aria-hidden>
                <Image {...UserMobile} alt="Icon User Mob" />
              </div>

              <div className={styles.welcome}>
                {person ? (
                  <>
                    <h2 className={styles.welcomeTitle}>
                      Olá, {(person as any)?.firstName || "Usuário"}!
                    </h2>
                    <p className={styles.welcomeSubtitle}>
                      Bem-vinda de volta à LBF
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className={styles.welcomeTitle}>Bem-vinda!</h2>
                    <p className={styles.welcomeSubtitle}>
                      Sua jornada com a LBF
                      <br />
                      começa com um clique.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {!person ? (
            <div className={styles.authButtons}>
              <button
                onClick={handleLoginClick}
                className={`${styles.btn} ${styles.btnPrimary}`}
                aria-label="Criar nova conta no site LBF Semijoias"
              >
                CADASTRO
              </button>
              <button
                onClick={handleLoginClick}
                className={`${styles.btn} ${styles.btnOutline}`}
                aria-label="Fazer login na sua conta LBF Semijoias"
              >
                LOGIN
              </button>
            </div>
          ) : (
            <div className={styles.authButtons}>
              <Link
                href="/api/io/account#/orders"
                className={`${styles.btn} ${styles.btnPrimary}`}
                title="Acompanhe seus pedidos LBF Semijoias"
                aria-label="Ver meus pedidos"
              >
                MEUS PEDIDOS
              </Link>
              <Link
                href="/area-vip"
                className={`${styles.btn} ${styles.btnOutline}`}
                title="Acesse o Portal VIP LBF Semijoias"
                aria-label="Acessar área VIP"
              >
                PORTAL
              </Link>
            </div>
          )}
        </header>

        <main className={styles.content}>
          {view.type === "submenu" ? (
            <nav className={styles.subHeader} aria-label={`Submenu ${view.title}`}>
              <button
                className={styles.backBtn}
                onClick={() => setView({ type: "root" })}
                aria-label="Voltar ao menu principal"
              >
                <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
                  <path
                    d="M15 18l-6-6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                <h3 className={styles.subMenuTitle}>{view.title}</h3>
              </button>

              <ul className={styles.list}>
                {view.items.map((it, idx) => {
                  const bold = (it.weight ?? 400) >= 600;
                  const italic = it.style === "italic";
                  const underline = it.style === "underline";
                  return (
                    <li key={`${it.label}-${idx}`} className={styles.listItem}>
                      <Link
                        href={it.href}
                        className={`${styles.link} ${bold ? styles.bold : ""} ${
                          italic ? styles.italic : ""
                        } ${underline ? styles.underline : ""}`}
                        onClick={onClose}
                        title={`Ver ${it.label} - LBF Semijoias`}
                      >
                        {it.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ) : (
            <nav aria-label="Menu principal de navegação">
              <ul className={styles.list}>
                {rootItems.map((item) => {
                  const hasSub = !!item.submenu?.length;
                  return (
                    <li key={item.label} className={styles.listItem}>
                      {hasSub ? (
                        <button
                          type="button"
                          className={`${styles.row} ${
                            isBold(item) ? styles.bold : ""
                          }`}
                          onClick={() => openSubmenu(item)}
                          aria-haspopup="true"
                          aria-expanded="false"
                          aria-label={`Abrir submenu de ${item.label}`}
                        >
                          <span className={styles.rowText}>{item.label}</span>
                          <svg viewBox="0 0 24 24" className={styles.chevron} aria-hidden="true">
                            <path
                              d="M9 6l6 6-6 6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              fill="none"
                            />
                          </svg>
                        </button>
                      ) : (
                        <Link
                          href={item.link ?? "/"}
                           className={`${styles.row} ${
                            isBold(item) ? styles.bold : ""
                          }`}
                          onClick={onClose}
                          title={`${item.label} - LBF Semijoias`}
                        >
                          <span className={styles.rowText}>{item.label}</span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </main>

        <footer className={styles.footer}>
          <nav aria-label="Links rápidos">
            <Link
              href="/area-vip"
              className={`${styles.footerLink} ${styles.bold}`}
              onClick={onClose}
              title="Acesse a Área VIP LBF Semijoias com benefícios exclusivos"
            >
              Acesse a Área VIP
            </Link>
            <Link
              href="/nossas-lojas"
              className={styles.footerLink}
              onClick={onClose}
              title="Encontre as lojas físicas LBF Semijoias mais próximas"
            >
              Nossas Lojas
            </Link>
            <Link
              href="/Institucional/ouvidoria"
              className={styles.footerLink}
              onClick={onClose}
              title="Entre em contato com a Ouvidoria LBF Semijoias"
            >
              Ouvidoria
            </Link>
            <Link
              href="https://api.whatsapp.com/send?phone=5511964099880"
              className={`${styles.footerLink} ${styles.bold}`}
              onClick={onClose}
              title="Fale com uma consultora LBF Semijoias pelo WhatsApp"
              rel="noopener noreferrer"
              target="_blank"
            >
              Fale com uma consultora
            </Link>
          </nav>
        </footer>
      </aside>
    </div>
  );
};

export default MobileMenuModal;

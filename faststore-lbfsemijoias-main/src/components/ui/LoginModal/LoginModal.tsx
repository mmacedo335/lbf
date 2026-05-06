import React, { useState, useEffect } from "react";
import { useSession } from "src/sdk/session";
import styles from "./LoginModal.module.scss";
import Image from "next/image";
import Mail from "./assets/Mail.svg";
import Google from "./assets/Google.svg";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { person } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (person && isOpen) {
      onClose();
    }
  }, [person, isOpen, onClose]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleGoogleLogin = async () => {
    window.location.href = `/api/io/login`;
  };

  const handleEmailAccess = async () => {
    window.location.href = `/api/io/login`;
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>

        <div className={styles.content}>
          <h2 className={styles.title}>FAÇA LOGIN OU CADASTRE-SE</h2>
          <p className={styles.subtitle}>
            Escolha uma das opções para acessar nossa loja:
          </p>

          <div className={styles.options}>
            <button
              className={styles.optionButton}
              onClick={handleEmailAccess}
              disabled={isLoading}
            >
              <span className={styles.icon}>
                <Image {...Mail} alt="Icon Mail" />
              </span>
              {isLoading ? "ENTRANDO..." : "CHAVE DE ACESSO POR E-MAIL"}
            </button>

            <button
              className={styles.optionButton}
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              <span className={styles.icon}>
                <Image {...Google} alt="Icon Google" />
              </span>
              {isLoading ? "ENTRANDO..." : "ENTRAR COM GOOGLE"}
            </button>

            <button
              className={styles.primaryButton}
              onClick={handleGoogleLogin}
            >
              ENTRAR COM E-MAIL E SENHA
            </button>
          </div>

          {/* <form
            className={styles.loginForm}
            onSubmit={handleSubmit}
            style={{ display: "none" }}
          >
            <div className={styles.formGroup}>
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Digite seu e-mail"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password">Senha</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Digite sua senha"
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? "Entrando..." : "ENTRAR"}
            </button>
          </form> */}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;

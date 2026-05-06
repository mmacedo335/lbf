import { useCallback } from "react";
import { useSession } from "src/sdk/session";

let modalState = {
  isLoginModalOpen: false,
};

export const openLoginModal = () => {
  modalState.isLoginModalOpen = true;
  const event = new Event("modalStateChanged");
  window.dispatchEvent(event);
};

export const closeLoginModal = () => {
  modalState.isLoginModalOpen = false;
  const event = new Event("modalStateChanged");
  window.dispatchEvent(event);
};

export const getModalState = () => modalState;

export const useGlobalLoginHandler = () => {
  const { person } = useSession();

  const handleLoginClick = useCallback(() => {
    if (!person) {
      openLoginModal();
    }
  }, [person]);

  return {
    handleLoginClick,
  };
};

export const useHeaderLoginHandler = () => {
  const { person } = useSession();

  const handleLoginClick = useCallback(() => {
    if (!person) {
      openLoginModal();
    } else if (person) {
      window.location.href = "/api/io/account";
    }
  }, [person]);

  return {
    handleLoginClick,
  };
};

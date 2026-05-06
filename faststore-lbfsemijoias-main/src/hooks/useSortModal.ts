import { useState, useCallback, useEffect } from "react";

let sortModalState = {
  isSortModalOpen: false,
};

export const openSortModal = () => {
  sortModalState.isSortModalOpen = true;
  const event = new Event("sortModalStateChanged");
  window.dispatchEvent(event);
};

export const closeSortModal = () => {
  sortModalState.isSortModalOpen = false;
  const event = new Event("sortModalStateChanged");
  window.dispatchEvent(event);
};

export const getSortModalState = () => sortModalState.isSortModalOpen;

export const useSortModal = () => {
  const [isOpen, setIsOpen] = useState(sortModalState.isSortModalOpen);

  const handleStateChange = useCallback(() => {
    setIsOpen(sortModalState.isSortModalOpen);
  }, []);

  useEffect(() => {
    setIsOpen(sortModalState.isSortModalOpen);

    window.addEventListener("sortModalStateChanged", handleStateChange);
    return () => {
      window.removeEventListener("sortModalStateChanged", handleStateChange);
    };
  }, [handleStateChange]);

  return {
    isSortModalOpen: isOpen,
    openSortModal,
    closeSortModal,
  };
};

import Image from "next/image";
import React, { useState } from "react";
import styles from "./WhatsappButton.module.scss";
import Close from "./assets/Close.svg";
import Whats from "./assets/Whats.svg";

export default function WhatsappButton({
  whatsapp = "5511956524483",
}: {
  whatsapp?: string;
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleWhatsappClick = (phone: string) => {
    window.open(`https://api.whatsapp.com/send?phone=${phone}`, "_blank");
    setIsDropdownOpen(false);
  };

  return (
    <div className={styles.container}>
      <button onClick={toggleDropdown} className={styles.whatsappButton}>
        {isDropdownOpen ? (
          <Image {...Close} alt="Close" width={60} height={60} />
        ) : (
          <Image {...Whats} alt="Whats" width={60} height={60} />
        )}
      </button>

      {isDropdownOpen && (
        <div className={styles.dropdown}>
          <div
            className={styles.dropdownItem}
            onClick={() => handleWhatsappClick("5511956524483")}
          >
            <Image
              width={16}
              height={16}
              src="https://lbfsemijoias.vtexassets.com/arquivos/icone_wpp_home_es.png"
              alt="Whatsapp"
            />
            <span>Whatsapp BR</span>
          </div>

          <div
            className={styles.dropdownItem}
            onClick={() => handleWhatsappClick("5511916392034")}
          >
            <Image
              width={16}
              height={16}
              src="https://lbfsemijoias.vtexassets.com/arquivos/icone_wpp_home.png"
              alt="Whatsapp"
            />
            <span>Whatsapp Internacional</span>
          </div>
        </div>
      )}
    </div>
  );
}

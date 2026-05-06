import React from "react";

import styles from "./ProductDetailed.module.scss";
import RichText from "../../general/RichText";
import { TextAlignment } from "../../../@generated/cms/RichText";
import Image from "next/image";

export default function ProductDetailed({
  title,
  blocks = [
    {
      title: "Lorem ipsun",
      description: {
        text: "Lorem ipsun",
        font: "300 14px Montserrat",
        textColor: "#828895",
      },
      top: "0",
    },
    {
      title: "Lorem ipsun",
      description: {
        text: "Lorem ipsunLorem ipsunLorem ipsunLorem ipsun Lorem ipsun",
        font: "300 14px Montserrat",
        textColor: "#828895",
      },
      top: "41",
    },
  ],
  image = {
    src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-banner-mock-01.png",
    height: 540,
    width: 860,
    alt: "imagem da coleção",
  },
}: {
  title?: {
    text?: string;
    font?: string;
    textColor?: string;
    textAlignment?: TextAlignment;
  };
  blocks?: {
    top: string;
    title: string;
    description: { text: string; font?: string; textColor?: string };
  }[];
  image?: { src: string; alt: string; width: number; height: number };
}) {
  if (!blocks.length) {
    blocks = [
      {
        title: "Lorem ipsun",
        description: {
          text: "Lorem ipsun",
          font: "300 14px Montserrat",
          textColor: "#828895",
        },
        top: "0",
      },
      {
        title: "Lorem ipsun",
        description: {
          text: "Lorem ipsunLorem ipsunLorem ipsun",
          font: "300 14px Montserrat",
          textColor: "#828895",
        },
        top: "41",
      },
    ];
  }

  if (!image.src || !image.src.length) {
    image = {
      src: "https://lbfsemijoias.vtexassets.com/arquivos/lbf-banner-mock-01.png",
      height: 540,
      width: 860,
      alt: "imagem da coleção",
    };
  }

  return (
    <div className={styles.container}>
      <div className="container">
        <div data-container-title>
          <RichText
            text={title?.text}
            font={title?.font}
            textColor={title?.textColor}
            textAlignment={title?.textAlignment}
          />
        </div>
        <div className={styles.blocks}>
          {blocks.map(({ title, description, top }) => {
            return (
              <div style={{ transform: `translateY(-${top}px)` }} data-block>
                <p data-title>{title}</p>
                <RichText data-description {...description} />
                <div data-bar></div>
              </div>
            );
          })}
        </div>
        <div data-img-container>
          <Image {...image} width={860} height={540} loading="lazy" />
        </div>
      </div>
    </div>
  );
}

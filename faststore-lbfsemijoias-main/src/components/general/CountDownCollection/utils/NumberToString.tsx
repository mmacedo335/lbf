import React, { memo } from "react";
import { NumberComponentCountDown } from "../../../../typings/countdown";
import style from "../CountDownCollection.module.scss";

export const NumberComponent = memo(function NumberComponent({
  number,
}: NumberComponentCountDown) {
  const digits = number.toString().padStart(2, "0").split("");

  return (
    <>
      {digits.map((digit, index) => (
        <p className={style["topBar-countDown-card--numbers-item"]} key={index}>
          {digit}
        </p>
      ))}
    </>
  );
});

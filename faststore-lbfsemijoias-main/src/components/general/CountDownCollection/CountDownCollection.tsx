import React, { useEffect, useState } from "react";
import style from "./CountDownCollection.module.scss";
import CountdownTimerCollection from "./components/CountdownTimerCollection";

export interface MasterDataProps {
  collectionId: string;
  endDate: string;
  showCountdown: boolean;
  countdownOnProductCards: boolean;
  countdownOnProductPage: boolean;
}

export interface CountDownCollectionProps {
  text?: string;
  textTwo?: string;
  endDate?: string;
}

export const CountDownCollection = ({
  text,
  textTwo,
  endDate,
}: CountDownCollectionProps) => {
  const [show, setShow] = useState(false);
  const [targetDate, setTargetDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    const now = new Date().getTime();

    if (endDate) {
      const dateInUTC = new Date(endDate);
      const localTargetDate = new Date(
        dateInUTC.getTime() + 3 * 60 * 60 * 1000
      );
      setTargetDate(localTargetDate.toISOString());
      setShow(localTargetDate.getTime() > now);
    }
  }, [endDate]);

  if (!show) return <></>;

  return (
    <section
      className={`${style["cont-principal-collection"]}`}
      style={{ justifyContent: !text && !textTwo ? "center" : "" }}
    >
      <div className={`${style["text-countdown-collection"]}`}>
        <p>
          {text}
          <br /> <strong>{textTwo}</strong>
        </p>
      </div>
      <div className={style["countDown-collection"]}>
        <CountdownTimerCollection targetDate={targetDate} />
      </div>
    </section>
  );
};

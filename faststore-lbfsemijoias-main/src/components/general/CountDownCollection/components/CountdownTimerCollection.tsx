import React, { useState, useEffect, useCallback } from "react";
import { CountdownProps } from "../../../../typings/countdown";
import style from "../CountDownCollection.module.scss";
import { NumberComponent } from "../utils/NumberToString";

const CountdownTimerCollection = ({ targetDate }: CountdownProps) => {
  const calculateTimeRemaining = useCallback(() => {
    const now = new Date().getTime();
    const targetTime = new Date(targetDate || 0).getTime();
    const timeDifference = targetTime - now;

    if (timeDifference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
    }

    const totalSeconds = Math.floor(timeDifference / 1000);
    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    return { days, hours, minutes, seconds, total: totalSeconds };
  }, [targetDate]);

  const [timeRemaining, setTimeRemaining] = useState(calculateTimeRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = calculateTimeRemaining();
      if (remaining.total <= 0) {
        clearInterval(interval);
      } else if (remaining.total !== timeRemaining.total) {
        setTimeRemaining(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [calculateTimeRemaining, timeRemaining.total]);

  const { days, hours, minutes, seconds } = timeRemaining;

  return (
    <div className={style["countDown-card-containerCollection"]}>
      {days > 0 ? (
        <div className={style["countDown-card-collection"]}>
          <div className={style["countDown-card--numbers-collection"]}>
            <NumberComponent number={days} />
          </div>
          <p className={style["countDown-spaceTime-dias-collection"]}>
            {days === 1 ? "Dia" : "Dias"}
          </p>
        </div>
      ) : null}
      <div className={style["countDown-card-collection"]}>
        <div className={style["countDown-card--numbers-collection"]}>
          <NumberComponent number={hours} />
        </div>
        <p className={style["countDown-spaceTime-dias-collection"]}>Horas</p>
      </div>

      <div className={style["countDown-card-collection"]}>
        <div className={style["countDown-card--numbers-collection"]}>
          <NumberComponent number={minutes} />
        </div>
        <p className={style["countDown-spaceTime-dias-collection"]}>Min</p>
      </div>

      <div className={style["countDown-card-collection"]}>
        <div className={style["countDown-card--numbers-collection"]}>
          <NumberComponent number={seconds} />
        </div>
        <p className={style["countDown-spaceTime-dias-collection"]}>Seg</p>
      </div>
    </div>
  );
};

export default CountdownTimerCollection;

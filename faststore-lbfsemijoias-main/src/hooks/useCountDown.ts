import { useEffect, useState } from "react";
import { fetchCountDownData } from "../components/general/CountDownCollection/service/fetchCountDownData";
import { MasterDataProps } from "../components/general/CountDownCollection/CountDownCollection";

export const useCountDown = () => {
  const [resultMasterDataCountdowns, setResultMasterDataCountdowns] = useState<
    MasterDataProps[]
  >([]);

  useEffect(() => {
    const checkShelfData = async () => {
      const data = await fetchCountDownData();

      setResultMasterDataCountdowns(data);
    };

    checkShelfData();
  }, []);

  return { resultMasterDataCountdowns };
};

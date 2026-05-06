import { useCart } from "src/sdk/cart";
import { useEffect } from "react";

const validUTMsKeys = ["utm_source", "utm_medium", "utm_campaign"];
const UTMKeyOnOrderForm = {
  utm_source: "utmSource",
  utm_medium: "utmMedium",
  utm_campaign: "utmCampaign",
};

interface UTMOnURL {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

interface UTMOnOrderForm {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

const useUTM = () => {
  const { id: orderFormId, items } = useCart();

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);

    searchParams.forEach((value, key) => {
      if (validUTMsKeys.includes(key)) {
        sessionStorage.setItem(key, value);
      }
    });
  }, []);

  useEffect(() => {
    let utmObject: UTMOnOrderForm = {};

    validUTMsKeys.forEach((key) => {
      const value = sessionStorage.getItem(key);

      if (value) {
        const keyOnOrderForm = UTMKeyOnOrderForm[key as keyof UTMOnURL];

        utmObject[keyOnOrderForm as keyof UTMOnOrderForm] = value;
      }
    });

    const isUTMObjectEmpty = Object.keys(utmObject).length === 0;

    if (!isUTMObjectEmpty && orderFormId) {
      setTimeout(() => {
        fetch(
          `/api/checkout/pub/orderForm/${orderFormId}/attachments/marketingData`,
          {
            method: "POST",
            body: JSON.stringify(utmObject),
          }
        );
      }, 1000);
    }
  }, [orderFormId]);
};

export { useUTM };

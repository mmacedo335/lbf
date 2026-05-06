import { Dispatch, SetStateAction } from "react";
import { verifyEmail } from "../../utils/verifyEmail";

export async function sendNewsletter(
  setStatus: Dispatch<
    SetStateAction<
      "error" | "success" | "in use" | "invalid email" | null | undefined
    >
  >,
  width: number | undefined
) {
  if (!width) {
    console.warn("Width está indefinido. Aguardando um valor válido.");
    return;
  }

  const nameInput = document.querySelector(
    "[data-fs-newsletter-name]"
  ) as HTMLInputElement | null;

  const emailInput = document.querySelector(
    "[data-fs-newsletter-email]"
  ) as HTMLInputElement | null;

  const name = nameInput?.value?.trim() ?? "";
  const email = emailInput?.value?.trim() ?? "";

  if (!email || !verifyEmail(email)) {
    setStatus("invalid email");
    return;
  }

  try {
    const isSubscribed = await verifyIsSubscribed(email);

    if (isSubscribed) {
      setStatus("in use");
      return;
    }

    const subscribed = await subscribeNewsletter({ email, nome: name });
    setStatus(subscribed ? "success" : "error");
  } catch (error) {
    if (error instanceof Error && error.message === "duplicated entry") {
      setStatus("in use");
    } else {
      setStatus("error");
    }
  }
}

async function verifyIsSubscribed(email: string) {
  const request = await fetch(
    `/api/dataentities/NW/search?email=${encodeURIComponent(
      email
    )}&_fields=email`,
    {
      cache: "force-cache",
    }
  )
    .then((response) => response.json())
    .catch((error) => {
      console.error("Error:", error);
      return [];
    });

  return Array.isArray(request) && request.length > 0;
}

async function subscribeNewsletter(payload: { email: string; nome?: string }) {
  try {
    const response = await fetch(`/api/dataentities/NW/documents`, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (errorData?.Message === "duplicated entry") {
        throw new Error("duplicated entry");
      }
      throw new Error("request failed");
    }

    const request = await response.json();
    return Boolean(request?.Id);
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

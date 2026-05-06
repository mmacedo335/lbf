import { Dispatch, SetStateAction } from "react";
import { verifyEmail } from "../../utils/verifyEmail";

export interface EmpreendaFormData {
  name: string;
  cpfOrCnpj: string;
  email: string;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
}

export async function sendEmpreendaNewsletter(
  setStatus: Dispatch<
    SetStateAction<
      "error" | "success" | "in use" | "invalid email" | null | undefined
    >
  >,
  width: number | undefined
) {
  if (!width) {
    console.warn("Width está indefinido");
    return;
  }

  const nameInput = document.querySelector(
    "[data-fs-empreenda-name]"
  ) as HTMLInputElement | null;

  const cpfCnpjInput = document.querySelector(
    "[data-fs-empreenda-cpf-cnpj]"
  ) as HTMLInputElement | null;

  const emailInput = document.querySelector(
    "[data-fs-empreenda-email]"
  ) as HTMLInputElement | null;

  const cepInput = document.querySelector(
    "[data-fs-empreenda-cep]"
  ) as HTMLInputElement | null;

  const ruaInput = document.querySelector(
    "[data-fs-empreenda-rua]"
  ) as HTMLInputElement | null;

  const numeroInput = document.querySelector(
    "[data-fs-empreenda-numero]"
  ) as HTMLInputElement | null;

  const complementoInput = document.querySelector(
    "[data-fs-empreenda-complemento]"
  ) as HTMLInputElement | null;

  const name = nameInput?.value?.trim() ?? "";
  const cpfOrCnpj = cpfCnpjInput?.value?.trim() ?? "";
  const email = emailInput?.value?.trim() ?? "";
  const cep = cepInput?.value?.trim() ?? "";
  const rua = ruaInput?.value?.trim() ?? "";
  const numero = numeroInput?.value?.trim() ?? "";
  const complemento = complementoInput?.value?.trim() ?? "";

  if (!email || !verifyEmail(email)) {
    setStatus("invalid email");
    return;
  }

  if (!name) {
    setStatus("error");
    return;
  }

  if (!cpfOrCnpj) {
    setStatus("error");
    return;
  }

  if (!cep) {
    setStatus("error");
    return;
  }

  if (!rua) {
    setStatus("error");
    return;
  }

  try {
    const isSubscribed = await verifyIsEmpreendaSubscribed(email);

    if (isSubscribed) {
      setStatus("in use");
      return;
    }

    const formData: EmpreendaFormData = {
      name,
      cpfOrCnpj,
      email,
      cep,
      rua,
      numero,
      complemento,
    };

    const subscribed = await subscribeEmpreendaNewsletter(formData);
    setStatus(subscribed ? "success" : "error");
  } catch (error) {
    if (error instanceof Error && error.message === "duplicated entry") {
      setStatus("in use");
    } else {
      setStatus("error");
    }
  }
}

async function verifyIsEmpreendaSubscribed(email: string) {
  const request = await fetch(
    `/api/dataentities/EP/search?email=${encodeURIComponent(
      email
    )}&_fields=email`
  )
    .then((response) => response.json())
    .catch((error) => {
      console.error("Error:", error);
      return [];
    });

  return Array.isArray(request) && request.length > 0;
}

async function subscribeEmpreendaNewsletter(payload: EmpreendaFormData) {
  try {
    const response = await fetch(`/api/dataentities/EP/documents`, {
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

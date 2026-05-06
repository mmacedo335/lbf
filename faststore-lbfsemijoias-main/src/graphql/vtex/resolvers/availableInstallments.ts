import type { StoreProductRoot } from "@faststore/core/api";

export const availableInstallments = (root: StoreProductRoot) => {

  const installments = root.sellers?.[0]?.commertialOffer?.Installments;

  if (!installments.length) {
    return [];
  }

  return installments.map((installment) => ({
    installmentPaymentSystemName: installment.PaymentSystemName,
    installmentValue: installment.Value,
    installmentInterest: installment.InterestRate,
    installmentNumber: installment.NumberOfInstallments,
  }));
};

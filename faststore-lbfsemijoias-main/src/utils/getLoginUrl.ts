
export const getLoginUrl = (returnUrl: string) => {
  const returnParam = encodeURIComponent(`${returnUrl}`);

  return `/login?returnUrl=${returnParam}`;
};


let STORE_URL: string;

if (typeof window === "undefined") {
  STORE_URL = `https://lbfsemijoias.vtexcommercestable.com.br`;
} else {
  throw new Error("This file must only be used on the server");
}

export { STORE_URL };

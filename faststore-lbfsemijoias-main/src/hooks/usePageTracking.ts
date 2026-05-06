import { useEffect } from "react";
import { useRouter } from "next/router";

// LBF Tracking - Todas as páginas
const trackPageAccess = (pagePath: string) => {
  if (typeof window === "undefined") return;

  // Tipo de página
  let eventName = "acessou-pagina";
  let pageType = "outras";

  if (pagePath === "/" || pagePath === "/index") {
    eventName = "acessou-home";
    pageType = "home";
  } else if (pagePath.startsWith("/s?q=")) {
    eventName = "acessou-busca";
    pageType = "busca";
  } else if (pagePath.includes("/p")) {
    eventName = "acessou-produto";
    pageType = "produto";
  } else if (
    [
      "/aneis",
      "/brincos",
      "/colares",
      "/conjuntos",
      "/pulseiras",
      "/broches",
    ].includes(pagePath)
  ) {
    eventName = "acessou-departamento";
    pageType = "departamento";
  } else if (
    pagePath.includes("/empreenda") ||
    pagePath.includes("/sobre") ||
    pagePath.includes("/contato") ||
    pagePath.includes("/politica") ||
    pagePath.includes("/termos")
  ) {
    eventName = "acessou-pagina-institucional";
    pageType = "institucional";
  } else if (pagePath.includes("/checkout")) {
    eventName = "acessou-checkout";
    pageType = "checkout";
  } else if (pagePath.includes("/carrinho")) {
    eventName = "acessou-carrinho";
    pageType = "carrinho";
  }

  const event = {
    event: eventName,
    timestamp: Date.now(),
    page_path: pagePath,
    page_type: pageType,
    browser: navigator.userAgent.includes("Chrome") ? "Chrome" : "Other",
    dispositivo:
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )
        ? "Mobile"
        : "Desktop",
    sistema_operacional: navigator.userAgent.includes("Windows")
      ? "Windows"
      : "Other",
    utm_source: sessionStorage.getItem("utm_source") || undefined,
    utm_medium: sessionStorage.getItem("utm_medium") || undefined,
    utm_campaign: sessionStorage.getItem("utm_campaign") || undefined,
  };

  if ((window as any).dataLayer) {
    (window as any).dataLayer.push(event);
  }
};

/**
 * Hook para tracking de páginas
 * Detecta automaticamente a página atual e envia eventos apropriados
 */
export function usePageTracking() {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      // Track all pages
      trackPageAccess(url);
    };

    // Track initial page load
    handleRouteChange(router.asPath);

    // Track route changes
    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.asPath, router.events]);
}

export default usePageTracking;

let cache: { data: any[]; timestamp: number } | null = null;
const CACHE_DURATION = 5 * 60 * 1000;

export async function fetchCountDownData() {
  if (cache && Date.now() - cache.timestamp < CACHE_DURATION) {
    return cache.data;
  }

  try {
    const response = await fetch("/api/dataentities", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "force-cache",
    });

    const data = await response.json();
    const result = data.length > 0 ? data : [];

    cache = { data: result, timestamp: Date.now() };

    return result;
  } catch (error) {
    console.error("Erro ao obter dados:", error);
    return cache?.data || [];
  }
}

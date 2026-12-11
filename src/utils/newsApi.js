const developmentApiUrl = "https://newsapi.org/v2/everything";
const productionApiUrl =
  "https://news-api-proxy.up.railway.app/news/v2/everything";

export async function searchNews(query, signal) {
  const today = new Date();
  const weekAgo = new Date(today);
  weekAgo.setDate(today.getDate() - 7);

  const parameters = new URLSearchParams({
    q: query,
    from: weekAgo.toISOString().slice(0, 10),
    to: today.toISOString().slice(0, 10),
    pageSize: "100",
  });

  const baseUrl = import.meta.env.PROD
    ? productionApiUrl
    : developmentApiUrl;

  if (!import.meta.env.PROD) {
    const apiKey = import.meta.env.VITE_NEWS_API_KEY;
    if (!apiKey) {
      throw new Error(
        "VITE_NEWS_API_KEY is missing. Add your News API key to .env.local.",
      );
    }
    parameters.set("apiKey", apiKey);
  }

  const response = await fetch(`${baseUrl}?${parameters.toString()}`, {
    signal,
  });
  const payload = await response.json();

  if (!response.ok || payload.status === "error") {
    throw new Error(payload.message || "The News API request failed.");
  }

  if (!Array.isArray(payload.articles)) {
    throw new Error("The News API response did not contain an articles list.");
  }

  return payload.articles;
}

const API_KEY = "935a1e1d1b59498c81ecffce226d00bf";

export const getNews = async (category) => {
  const res = await fetch(
    `https://newsapi.org/v2/everything?q=${category}&apiKey=${API_KEY}`
  );
  const data = await res.json();
  return data.articles || [];
};
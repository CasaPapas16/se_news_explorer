const savedArticlesStorageKey = "news-explorer-saved-articles";

async function readSavedArticles() {
  await Promise.resolve();

  const storedArticles = localStorage.getItem(savedArticlesStorageKey);
  if (!storedArticles) {
    return [];
  }

  const savedArticles = JSON.parse(storedArticles);
  if (!Array.isArray(savedArticles)) {
    throw new Error("Saved articles data is not a list.");
  }

  return savedArticles;
}

export async function getSavedArticles() {
  return readSavedArticles();
}

export async function saveArticle(article, keyword) {
  if (!article.url) {
    throw new Error("Cannot save an article without a URL.");
  }

  const savedArticles = await readSavedArticles();
  if (!savedArticles.some((savedArticle) => savedArticle.url === article.url)) {
    savedArticles.push({
      ...article,
      keyword: keyword?.trim() || article.keyword || "",
    });
  }

  localStorage.setItem(
    savedArticlesStorageKey,
    JSON.stringify(savedArticles),
  );
  return savedArticles;
}

export async function deleteSavedArticle(articleUrl) {
  const savedArticles = await readSavedArticles();
  const updatedSavedArticles = savedArticles.filter(
    (article) => article.url !== articleUrl,
  );
  localStorage.setItem(
    savedArticlesStorageKey,
    JSON.stringify(updatedSavedArticles),
  );
  return updatedSavedArticles;
}

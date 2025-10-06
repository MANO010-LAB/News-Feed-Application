import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_KEY = "dc90465ca9a946af95d7c3d84a3a5e9e";

function App() {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&page=${page}&apiKey=${API_KEY}`
      );
      setArticles(prev => [...prev, ...res.data.articles]);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
    // Infinite scroll
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 1 >=
        document.documentElement.scrollHeight
      ) {
        setPage(prev => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (page > 1) fetchNews();
  }, [page]);

  return (
    <div className="app">
      <h1>News Feed</h1>
      <div className="news-container">
        {articles.map((article, index) => (
          <div key={index} className="news-card">
            {article.urlToImage && <img src={article.urlToImage} alt="news" />}
            <div className="news-content">
              <h2>{article.title}</h2>
              <p>{article.description}</p>
              <a href={article.url} target="_blank" rel="noreferrer">
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
      {loading && <p className="loading">Loading more news...</p>}
    </div>
  );
}

export default App;

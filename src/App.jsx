import { useEffect, useState } from "react";
import { getNews } from "./services/api";
import Card from "./components/Card";
import Modal from "./components/Modal";
import "./App.css";

function App() {
  const [news, setNews] = useState([]);
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState("general");

  useEffect(() => {
    getNews(category).then((data) => {
      // Filtramos y cortamos a 16 resultados para el 4x4
      const cleanData = data
        .filter((item) => item.urlToImage && item.title)
        .slice(0, 16); 
      setNews(cleanData);
    });
  }, [category]);

  return (
    <div className="app">
      <header className="header">
        <button onClick={() => setCategory("general")}>General</button>
        <button onClick={() => setCategory("entertainment")}>Entretenimiento</button>
        <button onClick={() => setCategory("sports")}>Deportes</button>
        <button onClick={() => setCategory("horoscope")}>Horóscopos</button>
      </header>

      <h1 className="title">📰 Noticias</h1>

      <div className="news-grid">
        {news.map((item, index) => (
          <Card key={index} data={item} onClick={setSelected} />
        ))}
      </div>

      {selected && (
        <Modal data={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

export default App;
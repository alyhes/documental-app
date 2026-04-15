function Card({ data, onClick }) {
  return (
    <div className="news-card" onClick={() => onClick(data)}>
      <img src={data.urlToImage} alt={data.title} />
      <h3>{data.title}</h3>
    </div>
  );
}
export default Card;
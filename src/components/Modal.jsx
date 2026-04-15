function Modal({ data, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>&times;</button>
        <img src={data.urlToImage} alt={data.title} />
        <h2>{data.title}</h2>
        <p>{data.description}</p>
        <a href={data.url} target="_blank" rel="noreferrer">
          Leer noticia completa 📰
        </a>
      </div>
    </div>
  );
}
export default Modal;
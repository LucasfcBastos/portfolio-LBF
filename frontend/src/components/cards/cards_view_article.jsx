import "../../styles/cards.css"

function CardArticle({ url, img, title, local }) {
    return (
        <a
            className="card certif article"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir artigo "${title}" em uma nova aba`}
        >
            {img && <img src={img} alt={`Logo de ${local || title}`} className="img" />}
            <div className="text">
                <h2>{title}</h2>
                {local && <p>{local}</p>}
                <span className="saiba-link">Saiba mais</span>
            </div>
        </a>
    );
}

export default CardArticle;

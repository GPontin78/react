export default function BookCard({ img, categoria, titulo, autor }) {
    return (
        <div className="bp-card">

            <div className="bp-card-image">
                <img src={img} alt={titulo} />

                <div className="bp-card-overlay" />

                <button className="bp-card-btn">
                    Ver detalhes
                </button>
            </div>

            <div className="bp-card-info">
                <span>{categoria}</span>
                <h3>{titulo}</h3>
                <p>{autor}</p>
            </div>

        </div>
    )
}
import BookCard from "./BookCard"

export default function Catalogo() {

    const livros = [
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfPUvluJk-HiK0Px5gMH_BQBTb27qwJ60GGLCTrpOAAYFz8ODYpVVOV2O3H0-BSlmEa2ohe6ftiet7tpJzzXqwrqqUor68qTw-bwD1uGjhWJcvHsWClI0VuBYce5rxZwgBVQV4bhHqPxrEBM3LkzshPTJe7ieqD4TS1WBM3tBpYhGbRcqANDyZcqO8gLGClOuhnWi0GrUe89miMPaSuLf43oTjqYI0bFS_SBPM5Oh-f_SIfyjMhezNzi5D1Mv_gaT50wKuwIsP8bdt",
            categoria: "Poesia",
            titulo: "O Silêncio do Mar",
            autor: "Helena Vasconcelos"
        },
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBV0Fo6K0kg37JnY2R67Fc9vlpJ4pwABfTQsIXi9LAdJOi8oz6Y3xsHDbk_5w5Hp8YSNjmdpSpjYuOlnVUm-uy7b45GWzXqhhI9-ao9rt8Q2lrG9nNo2lgys-BBnYPVXxc8VVcqUNy_PPpbX7N2Z5hRfoziivBV6HIgVrjo8zW0sqjyXYCFaEmdF9Cb-fRdOKMYPed3WE9LQybhTTrWaUn0WJftRaZvSO8udDnj2HI10poLHdjIE2qfvT7Qz7F5D9LYyPF_qnOT-z-D",
            categoria: "Romance",
            titulo: "Caminhos de Areia",
            autor: "Marcos Dutra"
        }
    ]

    return (
        <section id="catalogo" className="container-xl bp-catalogo">

            <div className="bp-catalogo-header">

                <div>
                    <div className="bp-catalogo-mini">
                        <div className="bp-line" />
                        <span>Novidades</span>
                    </div>

                    <h2>Destaques da Semana</h2>
                </div>

                <div className="bp-catalogo-actions">
                    <button className="bp-filter-btn">
                        <span className="material-symbols-outlined">filter_list</span>
                    </button>

                    <select className="bp-select">
                        <option>Ordenar por: Relevância</option>
                        <option>Mais recentes</option>
                        <option>Menor preço</option>
                    </select>
                </div>

            </div>

            <div className="bp-grid">
                {livros.map((livro, i) => (
                    <BookCard key={i} {...livro} />
                ))}
            </div>

            <div className="bp-catalogo-footer">
                <button className="bp-btn-catalogo">
                    Ver Catálogo Completo
                </button>
            </div>

        </section>
    )
}
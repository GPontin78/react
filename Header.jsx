export default function Header() {
    return (
        <header className="bp-header">
            <div className="container-xl d-flex align-items-center justify-content-between gap-4">

                <div className="d-flex align-items-center gap-2">
          <span className="material-symbols-outlined bp-logo-icon">
            auto_stories
          </span>
                    <h1 className="bp-logo-text">BOOK PLUS</h1>
                </div>

                <div className="flex-grow-1 d-none d-md-block bp-search-wrapper">
          <span className="material-symbols-outlined bp-search-icon">
            search
          </span>
                    <input
                        type="text"
                        placeholder="Encontre sua próxima leitura..."
                        className="bp-search-input"
                    />
                </div>

                <div className="d-flex align-items-center gap-4">
                    <nav className="d-none d-lg-flex bp-nav">
                        <a href="#">Catálogo</a>
                        <a href="#">Lançamentos</a>
                        <a href="#">Mais Vendidos</a>
                    </nav>

                    <button className="bp-btn-admin">
                        Login Admin
                    </button>
                </div>

            </div>
        </header>
    )
}
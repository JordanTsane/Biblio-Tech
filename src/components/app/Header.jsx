export default function Header(){

    return <>
        <div className="hero-gradient text-white py-5 mb-4">
        <div className="container py-4">
            <div className="row align-items-center">
                <div className="col-md-7">
                    <h1 className="display-4 fw-bold mb-3">
                        <i className="bi bi-people-fill me-2"></i>StudentHub
                    </h1>
                    <p className="lead mb-0">Annuaire statique des étudiants — Mentions basées sur la moyenne générale</p>
                </div>
                <div className="col-md-5 text-md-end mt-3 mt-md-0">
                    <div className="counter-badge d-inline-block">
                        <i className="bi bi-mortarboard-fill me-1"></i>
                        20 étudiants
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
}
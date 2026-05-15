export default function StudentFilter(){

    return <>
       <div className="row g-3 mb-5 align-items-center">
            <div className="col-md-5 col-lg-6">
                <div className="input-group shadow-sm">
                    <span className="input-group-text bg-white border-end-0"><i className="bi bi-search text-muted"></i></span>
                    <input type="text" className="form-control border-start-0 bg-light" placeholder="Recherche désactivée (version statique)" disabled/>
                </div>
            </div>
            <div className="col-md-4 col-lg-4">
                <label></label>
                <select className="form-select custom-select w-100">
                    <option value="all">📊 Tous les étudiants</option>
                    <option>📉 Nulle</option>
                    <option>⚠️ Médiocre</option>
                    <option>📚 Passable</option>
                    <option>🙂 Assez bien</option>
                    <option>😎 Bien</option>
                    <option>⭐ Très bien</option>
                    <option>🏆 Excellent</option>
                </select>
            </div>
            <div className="col-md-3 col-lg-2">
                <div className="stat-card">
                    <small className="text-muted">Moyenne générale</small>
                    <br/>
                    <strong className="fs-5">12.4/20</strong>
                </div>
            </div>
        </div>
    </>
}
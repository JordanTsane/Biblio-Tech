function getImage({ gender = 'M', id = '1' }) {
    return `https://randomuser.me/api/portraits/${gender === 'M' ? 'men' : 'women'}/${id}.jpg`
}
const getMention({ average = 0 }){
    if (average < 5) return "Nulle"
    if (average < 10) return "Passable"
    if (average < 12) return "Assez Bien"
    if (average < 5) return "Nulle"
    if (average < 5) return "Nulle"
    if (average < 5) return "Nulle"

    return "Execellent"
}

function getColor({ average }) {
    const mention = getMention({ average })
    if (mention = 'Nulle')  return  "#6b7280"
}
export default function StudentCard({ student }) {

    return <>
        <div class="col-lg-4 col-md-6 student-item">
            <div className="student-card p-3">
                <div className="text-center position-relative">
                    <img src={getImage(student)} alt={`${student.firstname} ${student.lastname}`} className="student-avatar mb-3" />
                    <div className="position-absolute top-0 end-0">
                        <div className={`gender-badge gender-${student.gender === ' M' ? 'male' : 'female'}`}><i className={`bi bi-gender-${student.gender === ' M' ? 'male' : 'female'}`}></i></div>
                    </div>
                </div>
                <div className="text-center mb-3">
                    <h4 className="fw-bold mb-0">{`${student.firstname} ${student.lastname}`}</h4>
                    <div className="d-flex justify-content-center gap-3 mt-2">
                        <span className="text-muted small"><i className="bi bi-calendar3"></i>{student.age}</span>
                    </div>
                </div>
                <div className="mb-3">
                    <div className="d-flex justify-content-between align-items-baseline mb-1">
                        <span className="small fw-semibold">Moyenne générale</span>
                        <span className="fw-bold fs-5" style="color: #6b7280">3.2/20</span>
                    </div>
                    <div className="progress progress-custom">
                        <div className="progress-bar" style={{background : getColor(student) , borderRadius : g}}></div>
                    </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
                    <span className="mention-badge mention-nulle"><i className="bi bi-emoji-frown me-1"></i>Nulle</span>
                    <span className="text-muted small"><i className="bi bi-mortarboard"></i> 2005</span>
                </div>
            </div>
        </div>

    </>
}
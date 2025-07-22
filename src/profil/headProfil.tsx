import "../../public/assets/css/profil/headProfil.scss"
import { Link, useLocation } from "react-router-dom"

const HeadProfil = () => {
    const location = useLocation()

    return (
        <>
            <div id="headProfil">
                <div id="contentLink">
                    <Link to={'/profil/12'} className={`lien btnLink ${location.pathname == "/profil" ? "active" : ""}`}>Profil</Link>
                    <Link to={'/profil/edit'} className={`lien btnLink ${location.pathname == "/profil/edit" ? "active" : ""}`}>Edit profil</Link>
                </div>
            </div>
        </>
    )
}

export default HeadProfil
import "../../public/assets/css/profil/pageProfil.scss"
import { Outlet } from "react-router-dom"
import HeadProfil from "./headProfil"

const PageProfil = () => {
    return (
        <>
            <section id="pageProfil">
                <HeadProfil />
                <Outlet />
            </section>
        </>
    )
}

export default PageProfil
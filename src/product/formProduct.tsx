import { Icon } from "@iconify/react"
import "../../public/assets/css/product/addCategorie.scss"

const AddCategorie = () => {
    return (
        <>
            <div className={`modalAddCat`}>
                <div className="overlay"></div>
                <form className="modal">
                    <div id="headModal">
                        <div id="contentTitre">
                            <h5 id="titre">Ajouter Catégorie</h5>
                            <button type="button" className="btnClose">
                                <Icon icon={"solar:close-circle-broken"} className="icone" />
                            </button>
                        </div>
                    </div>
                    <div id="bodyModal">
                        <div id="formGroup">
                            <label htmlFor="">Nom categorie</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <Icon icon={"solar:database-linear"} width={20}/>
                                </span>
                                <input type="text" placeholder="Entrez le nom complet"/>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Description</label>
                            <textarea placeholder="Entrez la description"></textarea>
                        </div>
                    </div>
                    <div id="footModal">
                        <button className="btn btnConfirm">Ajouter</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default AddCategorie
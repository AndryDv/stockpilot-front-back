import "../../public/assets/css/product/cardArticle.scss"
import { Icon } from "@iconify/react/dist/iconify.js"
import { APP_URL, Images } from "../../process.env"
import UserIcone from "../assets/icon/userIcone"
import { setModalDelete } from "../redux/slice/modalSlice"
import { useDispatch } from "react-redux"
import { AppDispatch } from "../redux/store"

type dataType = {
    articles: Articles
}

const CardArticle = ({ articles }: dataType) => {
    const dispatch = useDispatch<AppDispatch>()

    const openModalDelete = (id: number) => {
        dispatch(setModalDelete({
            active: true, 
            id:id,
            message: "Voulez-vous vraiment supprimer cet articles",
            page: "articles"
        }))
    }
    
    return (
        <>
            <div className="cardArticle">
                <div id="contentImage">
                    {
                        articles.images ? (
                            <img src={`${APP_URL}/client/images/${articles.images}`} alt="" />
                        ) : (
                            <img src={`${Images}/default.jpg`} alt="" />
                        )
                    }
                </div>
                <div id="contentArt">
                    <div id="headCard">
                        <div id="nomArt">
                            <h5 id="nom">{articles.nomArticle}</h5>
                            <div id="infosArt">
                                <small id="categorie">
                                    <span id="rond"></span>
                                    <span id="cat">{articles.categories?.nomCat}</span>
                                </small>
                                <span id="ref">A{articles.id}</span>
                            </div>
                        </div>
                    </div>
                    <div id="bodyCard">
                        <div className="infosCat">
                            <span id="contentIcone">
                                <Icon icon={"solar:user-broken"} width={20} height={20} />
                            </span>
                            <span className="text nom">
                                <p id="nbr">{150}</p>
                                <small id="pieces">pièces</small>
                            </span>
                        </div>
                        <div className="infosCat">
                            <span id="contentIcone">
                                <Icon icon={"solar:phone-rounded-broken"} width={20} />
                            </span>
                            <span className="text prix">
                                <span id="max">{`${articles.prix} Ar`}</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CardArticle
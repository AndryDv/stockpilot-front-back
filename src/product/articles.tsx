import { useDispatch } from "react-redux"
import { APP_URL, Images } from "../../process.env"
import "../../public/assets/css/product/articles.scss"
import { Icon } from "@iconify/react"
import { useSelector } from "react-redux"
import { deleteArticle, findAllArticle } from "../redux/asyncThunk/articleThunk"
import { useEffect, useState } from "react"
import { setModalDelete, setModalUpdate } from "../redux/slice/modalSlice"
import { toast } from "react-toastify"
import { AppDispatch, RootState } from "../redux/store"
import PaginationList from "../pagination/paginationList"
import { jwtDecode } from "jwt-decode"

const Articles = () => {
    const dispatch = useDispatch<AppDispatch>()
    const articleState = useSelector((state:RootState) => state.articleStore)
    const modalState = useSelector((state: RootState) => state.modalStore)
    const searchState = useSelector((state:RootState) => state.searchStore)
    const {modalDelete} = modalState
    const {search} = searchState
    const {allArticle, addArticle, removeArticle, majArticle} = articleState

    const dataPerPage = 1
    const [dataPage, setDataPage] = useState<Articles[]>([])
    const [status, setStatus] = useState(false)

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const listeDataArt = allArticle.data.filter(item => item.personne?.id == user.person?.id)

    const listeArticle  = status ? dataPage : listeDataArt.slice(0, dataPerPage)
    const filterArticle = search.dataSearch as Articles
    const listeArt = search.found ? 
    listeDataArt.filter(item => item.nomArticle.toLowerCase().trim() == filterArticle.nomArticle) : listeArticle

    const openModalDelete = (id: number) => {
        dispatch(setModalDelete({
            active: true, 
            id:id,
            message: "Voulez-vous vraiment supprimer cet articles",
            page: "articles"
        }))
    }

    const handleUpdate = (id: number) => {
        const getArt = listeArticle.find(item => item.id == id)

        dispatch(setModalUpdate({
            active: true,
            data: getArt,
            page: "articles"
        }))
    }

    useEffect(() => {
        if(modalDelete.confirm && modalDelete.page == "articles"){
            dispatch(deleteArticle(Number(modalDelete.id)))
        }
    },[modalDelete.confirm, modalDelete.page])

    useEffect(() => {
        if(removeArticle.delete_ok){
            toast.success("Article supprimé avec success")
            dispatch(setModalDelete({...modalDelete, active: false}))
        }
    },[removeArticle.delete_ok])

    useEffect(() => {
        if(allArticle.status == "find" || 
            addArticle.create_ok || 
            removeArticle.delete_ok || 
            majArticle.update_ok){
            dispatch(findAllArticle())
        }
    },[allArticle.status, 
        addArticle.create_ok, 
        removeArticle.delete_ok,
        majArticle.update_ok
    ])

    return (
        <>
        {
            listeArt.length ? (
                listeArt.map(liste =>
                    <div className="cardArticles">
                        <div id="contentImage">
                            {
                                liste.images ? (
                                    <img src={`${APP_URL}/client/images/${liste.images}`} alt="" />
                                ):(
                                    <img src={`${Images}/default.jpg`} alt="" />
                                )
                            }
                        </div>
                        <div id="contentArt">
                            <div id="headCard">
                                <div id="nomArt">
                                    <h5 id="nom">{liste.nomArticle}</h5>
                                    <div id="infosArt">
                                        <small id="categorie">
                                            <span id="rond"></span>
                                            <span id="cat">{liste.categories?.nomCat}</span>
                                        </small>
                                        <span id="ref">A{liste.id}</span>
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
                                        <span id="max">{`${liste.prix} Ar`}</span>
                                    </span>
                                </div>
                            </div>
                            <div id="footCard">
                                <button type="button" className="btn btnAction">
                                    <Icon icon={"solar:widget-add-broken"} className="icone" width={20} />
                                </button>
                                <button type="button" className="btn btnAction" onClick={()=>handleUpdate(liste.id)}>
                                    <Icon icon={"solar:clapperboard-edit-broken"} className="icone" width={20} />
                                </button>
                                <button type="button" className="btn btnAction" onClick={()=>openModalDelete(liste.id)}>
                                    <Icon icon={"solar:trash-bin-minimalistic-broken"} className="icone trash"  width={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                )
            ):
            <div className="aucune">
                <p>Aucune article</p>
            </div>
        }
        {
            listeArt.length ? (
                <PaginationList dataPerPage={dataPerPage} data={allArticle.data} dataActuel={setDataPage} setStatus={setStatus}/>
            ): null
        }
        </>
    )
}

//npm install react-paginate

export default Articles
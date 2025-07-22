import { useDispatch } from "react-redux"
import "../../public/assets/css/product/categorie.scss"
import { Icon } from "@iconify/react"
import { AppDispatch, RootState } from "../redux/store"
import { useSelector } from "react-redux"
import { useEffect } from "react"
import { deleteCat, findAllCat } from "../redux/asyncThunk/categorieThunk"
import { setModalDelete, setModalUpdate } from "../redux/slice/modalSlice"
import { toast } from "react-toastify"
import { setCleanCat } from "../redux/slice/categorieSlice"
import { jwtDecode } from "jwt-decode"

const Categorie = () => {
    const dispatch = useDispatch<AppDispatch>()
    const articleState = useSelector((state:RootState) => state.articleStore)
    const catState = useSelector((state:RootState) => state.categorieStore)
    const modalState = useSelector((state:RootState) => state.modalStore)
    const searchState = useSelector((state:RootState) => state.searchStore)
    
    
    const {modalCreate, modalDelete} = modalState
    const {addArticle} = articleState
    const {search} = searchState
    const {addCat, allCat, loading, removeCat, majCat} = catState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const listeDataCat = allCat.data.filter(item => item.vendeur?.id == user.person?.id)

    const filterCat = search.dataSearch as Categorie
    const listeCat = search.found ? 
    listeDataCat.filter(item => item.nomCat.toLowerCase().trim() == filterCat.nomCat) : listeDataCat

    const handleDelete = (id: number) => {
        dispatch(setModalDelete({
            active: true,
            id: id,
            message: "Voulez-vous vraiment supprimer cet categorie",
            page: "categorie"
        }))
    }

    const handleUpdate = (id: number) => {
        const getCat = listeCat.find(item => item.id == id)
        
        dispatch(setModalUpdate({
            active: true,
            data: getCat as Categorie,
            page: "categorie"
        }))
    }

    useEffect(() => {
        if (modalDelete.confirm && modalDelete.page == "categories") {
            dispatch(deleteCat(Number(modalDelete.id)))
        }

        return () => {
            dispatch(setCleanCat())
        }
    }, [modalDelete.confirm, modalDelete.page])

    useEffect(() => {
        if (removeCat.delete_ok) {
            toast.success("Categorie supprimé avec success")
            dispatch(setModalDelete({ ...modalDelete, active: false }))
        }
    }, [removeCat.delete_ok])

    useEffect(() => {
        if(allCat.status == "find" || removeCat.delete_ok || addCat.create_ok || majCat.update_ok){
            dispatch(findAllCat())
        }
    }, [
        allCat.status, 
        removeCat.delete_ok,
        addCat.create_ok,
        majCat.update_ok
    ])

    //npm install react-spinners

    if(loading){
        return <div id="continerLoading" 
        style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}
        >
            <p>Chargement...</p>
        </div>
    }

    return (
        <>
            {
                listeCat.length ? (
                    listeCat.map(liste => 
                        <div className="cardCategorie" key={liste.id}>
                            <div id="headCard">
                                <div id="nomCat">
                                    <h4 id="nom">{liste.nomCat}</h4>
                                </div>
                            </div>
                            <div id="bodyCard">
                                <div className="infosCat">
                                    <span id="contentIcone">
                                        <Icon icon={"solar:user-broken"} width={20} height={20} />
                                    </span>
                                    <span className="text nom">
                                        <p id="nbr">{liste.articles?.length || 0}</p>
                                        <small id="pieces">articles</small>
                                    </span>
                                </div>
                                <div className="infosCat">
                                    <span id="contentIcone">
                                        <Icon icon={"solar:phone-rounded-broken"} width={20} />
                                    </span>
                                    <span className="text prix">
                                        {/* <span id="min">2500</span>
                                        <span id="vers">à</span> */}
                                        <span id="max">à partie de 2500 Ar</span>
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
                                <button type="button" className="btn btnAction" onClick={()=>handleDelete(liste.id)}>
                                    <Icon icon={"solar:trash-bin-minimalistic-broken"} className="icone trash" width={20} />
                                </button>
                            </div>
                        </div>
                    )
                ):
                <div className="aucune">
                    <p>Aucune categories</p>
                </div>
            }
        </>
    )
}

export default Categorie
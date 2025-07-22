import React, { useEffect } from "react";
import { Icon } from "@iconify/react"
import "../../public/assets/css/commande/commande.scss"
import { useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { useSelector } from "react-redux";
import { setModalCreate, setModalDelete } from "../redux/slice/modalSlice";
import { deleteCommande, findAllCommande } from "../redux/asyncThunk/commandThunk";
import { toast } from "react-toastify";
import { setCleanCommande } from "../redux/slice/commandeSlice";
import { setSearch } from "../redux/slice/searchSlice";
import { jwtDecode } from "jwt-decode";

const Commande = () => {
    const dispatch = useDispatch<AppDispatch>()
    const modalState = useSelector((state:RootState) => state.modalStore)
    const commandeState = useSelector((state:RootState) => state.commandeStore)
    const searchState = useSelector((state:RootState) => state.searchStore)
    const {allCommande, removeCommande, addCommande, majCommande} = commandeState
    const {modalCreate, modalDelete} = modalState
    const {search} = searchState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const listeCommande = allCommande.data.filter(item => item.vendeur?.id == user.person.id)
    const totalCommande = listeCommande.reduce((acc, val) => acc + val.article?.prix, 0)
    const filterCommande = search.data as Commande[]
    const dataFound = search.dataSearch as Commande
    const listeCom = search.found ? listeCommande.filter(item => item.article?.nomArticle.toLowerCase().trim() == dataFound.article?.nomArticle) : listeCommande

    const openModal = () => {
        dispatch(setModalCreate({page: "commande", active: true}))
    }

    const openModalDelete = (id: number) => {
        dispatch(setModalDelete({
            active: true, 
            id:id,
            message: "Voulez-vous vraiment supprimer cet commande",
            page: "commandes"
        }))
    }

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const getData = e.target.value.toLowerCase().trim()
        const searchCom = listeCommande.filter(item => item.article?.nomArticle.toLowerCase().trim().includes(getData))

        if (getData && searchCom.length > 0) {
            dispatch(setSearch({ active: true, data: searchCom as Commande[] }))
        }
        else {
            dispatch(setSearch({ active: false }))
        }
    }

    const foundSearch = (data: any) => {
        dispatch(setSearch({...search, dataSearch:data, active:false, found:true}))
    }


    useEffect(() => {
        if(modalDelete.confirm && modalDelete.page == "commandes"){
            dispatch(deleteCommande(Number(modalDelete.id)))
        }

        return () => {
            dispatch(setCleanCommande())
        }
    },[modalDelete.confirm, modalDelete.page])

    useEffect(() => {
        if(removeCommande.delete_ok){
            toast.success("commande supprimé avec success")
            dispatch(setModalDelete({...modalDelete, active: false}))
        }
    },[removeCommande.delete_ok])

    useEffect(() => {
        if(allCommande.status || 
            addCommande.create_ok || 
            majCommande.update_ok ||
            removeCommande.delete_ok
            ){
            dispatch(findAllCommande())
        }
    },[
        allCommande.status, 
        addCommande.create_ok,
        majCommande.update_ok,
        removeCommande.delete_ok
    ])

    return (
        <>
            <section id="pageCommande">
                <div id="contentStat">
                    <div className="stat">
                        <div id="contentTitre">
                            <h4 id="titre">Nombre du commande</h4>
                        </div>
                        <div id="contentNbr">
                            <h5 id="nbr">{listeCommande.length || 0}</h5>
                        </div>
                    </div>
                    <div className="stat total">
                        <div id="contentTitre">
                            <h4 id="titre">Total du commande</h4>
                        </div>
                        <div id="contentNbr">
                            <h5 id="nbr">{`${totalCommande || 0} Ar`}</h5>
                        </div>
                    </div>
                </div>
                <div id="headCom">
                    <div id="contentTitre">
                        <div id="contentIcone">
                            <Icon icon={"solar:cart-large-4-outline"} width={20}/>
                        </div>
                        <h5 id="titre">Liste Commande</h5>
                    </div>
                    <div id="contentAction">
                    <div id="contentSearch">
                            <div id="contentInput">
                                <div id="contentIcone">
                                    <Icon icon={"fa:search"} width={15} id="iconeSearch"/>
                                </div>
                                <input type="text" placeholder="Recherche..." onInput={handleSearch}/>
                            </div>
                            <div className={`content_search ${search.active ? "active" : ""}`}>
                                {
                                    filterCommande?.length && (
                                        filterCommande.map(data => 
                                            <li className="liste" onClick={()=>foundSearch(data)}>{data.article?.nomArticle}</li>
                                        )
                                    )
                                }
                            </div>
                        </div>
                        <button id="btnAdd" onClick={openModal}>
                            <Icon icon={"solar:cart-plus-outline"} width={20}/>
                        </button>
                    </div>
                </div>
                <div id="tablecontent">
                    <div id="headTable">
                        <h3 id="titre">Liste commande</h3>
                    </div>
                    <table>
                        <thead>
                            <tr>
                                <th>Client</th>
                                <th>Nom produit</th>
                                <th>prix unitaire</th>
                                <th>quantite</th>
                                <th>status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                listeCom.length ? (
                                    listeCom.map(liste => 
                                        <tr key={liste.id}>
                                            <td>{liste.client?.nom}</td>                                
                                            <td>{liste.article?.nomArticle}</td>
                                            <td>{`${liste.article?.prix} Ar`}</td>
                                            <td>{liste.quantite}</td>
                                            <td>payé</td>
                                            <td id="colAction">
                                                <div id="action">
                                                    <button  className="btnAction btnDel" onClick={()=>openModalDelete(liste.id)}>
                                                        <div id="icone">
                                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M12 2.75C11.0215 2.75 10.1871 3.37503 9.87787 4.24993C9.73983 4.64047 9.31134 4.84517 8.9208 4.70713C8.53026 4.56909 8.32557 4.1406 8.46361 3.75007C8.97804 2.29459 10.3661 1.25 12 1.25C13.634 1.25 15.022 2.29459 15.5365 3.75007C15.6745 4.1406 15.4698 4.56909 15.0793 4.70713C14.6887 4.84517 14.2602 4.64047 14.1222 4.24993C13.813 3.37503 12.9785 2.75 12 2.75Z" fill="#fff"/>
                                                                <path d="M2.75 6C2.75 5.58579 3.08579 5.25 3.5 5.25H20.5001C20.9143 5.25 21.2501 5.58579 21.2501 6C21.2501 6.41421 20.9143 6.75 20.5001 6.75H3.5C3.08579 6.75 2.75 6.41421 2.75 6Z" fill="#fff"/>
                                                                <path d="M5.91508 8.45011C5.88753 8.03681 5.53015 7.72411 5.11686 7.75166C4.70356 7.77921 4.39085 8.13659 4.41841 8.54989L4.88186 15.5016C4.96735 16.7844 5.03641 17.8205 5.19838 18.6336C5.36678 19.4789 5.6532 20.185 6.2448 20.7384C6.83639 21.2919 7.55994 21.5307 8.41459 21.6425C9.23663 21.75 10.2751 21.75 11.5607 21.75H12.4395C13.7251 21.75 14.7635 21.75 15.5856 21.6425C16.4402 21.5307 17.1638 21.2919 17.7554 20.7384C18.347 20.185 18.6334 19.4789 18.8018 18.6336C18.9637 17.8205 19.0328 16.7844 19.1183 15.5016L19.5818 8.54989C19.6093 8.13659 19.2966 7.77921 18.8833 7.75166C18.47 7.72411 18.1126 8.03681 18.0851 8.45011L17.6251 15.3492C17.5353 16.6971 17.4712 17.6349 17.3307 18.3405C17.1943 19.025 17.004 19.3873 16.7306 19.6431C16.4572 19.8988 16.083 20.0647 15.391 20.1552C14.6776 20.2485 13.7376 20.25 12.3868 20.25H11.6134C10.2626 20.25 9.32255 20.2485 8.60915 20.1552C7.91715 20.0647 7.54299 19.8988 7.26957 19.6431C6.99616 19.3873 6.80583 19.025 6.66948 18.3405C6.52891 17.6349 6.46488 16.6971 6.37503 15.3492L5.91508 8.45011Z" fill="#fff"/>
                                                                <path d="M9.42546 10.2537C9.83762 10.2125 10.2051 10.5132 10.2464 10.9254L10.7464 15.9254C10.7876 16.3375 10.4869 16.7051 10.0747 16.7463C9.66256 16.7875 9.29502 16.4868 9.25381 16.0746L8.75381 11.0746C8.71259 10.6625 9.0133 10.2949 9.42546 10.2537Z" fill="#fff"/>
                                                                <path d="M15.2464 11.0746C15.2876 10.6625 14.9869 10.2949 14.5747 10.2537C14.1626 10.2125 13.795 10.5132 13.7538 10.9254L13.2538 15.9254C13.2126 16.3375 13.5133 16.7051 13.9255 16.7463C14.3376 16.7875 14.7051 16.4868 14.7464 16.0746L15.2464 11.0746Z" fill="#fff"/>
                                                            </svg>
                                                        </div>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                ):
                                <div className="aucune">
                                    <p id="textAucune">Aucune commande</p>
                                </div>
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    )
}

export default Commande
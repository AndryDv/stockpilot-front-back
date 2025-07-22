import React, { useEffect } from "react"
import "../../public/assets/css/client/client.scss"
import { Icon } from "@iconify/react"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { setModalCreate, setModalDelete, setModalUpdate } from "../redux/slice/modalSlice"
import { deleteClient, findAllClient } from "../redux/asyncThunk/clientThunk"
import { toast } from "react-toastify"
import { setCleanClient } from "../redux/slice/clientSlice"
import { jwtDecode } from "jwt-decode"

const Client = () => {
    const dispatch = useDispatch<AppDispatch>()
    const modalState = useSelector((state:RootState) => state.modalStore)
    const clientState = useSelector((state:RootState) => state.clientStore)
    const {allClient, removeClient, addClient, majClient} = clientState
    const {modalDelete} = modalState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const listeClient = allClient.data.filter(item => item.personne?.id == user.person?.id)

    const openModalDelete = (id: number) => {
        dispatch(setModalDelete({
            active: true, 
            id:id,
            message: "Voulez-vous vraiment supprimer cet client",
            page: "client"
        }))
    }

    const handleUpdate = (id: number) => {
        const getCli = listeClient.find((item) => item.id == id)

        dispatch(setModalUpdate({
            active: true,
            data: getCli,
            page: "client"
        }))
    }

    const openModal = () => {
        dispatch(setModalCreate({page: "client", active: true}))
    }

    useEffect(() => {
        if(modalDelete.confirm && modalDelete.page == "client"){
            dispatch(deleteClient(Number(modalDelete.id)))
        }

        return () => {
            dispatch(setCleanClient())
        }
    },[modalDelete.confirm, modalDelete.page])

    useEffect(() => {
        if(removeClient.delete_ok){
            toast.success("client supprimé avec success")
            dispatch(setModalDelete({...modalDelete, active: false}))
        }
    },[removeClient.delete_ok])

    useEffect(() => {
        if(allClient.status == "find" || addClient.create_ok || removeClient.delete_ok || majClient.update_ok){
            dispatch(findAllClient())
        }
    },[
        allClient.status, 
        addClient.create_ok, 
        removeClient.delete_ok, 
        majClient.update_ok
    ])

    return (
        <>
            <section id="pageClient">
                <div id="headClient">
                    <div id="contentTitre">
                        <div id="contentIcone">
                            <Icon icon={"solar:users-group-rounded-broken"} width={20}/>
                        </div>
                        <h5 id="titre">Liste client</h5>
                    </div>
                    <div id="contentAction">
                        <div id="contentSearch">
                            <div id="contentInput">
                                <div id="contentIcone">
                                    <Icon icon={"fa:search"} width={15} id="iconeSearch"/>
                                </div>
                                <input type="text" placeholder="Recherche..."/>
                            </div>
                        </div>
                        <button id="btnAdd" onClick={openModal}>
                            <Icon icon={"solar:user-plus-broken"} width={20}/>
                            {/* <span id="text">Ajouter client</span> */}
                        </button>
                    </div>
                </div>
                <div id="bodyClient">
                    {
                        listeClient.length ? (
                            listeClient.map(liste => 
                                <div className="cardClient" key={liste.id}>
                                    <div id="bodyCard">
                                        <div className="infosPerso">
                                            <span id="contentIcone">
                                                <Icon icon={"solar:user-circle-broken"} width={20}/>
                                            </span>
                                            <span className="text nom">{liste.nom}</span>
                                        </div>
                                        <div className="infosPerso">
                                            <span id="contentIcone">
                                                <Icon icon={"solar:phone-rounded-broken"} width={20} />
                                            </span>
                                            <span className="text">{liste.contact}</span>
                                        </div>
                                        <div className="infosPerso">
                                            <span id="contentIcone">
                                                <Icon icon={"solar:map-point-linear"} width={20}/>
                                            </span>
                                            <span className="text">{liste.adresse}</span>
                                        </div>
                                    </div>
                                    <div id="footCard">
                                        <button type="button" className="btn btnAction" onClick={()=>handleUpdate(liste.id)}>
                                            <Icon icon={"fa:edit"} className="icone" width={20}/>
                                        </button>
                                        <button type="button" className="btn btnAction" onClick={()=>openModalDelete(liste.id)}>
                                            <Icon icon={"solar:trash-bin-minimalistic-broken"} className="icone trash" width={20}/>
                                        </button>
                                    </div>
                                </div>
                            )
                        ):
                        <div className="aucune">
                            <p id="textAucune">Aucune clien trouvé</p>
                        </div>
                    }
                </div>
            </section>
        </>
    )
}

export default Client
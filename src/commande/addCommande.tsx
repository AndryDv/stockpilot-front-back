import React, { useEffect, useRef, useState } from "react"
import "../../public/assets/css/commande/addCommande.scss"
import { Icon } from "@iconify/react"
import { useDispatch } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { useSelector } from "react-redux"
import { setModalCreate } from "../redux/slice/modalSlice"
import ArticleIcon from "../assets/icon/articleIcon"
import QuantityIcon from "../assets/icon/quantityIcon"
import { FieldValues, useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { findAllClient } from "../redux/asyncThunk/clientThunk"
import { jwtDecode } from "jwt-decode"
import { findAllArticle } from "../redux/asyncThunk/articleThunk"
import { createCommande } from "../redux/asyncThunk/commandThunk"
import { setCleanCommande } from "../redux/slice/commandeSlice"

const AddCommande = () => {
    const dispatch = useDispatch<AppDispatch>()
    const modalState = useSelector((state:RootState) => state.modalStore)
    const commandeState = useSelector((state:RootState) => state.commandeStore)
    const clientState = useSelector((state:RootState) => state.clientStore)
    const articleState = useSelector((state:RootState) => state.articleStore)
    const {allClient, removeClient, addClient, majClient} = clientState
    const {allArticle, addArticle, removeArticle, majArticle} = articleState
    const {addCommande} = commandeState 
    const {modalCreate} = modalState

    const [idCli, setIdCli] = useState<number | string>("")
    const [idArt, setIdArt] = useState<number | string>("")

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData


    const Client = allClient.data.filter(item => item.personne.id == user.person?.id)
    const Article = allArticle.data.filter(item => item.personne.id == user.person?.id)

    const listeClient = Array.from([...new Set(Client.map(item => item.nom))])
    .map(nom => Client.find(item => item.nom == nom))

    const listeArticle = Array.from([...new Set(Article.map(item => item.nomArticle))])
    .map(nom => Article.find(item => item.nomArticle == nom))

    const {handleSubmit, register, watch, reset, setValue, formState: {errors}} = useForm()

    const quantite = watch("quantite")
    const inputVide = !quantite 

    const onSubmit = (data: FieldValues) => {
        const formData = new FormData()
        const findCat = listeArticle.find(item => item?.id == idArt)

        formData.append("client", `${Number(idCli || listeClient[0]?.id)}`)
        formData.append("article", `${Number(idArt || listeArticle[0]?.id)}`)
        formData.append("quantite", data.quantite)
        formData.append("categorie", `${findCat?.categories?.id || listeArticle[0]?.categories?.id}`)
        formData.append("vendeur", `${user.person?.id}`)

        dispatch(createCommande(formData))
    }

    const handleSelectCli = (e: any) => {
        setIdCli(e.target.value)
    }

    const handleSelectArt = (e: any) => {
        setIdArt(e.target.value)
    }

    const closeModal = () => {
        dispatch(setModalCreate({...modalCreate, active: false}))
    }

    useEffect(() => {
        if(addCommande.create_ok){
            closeModal()
            toast.success("commande inseré avec success")
        }

        return () => {
            dispatch(setCleanCommande())
        }
    },[addCommande.create_ok])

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
            <div className={`modalAddCom ${modalCreate.active && modalCreate.page == "commande" ? "active" : ""}`}>
                <div className="overlay"></div>
                <form className="modal" onSubmit={handleSubmit(onSubmit)}>
                    <div id="headModal">
                        <div id="contentTitre">
                            <h5 id="titre">Ajouter commande</h5>
                            <button type="button" className="btnClose" onClick={closeModal}>
                                <Icon icon={"solar:close-circle-broken"} className="icone" />
                            </button>
                        </div>
                    </div>
                    <div id="bodyModal">
                        <div id="formGroup">
                            <label htmlFor="">Client</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <Icon icon={"solar:user-circle-broken"} width={20}/>
                                </span>
                                <select id="" value={idCli} onChange={handleSelectCli} >
                                    {
                                        listeClient.length ? (
                                            listeClient.map(liste =>
                                                <option value={liste?.id} key={liste?.id}>{liste?.nom}</option>
                                            )
                                        ) :
                                            <div className="aucune">
                                                <p>Aucune categorie</p>
                                            </div>
                                    }
                                </select>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Article</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <ArticleIcon width={20}  />
                                </span>
                                <select id="" value={idArt} onChange={handleSelectArt} >
                                    {
                                        listeArticle.length ? (
                                            listeArticle.map(liste =>
                                                <option value={liste?.id} key={liste?.id}>{liste?.nomArticle}</option>
                                            )
                                        ) :
                                            <div className="aucune">
                                                <p>Aucune categorie</p>
                                            </div>
                                    }
                                </select>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Quantite</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <QuantityIcon width={20}/>
                                </span>
                                <input type="text" placeholder="Entrez le montant" {...register("quantite")}/>
                            </div>
                        </div>
                    </div>
                    <div id="footModal">
                        <button disabled={inputVide} className="btn btnConfirm">Ajouter</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default AddCommande
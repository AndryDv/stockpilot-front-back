import React, { useEffect } from "react"
import { Icon } from "@iconify/react"
import ReactDOM from "react-dom"
import "../../public/assets/css/product/addCategorie.scss"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { FieldValues, useForm } from "react-hook-form"
import { jwtDecode } from "jwt-decode"
import { createCat, updateCat } from "../redux/asyncThunk/categorieThunk"
import { toast } from "react-toastify"
import { setModalCreate, setModalUpdate } from "../redux/slice/modalSlice"
import { setCleanCat } from "../redux/slice/categorieSlice"
import { useLocation } from "react-router-dom"

const AddCategorie = () => {
    const dispatch = useDispatch<AppDispatch>()
    const articleState = useSelector((state:RootState) => state.articleStore)
    const catState = useSelector((state:RootState) => state.categorieStore)
    const modalState = useSelector((state:RootState) => state.modalStore)
    const {modalCreate, modalUpdate} = modalState
    const {addArticle} = articleState
    const {addCat, majCat} = catState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode<userData | null>(token)
    const user = userData as userData
    const location = useLocation()

    const {handleSubmit, register, reset, setValue, formState: {errors}} = useForm()

    const onSubmit = (data: FieldValues) => {
        const formData = new FormData()

        formData.append("nomCat", data.nom)
        formData.append("description", data.description)
        formData.append("vendeur", `${user?.person.id}`)

        if(modalCreate.active) dispatch(createCat(formData))
        if(modalUpdate.active) dispatch(updateCat({id: modalUpdate.data.id, data:formData}))
    }

    const closeModal = () => {
        dispatch(setModalCreate({active: false}))
        dispatch(setModalUpdate({...modalUpdate, active: false}))
    }

    useEffect(() => {
        if(modalCreate.active){
            reset()
        }
    },[modalCreate.active])

    useEffect(() => {
        if(modalUpdate.active && modalUpdate.page == "categorie"){
            setValue("nom", modalUpdate.data.nomCat)
            setValue("description", modalUpdate.data.description)
        }
    },[modalUpdate.active, modalUpdate.page])

    useEffect(() => {
        if(addCat.create_ok){
            toast.success("categorie inserer avec success")
            closeModal();
        }

        if(majCat.update_ok){
            toast.success("categorie modifier avec success")
            closeModal();
        }

        return () => {
            dispatch(setCleanCat())
        }
    },[addCat.create_ok, majCat.update_ok])

    return (
        <>
            <div className={`modalAddCat 
                ${modalCreate.active && modalCreate.page == "categorie" 
                || modalUpdate.active && modalUpdate.page == "categorie" ? "active" : ""}`}>
                <div className="overlay"></div>
                <form className="modal" onSubmit={handleSubmit(onSubmit)}>
                    <div id="headModal">
                        <div id="contentTitre">
                            <h5 id="titre">Ajouter Catégorie</h5>
                            <button type="button" className="btnClose" onClick={closeModal}>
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
                                <input type="text" placeholder="Entrez le nom complet" {...register("nom")}/>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Description</label>
                            <textarea placeholder="Entrez la description" {...register("description")}></textarea>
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
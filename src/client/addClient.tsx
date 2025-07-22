import React, { useEffect } from "react"
import "../../public/assets/css/client/addClient.scss"
import { Icon } from "@iconify/react"
import { useDispatch } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { useSelector } from "react-redux"
import { setModalCreate, setModalUpdate } from "../redux/slice/modalSlice"
import { FieldValues, useForm } from "react-hook-form"
import { jwtDecode } from "jwt-decode"
import { createClient, updateClient } from "../redux/asyncThunk/clientThunk"
import { setCleanClient } from "../redux/slice/clientSlice"
import { toast } from "react-toastify"

const AddClient = () => {
    const dispatch = useDispatch<AppDispatch>()
    const modalState = useSelector((state:RootState) => state.modalStore)
    const clientState = useSelector((state:RootState) => state.clientStore)
    const {modalCreate, modalUpdate} = modalState
    const {addClient, majClient} = clientState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const {handleSubmit, register, reset, setValue, watch, formState: {errors}} = useForm()

    const nom = watch("nom")
    const contact = watch("contact")
    const adresse = watch("adresse")

    const inputVide = !nom || !contact || !adresse

    const onSubmit = (data: FieldValues) => {
        const formData = new FormData()

        formData.append("nom", data.nom)
        formData.append("adresse", data.adresse)
        formData.append("contact", data.contact)
        formData.append("personne", `${user.person?.id}`)

       if(modalCreate.active) dispatch(createClient(formData))
       if(modalUpdate.active) dispatch(updateClient({id: modalUpdate.data.id, data: formData}))
    }
    
    const closeModal = () => {
        dispatch(setModalCreate({...modalCreate, active: false}))
        dispatch(setModalUpdate({...modalUpdate, active: false}))
    }

    useEffect(() => {
        if (modalUpdate.active && modalUpdate.page == "client") {
            const getData = modalUpdate.data as Client
            setValue("nom", getData.nom)
            setValue("contact", getData.contact)
            setValue("adresse", getData.adresse)
        }
    }, [modalUpdate.active, modalUpdate.page])

    useEffect(() => {
        if(addClient.create_ok){
            closeModal()
            toast.success("client inseré avec success")
        }

        if(majClient.update_ok){
            closeModal()
            toast.success("client mis à jour avec success")
        }

        return () => {
            dispatch(setCleanClient())
        }
    },[addClient.create_ok, majClient.update_ok])

    return (
        <>
            <div className={`modalAddClient ${modalCreate.active && modalCreate.page == "client" 
            || modalUpdate.active && modalUpdate.page == "client" ? "active"  : ""}`}>
                <div className="overlay"></div>
                <form className="modal" onSubmit={handleSubmit(onSubmit)}>
                    <div id="headModal">
                        <div id="contentTitre">
                            <h5 id="titre">Ajouter client</h5>
                            <button type="button" className="btnClose" onClick={closeModal}>
                                <Icon icon={"solar:close-circle-broken"} className="icone" />
                            </button>
                        </div>
                    </div>
                    <div id="bodyModal">
                        <div id="formGroup">
                            <label htmlFor="">Nom complet</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <Icon icon={"solar:user-circle-broken"} width={20}/>
                                </span>
                                <input type="text" placeholder="Entrez le nom complet" {...register("nom")}/>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Contact</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <Icon icon={"solar:phone-rounded-broken"} width={20} />
                                </span>
                                <input type="text" placeholder="Entrez le numero téléphone" {...register("contact")}/>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Adresse</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <Icon icon={"solar:map-point-linear"} className="icone" width={20}/>
                                </span>
                                <input type="text" placeholder="Entrez le montant" {...register("adresse")}/>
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

export default AddClient
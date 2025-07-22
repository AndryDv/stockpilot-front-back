import React, { useEffect, useRef, useState } from "react"
import { Icon } from "@iconify/react"
import "../../public/assets/css/product/addArticles.scss"
import { Images } from "../../process.env"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { setAddArticle, setCleanArticle } from "../redux/slice/articleSlice"
import { AppDispatch, RootState } from "../redux/store"
import { setModalCreate, setModalUpdate } from "../redux/slice/modalSlice"
import { FieldValues, useForm } from "react-hook-form"
import { findAllCat } from "../redux/asyncThunk/categorieThunk"
import { jwtDecode } from "jwt-decode"
import { createArticle, updateArticle } from "../redux/asyncThunk/articleThunk"
import { toast } from "react-toastify"

const AddArticles = () => {
    const dispatch = useDispatch<AppDispatch>()
    const articleState = useSelector((state:RootState) => state.articleStore)
    const modalState = useSelector((state:RootState) => state.modalStore)
    const catState = useSelector((state:RootState) => state.categorieStore)
    const {modalCreate, modalUpdate} = modalState
    const {addArticle, loading, majArticle} = articleState
    const {addCat, allCat} = catState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode<userData | null>(token)
    const user = userData as userData

    const [idCat, setIdCat] = useState<number | string>("")

    const inputFile = useRef<HTMLInputElement>(null)
    const img = useRef<HTMLImageElement>(null)

    const listeCat = allCat.data.filter(item => item.vendeur?.id == user.person?.id)

    const {handleSubmit, register, watch, setValue, reset, formState: {errors}} = useForm()

    const handleSelect = (e: any) => {
        setIdCat(e.target.value)
    }

    const importFile = () => {
        if(inputFile.current){
            inputFile.current.click()
        }
    }

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const getFile = e.target.files?.[0]
        if(getFile){
            if(img.current) img.current.src = URL.createObjectURL(getFile)
        }
    }

    const nomArt = watch("nomArt")
    const prix = watch("prix")
    const quantite = watch("quantite")
    const description = watch("description")

    const inputValide = !nomArt || !prix || !quantite || !description

    const onSubmit = (data: FieldValues) => {
        const formData = new FormData()

        formData.append("nomArticle", data.nomArt)
        formData.append("prix", data.prix)
        formData.append("quantite", data.quantite)
        formData.append("description", data.description)
        formData.append("categories", `${idCat || listeCat[0].id}`)
        formData.append("personne", `${user.person?.id}`)

        if (inputFile.current && inputFile.current.files && inputFile.current.files[0]) {
            formData.append("images", inputFile.current.files[0])
        }

        if (modalCreate.active && modalCreate.page == "articles") dispatch(createArticle(formData))
        if (modalUpdate.active && modalUpdate.page == "articles") dispatch(updateArticle({ id: modalUpdate.data.id, data: formData }))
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
        if (modalUpdate.active && modalUpdate.page == "articles") {
            const getData = modalUpdate.data as Articles
            setValue("nomArt", getData.nomArticle)
            setValue("description", getData.description)
            setValue("prix", getData.prix)
            setValue("quantite", getData.quantite)

            if(!idCat){
                setIdCat(getData.categories?.id)
            }
        }
    }, [modalUpdate.active, modalUpdate.page])

    useEffect(() => {
        if(addArticle.create_ok){
            toast.success("articles inserer avec success")
            closeModal()
        }

        if (majArticle.update_ok) {
            toast.success("articles modifier avec success")
            closeModal();
        }
    
        return () => {
            dispatch(setCleanArticle())
        }
    },[addArticle.create_ok, majArticle.update_ok])

    useEffect(() => {
        if(allCat.status == "find"){
            dispatch(findAllCat())
        }
    }, [allCat.status])

    return (
        <>
            <div className={`modalAddArt ${modalCreate.active && modalCreate.page  == "articles" 
                || modalUpdate.active && modalUpdate.page == "articles" ? "active" : ""}`}>
                <div className="overlay"></div>
                <form className="modal" onSubmit={handleSubmit(onSubmit)}>
                    <div id="headModal">
                        <div id="contentTitre">
                            <h5 id="titre">Ajouter Articles</h5>
                            <button type="button" className="btnClose" onClick={closeModal}>
                                <Icon icon={"solar:close-circle-broken"} className="icone" />
                            </button>
                        </div>
                    </div>
                    <div id="bodyModal">
                        <div id="contentLeft">
                            <div id="formGroup">
                                <label htmlFor="">Categorie</label>
                                <div id="contentInput">
                                    <span id="contentIcone">
                                        <Icon icon={"solar:database-linear"} width={20}/>
                                    </span>
                                    <select id="" value={idCat} onChange={handleSelect} >
                                        {
                                            listeCat.length ? (
                                                listeCat.map(liste => 
                                                    <option value={liste.id} key={liste.id}>{liste.nomCat}</option>
                                                )
                                            ):
                                            <div className="aucune">
                                                <p>Aucune categorie</p>
                                            </div>
                                        }
                                    </select>
                                    {/* <input type="text" placeholder="Entrez le nom du categorie"/> */}
                                </div>
                            </div>
                            <div id="formGroup">
                                <label htmlFor="">Article</label>
                                <div id="contentInput">
                                    <span id="contentIcone">
                                        <Icon icon={"solar:database-linear"} width={20}/>
                                    </span>
                                    <input type="text" placeholder="Entrez le nom d'article" {...register("nomArt")}/>
                                </div>
                            </div>
                            <div id="formGroup">
                                <label htmlFor="">Prix unitaire</label>
                                <div id="contentInput">
                                    <span id="contentIcone">
                                        <Icon icon={"solar:tag-price-linear"} width={20}/>
                                    </span>
                                    <input type="text" placeholder="Entrez le prix unitaire" {...register("prix")}/>
                                </div>
                            </div>
                            <div id="formGroup">
                                <label htmlFor="">Quantité</label>
                                <div id="contentInput">
                                    <span id="contentIcone">
                                        <Icon icon={"solar:database-linear"} width={20}/>
                                    </span>
                                    <input type="text" placeholder="Entrez la quantité" {...register("quantite")}/>
                                </div>
                            </div>
                        </div>
                        <div id="contentRight">
                            <div id="contentImage">
                                <div id="image">
                                    <img src={`${Images}/image2.jpg`} alt="" ref={img}/>
                                </div>
                                <button type="button" id="btnImport" onClick={importFile}>
                                    <Icon icon={"solar:download-minimalistic-broken"} className="icone"/>
                                </button>
                                <input type="file" onChange={handleFile} style={{ display: "none" }} ref={inputFile}/>
                            </div>
                            <div id="formGroup">
                                <label htmlFor="">Description</label>
                                <textarea placeholder="Entrez la description" {...register("description")}></textarea>
                            </div>
                        </div>
                    </div>
                    <div id="footModal">
                        <button disabled={inputValide} className="btn btnConfirm">
                            {loading ? 'chargement...' : "Ajouter"}
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default AddArticles
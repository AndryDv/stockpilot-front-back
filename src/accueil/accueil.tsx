import React, { useEffect } from "react"
import "../../public/assets/css/accueil/accueil.scss"
import ContentStat from "./contentStat"
import DernierCom from "./dernierCom"
import ArticleDispo from "./articleDispo"
import { useDispatch } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { useSelector } from "react-redux"
import { findAllClient } from "../redux/asyncThunk/clientThunk"
import { findAllCommande } from "../redux/asyncThunk/commandThunk"
import { findAllArticle } from "../redux/asyncThunk/articleThunk"
import { jwtDecode } from "jwt-decode"

const Accueil = () => {
    const dispatch = useDispatch<AppDispatch>()
    const commandeState = useSelector((state:RootState) => state.commandeStore)
    const clientState = useSelector((state:RootState) => state.clientStore)
    const articleState = useSelector((state:RootState) => state.articleStore)
    const {allArticle, addArticle, removeArticle, majArticle} = articleState
    const {allClient, removeClient, addClient, majClient} = clientState
    const {allCommande, removeCommande, addCommande, majCommande} = commandeState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const listeCommande = allCommande.data.filter(item => item.vendeur?.id == user.person?.id)
    const listeClient = allClient.data.filter(item => item.personne?.id == user.person?.id)
    const listeArticle = allArticle.data.filter(item => item.personne?.id == user.person?.id)
    const totalCommande = listeCommande.reduce((acc, val) => acc + val.article?.prix, 0)

    const dernierCom = listeCommande.slice(0, 5).reverse()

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
            <section id="homePage">
                <ContentStat 
                    nbClient={listeClient.length || 0} 
                    nbCommande={listeCommande.length || 0} 
                    totalCom = {totalCommande}
                />
                <ArticleDispo listeArticles={listeArticle} />
                <DernierCom dernierCom={dernierCom} />
            </section>
        </>
    )
}

export default Accueil
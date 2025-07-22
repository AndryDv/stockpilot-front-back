import React, { ChangeEvent, useEffect } from "react"
import { Icon } from "@iconify/react"
import "../../public/assets/css/product/produit.scss"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"
import { useDispatch } from "react-redux"
import { setAddArticle } from "../redux/slice/articleSlice"
import { useSelector } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { setModalCreate } from "../redux/slice/modalSlice"
import { setSearch } from "../redux/slice/searchSlice"
import { deleteCat, findAllCat } from "../redux/asyncThunk/categorieThunk"
import { findAllArticle } from "../redux/asyncThunk/articleThunk"

const Produit = () => {
    const articleState = useSelector((state:RootState) => state.articleStore)
    const modalState = useSelector((state:RootState) => state.modalStore)
    const searchState = useSelector((state:RootState) => state.searchStore)
    const catState = useSelector((state:RootState) => state.categorieStore)
    
    const {allArticle, addArticle, removeArticle, majArticle} = articleState
    const {modalCreate} = modalState
    const {addCat, allCat, loading, removeCat, majCat} = catState
    const {search} = searchState
    const dispatch = useDispatch<AppDispatch>()
    const location = useLocation()

    const listeCat = allCat.data
    const listeArticle = allArticle.data
    const entity = location.pathname.split("/")[2]
    const filterCat = search.entity == "categories" ? search.data as Categorie[] : (search.entity == "articles" ? search.data as Categorie[] : null)
    const filterArt = search.data as Articles[]

    console.log(filterArt)

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const getData = e.target.value.toLowerCase().trim()
        // const entity = location.pathname.includes("articles")

        if(entity.toLowerCase().trim() == "categories"){
            const searchCat = listeCat.filter(item => item.nomCat.toLowerCase().trim().includes(getData))

            if(getData  && searchCat.length > 0){
                dispatch(setSearch({active: true, data:searchCat as Categorie[], entity: "categories"}))
            }
            else{
                dispatch(setSearch({active: false}))
            }
        }

        if(entity.toLowerCase().trim() == "articles"){
            const searchArt = listeArticle.filter(item => item.nomArticle.toLowerCase().trim().includes(getData))

            if(getData  && searchArt.length > 0){
                dispatch(setSearch({active: true, data:searchArt as Articles[], entity: "articles"}))
            }
            else{
                dispatch(setSearch({active: false}))
            }
        }
    }

    const foundSearch = (data: any) => {
        dispatch(setSearch({...search, dataSearch:data, active:false, found:true}))
    }

    const openModal = () => {
        if(location.pathname == "/product/categories" || location.pathname == "/product"){
            dispatch(setModalCreate({page: "categorie", active: true}))
            return
        }

        if(location.pathname == "/product/articles"){
            dispatch(setModalCreate({page: "articles", active: true}))
            return
        }
    }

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
            if(allCat.status == "find" || removeCat.delete_ok || addCat.create_ok || majCat.update_ok){
                dispatch(findAllCat())
            }
        }, [
            allCat.status, 
            removeCat.delete_ok,
            addCat.create_ok,
            majCat.update_ok
        ])

    return (
        <>
            <section id="pageProduit">
                <div id="headProduit">
                    <div id="contentLink">
                        <NavLink to={'categories'} className="lien btnLink">Categorie</NavLink>
                        <NavLink to={'articles'} className="lien btnLink">Articles</NavLink>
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
                                    filterCat?.length ? (
                                        filterCat.map(data => 
                                            <li className="liste" onClick={()=>foundSearch(data)}>{data.nomCat || data.nomArticle}</li>
                                        )
                                    ):null
                                }
                            </div>
                        </div>
                        <button id="btnAdd" onClick={openModal}>
                            <Icon icon={"solar:user-plus-broken"} width={20}/>
                            {/* <span id="text">Ajouter client</span> */}
                        </button>
                    </div>
                </div>
                <div id="bodyProduit">
                    <Outlet />
                </div>
            </section>
        </>
    )
}

export default Produit
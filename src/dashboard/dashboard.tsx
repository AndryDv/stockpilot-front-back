import React from "react";
import "../../public/assets/css/dashboard/dashboard.scss"
import { Link, Outlet, Route, Routes } from 'react-router-dom';
import Navigation from "./Navigation";
import Header from "../Header/Header";
import Redirection from "../redirection/Redirection";
import Profil from "../profil/profil";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { findAllProd } from "../redux/asyncThunk/productThunk";
import AddClient from "../client/addClient";
import AddArticles from "../product/addArticles";
import AddCategorie from "../product/addCategorie";
import ModalDelete from "../modal/modalDelete";
import EditCompte from "../profil/editCompte";
import AddCommande from "../commande/addCommande";

const Dashboard = () => {
    const dispatch = useDispatch()

    return (
        <>
            <AddClient />
            <AddCategorie />
            <AddArticles />
            <ModalDelete />
            <EditCompte />
            <AddCommande />
            <div id="dashboard">
                <div id="logo">
                    <div className="appLogo"></div>
                    <div className="contentTitre">
                        <h2 id="titre">StockPilot</h2>
                    </div>
                </div>
               <Navigation />
            </div>
            <main>
                <Header />
                <Outlet />
            </main>
        </>
    )
}

export default Dashboard
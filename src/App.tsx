import React from 'react'
import { useState } from 'react'
// import { Route, Router, Routes } from 'react-router-dom'
import Dashboard from './dashboard/dashboard'
import Accueil from './accueil/accueil'
import Profil from './profil/profil'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"
import Client from './client/client'
import Produit from './product/produit'
import Categorie from './product/categorie'
import Articles from './product/articles'
import Commande from './commande/commande'
import NotFound from './error/notFound'
import { Route, Routes } from 'react-router-dom'
import AuthProvider from "react-auth-kit/AuthProvider"
import createStore from 'react-auth-kit/createStore'
import Login from './Auth/login'
import Register from './Auth/register'
import { PrivateRoute } from './routes/privateRoute'
import PageProfil from './profil/pageProfil'
import EditProfil from './profil/editProfil'

//npm i react-auth-kit@3.1.2

function App() {

  const storeAuth = createStore({
    authName: "_auth",
    authType: "localstorage"
  })

  return (
    <>
    <AuthProvider store={storeAuth}>
      <ToastContainer />
        <Routes>
          <Route element={<PrivateRoute/>}>
            <Route path="/" element={<Dashboard />} >
              <Route path="/" element={<Accueil />}/>
              <Route path="accueil" element={<Accueil />}/>
              <Route path="profil" element={<PageProfil />}>
                <Route path=':id' element={<Profil />}/>
                <Route path='edit' element={<EditProfil />} />
              </Route>
              <Route path="/client" element={<Client />} />

              <Route path='/product/' element={<Produit />} >
                <Route path="" element={<Categorie />}/>
                <Route path="categories" element={<Categorie />}/>
                <Route path="articles" element={<Articles />}/>
              </Route>
              <Route path="/commande" element={<Commande />}/>
            </Route>
          </Route>

          <Route path='*' element={<NotFound />}/>
          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
        </Routes>
    </AuthProvider>
    </>
  )
}

export default App



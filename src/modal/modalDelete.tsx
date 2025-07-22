import React from "react"
import { useDispatch } from "react-redux"
import "../../public/assets/css/modal/modalDelete.scss"
import { useSelector } from "react-redux"
import { setModalDelete } from "../redux/slice/modalSlice"
import { AppDispatch, RootState } from "../redux/store"
import { Trash } from "../assets/icon/trash"

const ModalDelete = () => {
    const dispatch = useDispatch<AppDispatch>()
    const modalState = useSelector((state:RootState) => state.modalStore)
    const {modalDelete} = modalState

    const closeModal = () => {
        dispatch(setModalDelete({...modalDelete, active: false}))
    }

    const confirmDelete = () => {
        dispatch(setModalDelete({...modalDelete, confirm:true}))
    }

    return (
        <>
            <div className={`modalDelete ${modalDelete.active ? "active" : ""}`}>
                <div className="overlay"></div>
                <div className="modal">
                    <div id="headDel">
                        <h4 id="titre">Suppression</h4>
                    </div>
                    <div id="bodyDel">
                        <div id="IconeDelete">
                            <Trash className="icone"/>
                        </div>
                        <div id="contentMessage">
                            <p id="message">{modalDelete.message}</p>
                        </div>
                    </div>
                    <div id="footDel">
                        <button type="button" className="btn btnAnn" onClick={closeModal}>close</button>
                        <button type="button" className="btn btnDel" onClick={confirmDelete}>confirmer</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ModalDelete
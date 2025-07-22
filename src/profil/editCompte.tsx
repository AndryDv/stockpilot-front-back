import "../../public/assets/css/profil/editCompte.scss"
import { Icon } from "@iconify/react/dist/iconify.js"
import { FieldValues, useForm } from "react-hook-form"
import EmailIcone from "../assets/icon/email"
import PasswordIcon from "../assets/icon/passwordIcon"
import { useDispatch } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { useSelector } from "react-redux"
import { setModalEditCompte } from "../redux/slice/modalSlice"
import { useEffect } from "react"
import { updateUser } from "../redux/asyncThunk/authThunk"
import { jwtDecode } from "jwt-decode"
import { toast } from "react-toastify"
import { setCleanAuth } from "../redux/slice/authSlice"

const EditCompte = () => {
    const dispatch = useDispatch<AppDispatch>()
    const modalState = useSelector((state:RootState) => state.modalStore)
    const userState = useSelector((state:RootState) => state.authStore)
    const {oneUser, majUser} = userState
    const {modalEditCompte} = modalState

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const {handleSubmit, register, reset, setValue, formState: {errors}} = useForm()

    const onSubmit = (data: FieldValues) => {
        const formData = new FormData()

        formData.append("email", data.email)
        formData.append("password", data.password)
        formData.append("newPassword", data.newPassword)
        formData.append("passwordConfirm", data.confirmPassword)

        dispatch(updateUser({id: user?.id, data: formData}))
    }

    const closeModal = () => {
        dispatch(setModalEditCompte({...modalEditCompte, active:false}))
    }

    useEffect(() => {
        if(modalEditCompte.active){
            setValue("email", oneUser.data.email)
        }
    },[modalEditCompte.active])

    useEffect(() => {
        if(majUser.update_ok){
            closeModal()
            toast.success("votre compte est modifé avec success")
        }

        return () => {
            dispatch(setCleanAuth())
        }
    },[majUser.update_ok])

    return (
        <>
            <div className={`modalEditCompte ${modalEditCompte.active ? "active" : ""}`}>
                <div className="overlay"></div>
                <form className="modal" onSubmit={handleSubmit(onSubmit)}>
                    <div id="headModal">
                        <div id="contentTitre">
                            <h5 id="titre">Modifier compte</h5>
                            <button type="button" className="btnClose" onClick={closeModal}>
                                <Icon icon={"solar:close-circle-broken"} className="icone" />
                            </button>
                        </div>
                    </div>
                    <div id="bodyModal">
                        <div id="formGroup">
                            <label htmlFor="">Email</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <EmailIcone />
                                </span>
                                <input type="text" placeholder="Entrez votre email" {...register("email")}/>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Mot de passe actuel</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <PasswordIcon />
                                </span>
                                <input type="password" placeholder="Entrez votre mot de passe actuel" {...register("password")}/>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Nouveau mot de passe</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <PasswordIcon />
                                </span>
                                <input type="password" placeholder="Votre nouveau mot de passe" {...register("newPassword")}/>
                            </div>
                        </div>
                        <div id="formGroup">
                            <label htmlFor="">Confirmation mot de passe</label>
                            <div id="contentInput">
                                <span id="contentIcone">
                                    <PasswordIcon />
                                </span>
                                <input type="password" placeholder="Confirmation nouveau mot de passe" {...register("confirmPassword")}/>
                            </div>
                        </div>
                    </div>
                    <div id="footModal">
                        <button className="btn btnConfirm">Mettre à jour</button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default EditCompte
import "../../public/assets/css/profil/editProfil.scss"
import { APP_URL, Images } from "../../process.env"
import { useDispatch } from "react-redux"
import { AppDispatch, RootState } from "../redux/store"
import { useSelector } from "react-redux"
import { setModalEditCompte } from "../redux/slice/modalSlice"
import { FieldValues, useForm } from "react-hook-form"
import { useEffect, useRef } from "react"
import { findOnePerson, updatePerson } from "../redux/asyncThunk/personThunk"
import { jwtDecode } from "jwt-decode"
import { toast } from "react-toastify"
import { setCleanPerson } from "../redux/slice/personSlice"

const EditProfil = () => {
    const dispatch = useDispatch<AppDispatch>()
    const modalState = useSelector((state:RootState) => state.modalStore)
    const personState = useSelector((state:RootState) => state.personStore)
    const {majPerson, onePerson, loading} = personState

    const {modalEditCompte} = modalState
    const person = onePerson.data

    const inputFile = useRef<HTMLInputElement>(null)
    const img = useRef<HTMLImageElement>(null)

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    const handleImport = () => {
        if(inputFile.current){
            inputFile.current.click();
        }
    }

    const getFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]

        if(file){
            if(img.current) img.current.src = URL.createObjectURL(file)
        }
    }

    const {handleSubmit, register, watch, reset, setValue, formState: {errors}} = useForm()

    const nom = watch("nom")
    const prenom = watch("nom")
    const adresse = watch("nom")
    const contact = watch("contact")
    const biographie = watch("biographie")

    const inpuVide = !nom || !prenom || !adresse || !contact || !biographie
    
    const onSubmit = (data: FieldValues) => {
        const formData = new FormData()

        formData.append("nom", data.nom)
        formData.append("prenom", data.prenom)
        formData.append("adresse", data.adresse)
        formData.append("contact", data.contact)
        formData.append("biographie", data.biographie)

        if(inputFile.current && inputFile.current.files && inputFile.current.files[0]){
            formData.append("images", inputFile.current.files[0])
        }

        dispatch(updatePerson({id:user.person?.id, data:formData}))
    }

    const openModal = () => {
        dispatch(setModalEditCompte({active: true}))
    }

    useEffect(() => {
        if(!loading || majPerson.update_ok || onePerson.status == "found"){
            setValue("nom", person.nom)
            setValue("prenom", person.prenom)
            setValue("contact", person.contact)
            setValue("adresse", person.adresse)
            setValue("biographie", person.biographie)

            if(img.current) {
                img.current.src = person.images ? `${APP_URL}/client/images/${person.images}` : `${Images}/profil.jpg`
            }
            
        }
    },[loading, majPerson.update_ok, onePerson.status])

    useEffect(() => {
        if(majPerson.update_ok){
            toast.success("Mise a jour success")
        }

        return () => {
            dispatch(setCleanPerson())
        }
    },[majPerson.update_ok])

    useEffect(() => {
        if(onePerson.status == "find" || majPerson.update_ok){
            dispatch(findOnePerson(user.person?.id))
        }
    },[onePerson.status, majPerson.update_ok])

    return (
        <>
            <section id="editProfil">
                <form id="bodyProfil" onSubmit={handleSubmit(onSubmit)}>
                    <div id="contentPhoto">
                        <div id="contentImage">
                            {
                                person.images ? (
                                    <img src={`${APP_URL}/client/images/${person.images}`} alt="" ref={img} />
                                ):
                                <img src={`${Images}/profil.jpg`} alt="" ref={img} />
                            }
                            <input type="file" style={{ display: "none"}} onChange={getFile} ref={inputFile}/>
                        </div>
                        <div id="contentAction">
                            <button type="button" className="btn" onClick={handleImport}>Importer photo</button>
                            <button type="button" className="btn compte" onClick={openModal}>Modifier compte</button>
                        </div>
                    </div>
                    <div id="contentInfos">
                        <div id="headContent">
                            <h4 id="titre">Information personnel</h4>
                        </div>
                        <div id="bodyContent">
                            <div className="formGroup">
                                <label htmlFor="">Nom</label>
                                <div id="content-input">
                                    <div id="contentIcone">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="12" cy="6" r="4" stroke="#1C274C" stroke-width="1.5"/>
                                            <ellipse cx="12" cy="17" rx="7" ry="4" stroke="#1C274C" stroke-width="1.5"/>
                                        </svg>
                                    </div>
                                    <input type="text" placeholder="Inserer votre nom" {...register("nom")}/>
                                </div>
                            </div>
                            <div className="formGroup">
                                <label htmlFor="">Prenom</label>
                                <div id="content-input">
                                    <div id="contentIcone">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <circle cx="12" cy="6" r="4" stroke="#1C274C" stroke-width="1.5"/>
                                            <ellipse cx="12" cy="17" rx="7" ry="4" stroke="#1C274C" stroke-width="1.5"/>
                                        </svg>
                                    </div>
                                    <input type="text" placeholder="Inserer votre prenom" {...register("prenom")}/>
                                </div>
                            </div>
                            <div className="formGroup">
                                <label htmlFor="">Adresse</label>
                                <div id="content-input">
                                    <div id="contentIcone">
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 10.1433C4 5.64588 7.58172 2 12 2C16.4183 2 20 5.64588 20 10.1433C20 14.6055 17.4467 19.8124 13.4629 21.6744C12.5343 22.1085 11.4657 22.1085 10.5371 21.6744C6.55332 19.8124 4 14.6055 4 10.1433Z" stroke="#1C274C" stroke-width="1.5"/>
                                            <circle cx="12" cy="10" r="3" stroke="#1C274C" stroke-width="1.5"/>
                                        </svg>
                                    </div>
                                    <input type="text" placeholder="Inserer votre adresse" {...register("adresse")}/>
                                </div>
                            </div>
                            <div className="formGroup">
                                <label htmlFor="">Contact</label>
                                <div id="content-input">
                                    <div id="contentIcone">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M16.1007 13.359L15.5719 12.8272L15.5719 12.8272L16.1007 13.359ZM16.5562 12.9062L17.085 13.438L17.085 13.438L16.5562 12.9062ZM18.9728 12.5894L18.6146 13.2483L18.6146 13.2483L18.9728 12.5894ZM20.8833 13.628L20.5251 14.2869L20.8833 13.628ZM21.4217 16.883L21.9505 17.4148L21.9505 17.4148L21.4217 16.883ZM20.0011 18.2954L19.4723 17.7636L19.4723 17.7636L20.0011 18.2954ZM18.6763 18.9651L18.7459 19.7119L18.7459 19.7119L18.6763 18.9651ZM8.81536 14.7266L9.34418 14.1947L8.81536 14.7266ZM4.00289 5.74561L3.2541 5.78816L3.2541 5.78816L4.00289 5.74561ZM10.4775 7.19738L11.0063 7.72922L11.0063 7.72922L10.4775 7.19738ZM10.6342 4.54348L11.2346 4.09401L11.2346 4.09401L10.6342 4.54348ZM9.37326 2.85908L8.77286 3.30855L8.77286 3.30855L9.37326 2.85908ZM6.26145 2.57483L6.79027 3.10667L6.79027 3.10667L6.26145 2.57483ZM4.69185 4.13552L4.16303 3.60368L4.16303 3.60368L4.69185 4.13552ZM12.0631 11.4972L12.5919 10.9654L12.0631 11.4972ZM16.6295 13.8909L17.085 13.438L16.0273 12.3743L15.5719 12.8272L16.6295 13.8909ZM18.6146 13.2483L20.5251 14.2869L21.2415 12.9691L19.331 11.9305L18.6146 13.2483ZM20.8929 16.3511L19.4723 17.7636L20.5299 18.8273L21.9505 17.4148L20.8929 16.3511ZM18.6067 18.2184C17.1568 18.3535 13.4056 18.2331 9.34418 14.1947L8.28654 15.2584C12.7186 19.6653 16.9369 19.8805 18.7459 19.7119L18.6067 18.2184ZM9.34418 14.1947C5.4728 10.3453 4.83151 7.10765 4.75168 5.70305L3.2541 5.78816C3.35456 7.55599 4.14863 11.144 8.28654 15.2584L9.34418 14.1947ZM10.7195 8.01441L11.0063 7.72922L9.9487 6.66555L9.66189 6.95073L10.7195 8.01441ZM11.2346 4.09401L9.97365 2.40961L8.77286 3.30855L10.0338 4.99296L11.2346 4.09401ZM5.73263 2.04299L4.16303 3.60368L5.22067 4.66736L6.79027 3.10667L5.73263 2.04299ZM10.1907 7.48257C9.66189 6.95073 9.66117 6.95144 9.66045 6.95216C9.66021 6.9524 9.65949 6.95313 9.659 6.95362C9.65802 6.95461 9.65702 6.95561 9.65601 6.95664C9.65398 6.95871 9.65188 6.96086 9.64972 6.9631C9.64539 6.96759 9.64081 6.97245 9.63599 6.97769C9.62634 6.98816 9.61575 7.00014 9.60441 7.01367C9.58174 7.04072 9.55605 7.07403 9.52905 7.11388C9.47492 7.19377 9.41594 7.2994 9.36589 7.43224C9.26376 7.70329 9.20901 8.0606 9.27765 8.50305C9.41189 9.36833 10.0078 10.5113 11.5343 12.0291L12.5919 10.9654C11.1634 9.54499 10.8231 8.68059 10.7599 8.27309C10.7298 8.07916 10.761 7.98371 10.7696 7.96111C10.7748 7.94713 10.7773 7.9457 10.7709 7.95525C10.7677 7.95992 10.7624 7.96723 10.7541 7.97708C10.75 7.98201 10.7451 7.98759 10.7394 7.99381C10.7365 7.99692 10.7335 8.00019 10.7301 8.00362C10.7285 8.00534 10.7268 8.00709 10.725 8.00889C10.7241 8.00979 10.7232 8.0107 10.7223 8.01162C10.7219 8.01208 10.7212 8.01278 10.7209 8.01301C10.7202 8.01371 10.7195 8.01441 10.1907 7.48257ZM11.5343 12.0291C13.0613 13.5474 14.2096 14.1383 15.0763 14.2713C15.5192 14.3392 15.8763 14.285 16.1472 14.1841C16.28 14.1346 16.3858 14.0763 16.4658 14.0227C16.5058 13.9959 16.5392 13.9704 16.5663 13.9479C16.5799 13.9367 16.5919 13.9262 16.6024 13.9166C16.6077 13.9118 16.6126 13.9073 16.6171 13.903C16.6194 13.9008 16.6215 13.8987 16.6236 13.8967C16.6246 13.8957 16.6256 13.8947 16.6266 13.8937C16.6271 13.8932 16.6279 13.8925 16.6281 13.8923C16.6288 13.8916 16.6295 13.8909 16.1007 13.359C15.5719 12.8272 15.5726 12.8265 15.5733 12.8258C15.5735 12.8256 15.5742 12.8249 15.5747 12.8244C15.5756 12.8235 15.5765 12.8226 15.5774 12.8217C15.5793 12.82 15.581 12.8183 15.5827 12.8166C15.5862 12.8133 15.5895 12.8103 15.5926 12.8074C15.5988 12.8018 15.6044 12.7969 15.6094 12.7929C15.6192 12.7847 15.6265 12.7795 15.631 12.7764C15.6403 12.7702 15.6384 12.773 15.6236 12.7785C15.5991 12.7876 15.501 12.8189 15.3038 12.7886C14.8905 12.7253 14.02 12.3853 12.5919 10.9654L11.5343 12.0291ZM9.97365 2.40961C8.95434 1.04802 6.94996 0.83257 5.73263 2.04299L6.79027 3.10667C7.32195 2.578 8.26623 2.63181 8.77286 3.30855L9.97365 2.40961ZM4.75168 5.70305C4.73201 5.35694 4.89075 4.9954 5.22067 4.66736L4.16303 3.60368C3.62571 4.13795 3.20329 4.89425 3.2541 5.78816L4.75168 5.70305ZM19.4723 17.7636C19.1975 18.0369 18.9029 18.1908 18.6067 18.2184L18.7459 19.7119C19.4805 19.6434 20.0824 19.2723 20.5299 18.8273L19.4723 17.7636ZM11.0063 7.72922C11.9908 6.7503 12.064 5.2019 11.2346 4.09401L10.0338 4.99296C10.4373 5.53193 10.3773 6.23938 9.9487 6.66555L11.0063 7.72922ZM20.5251 14.2869C21.3429 14.7315 21.4703 15.7769 20.8929 16.3511L21.9505 17.4148C23.2908 16.0821 22.8775 13.8584 21.2415 12.9691L20.5251 14.2869ZM17.085 13.438C17.469 13.0562 18.0871 12.9616 18.6146 13.2483L19.331 11.9305C18.2474 11.3414 16.9026 11.5041 16.0273 12.3743L17.085 13.438Z" fill="#1C274C"/>
                                        </svg>
                                    </div>
                                    <input type="text" placeholder="Inserer votre contact" {...register("contact")}/>
                                </div>
                            </div>
                            {/* <div className="formGroup">
                                <div id="contentIcone">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4H14C17.7712 4 19.6569 4 20.8284 5.17157C22 6.34315 22 8.22876 22 12C22 15.7712 22 17.6569 20.8284 18.8284C19.6569 20 17.7712 20 14 20H10C6.22876 20 4.34315 20 3.17157 18.8284C2 17.6569 2 15.7712 2 12Z" stroke="#1C274C" stroke-width="1.5"/>
                                        <path d="M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8" stroke="#1C274C" strokeWidth="1.5" stroke-linecap="round"/>
                                    </svg>
                                </div>
                                <p id="text">rakotojean@gmail.com</p>
                            </div> */}
                            <div className="formGroup bio">
                                <label htmlFor="">Biographie</label>
                                <textarea id="text" {...register("biographie")}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit in nesciunt facilis sed, quasi labore animi eveniet voluptates quod id repudiandae ipsa impedit dolorem exercitationem commodi, odio expedita magnam sapiente?</textarea>
                            </div>
                        </div>
                        <div id="content-action">
                            <button disabled={inpuVide} id="btnAction">Mettre à jour</button>
                        </div>
                    </div>
                </form>
            </section>
        </>
    )
}

export default EditProfil
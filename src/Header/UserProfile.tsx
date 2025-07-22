import React, { useContext, useEffect, useRef, useState } from 'react';
import { APP_URL, Images } from '../../process.env';
import { Link, useNavigate } from 'react-router-dom';
import LogoutIcone from '../assets/icon/logoutIcone';
import { AppDispatch, RootState } from '../redux/store';
import { setDeconnexion } from '../redux/slice/authSlice';
import useSignOut from "react-auth-kit/hooks/useSignOut"
import { useDispatch } from 'react-redux';
import { jwtDecode } from 'jwt-decode';
import { findOnePerson } from '../redux/asyncThunk/personThunk';
import { useSelector } from 'react-redux';
import { setCleanPerson } from '../redux/slice/personSlice';
import { findOneUser } from '../redux/asyncThunk/authThunk';

const UserProfile = () => {
    const dispatch = useDispatch<AppDispatch>()
    const personState = useSelector((state:RootState) => state.personStore)
    const userState = useSelector((state:RootState) => state.authStore)
    const {majPerson, onePerson, loading} = personState
    const {token: tkn, oneUser, majUser} = userState

    const [drop, setDrop] = useState(false)
    const logout = useSignOut()
    const navigate = useNavigate()

    const person = onePerson.data

    const token = localStorage.getItem("_auth")
    const userData = token && jwtDecode(token)
    const user = userData as userData

    useEffect(() => {
        if(oneUser.status == "find" || majUser.update_ok){
            dispatch(findOneUser(Number(user.id)))
        }
    },[oneUser.status, majUser])

    useEffect(() => {
        if(oneUser.status == "found" || majPerson.update_ok){
            dispatch(findOnePerson(Number(user.person?.id)))
        }

        return () => {
            dispatch(setCleanPerson())
        }
    },[oneUser.status, majPerson.update_ok])

    const openDrop = () => {
        setDrop(!drop)
    }

    const deconnex = () => {
        dispatch(setDeconnexion())
        logout();
        navigate("/login")
    }

    return (
        <>
            <div id="profil">
                <div id="infosPerso">
                    <div id="image">
                        {
                            person.images ? (
                                <img src={`${APP_URL}/client/images/${person.images}`} alt=""/>
                            ) :
                                <img src={`${Images}/profil.jpg`} alt="" />
                        }
                        <div id="presence"></div>
                    </div>
                    <div id="infos">
                        <p id="nom">{person.nom} {person.prenom}</p>
                        <small id="role">{`@${person.nom}`}</small>
                    </div>
                </div>
                <button id="action" onClick={deconnex}>
                    <LogoutIcone width={15} />
                </button>
            </div>
        </>
    )
}

export default UserProfile;

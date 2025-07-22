import { Icon } from '@iconify/react';
import React, { useState } from 'react';

const notificationsData = [
    {
        id: 1,
        nom: 'Jhon Smith',
        texte: 'Vous avez reçu une demande d\'em...',
        image: 'john-smith.jpg',
        date: { jour: 'Aujourd\'hui', heure: '14h30' },
    },
];

const Notifications = () => {
    const [modal, setModal] = useState(false);

    const showModal = () => {
        setModal(!modal);
    }

    return (
        <>
            <div id="notif" onClick={()=>showModal()}>
                <div className="image btn-notif">
                    <Icon icon={"solar:bell-broken"} className='icone'/>
                </div>
                <div id="count">
                    <small>{notificationsData.length}</small>
                </div>
                <div id="notification" className={modal ? 'active' : ''}>
                    <div id="content-notif">
                        <div id="head-notif">
                            <h4>Notification</h4>
                        </div>
                        <div id="body-notif">
                        {
                            notificationsData.map(notification => 
                                <div id="content" key={notification.id}>
                                    <div id="profil">
                                        <img src={`images/${notification.image}`}/>
                                    </div>
                                    <div id="text-content">
                                        <p id="nom">{notification.nom}</p>
                                        <p id="text-notif">{notification.texte}</p>
                                        <p id="duree"><span>{notification.date.jour}</span>, <span>{notification.date.heure}</span></p>
                                    </div>
                                </div>
                            
                            )
                        }
                        </div>
                        <div id="foot-notif">
                            <button>Voire tous</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
    
};

export default Notifications;

import React from 'react';

const messagesData = [
    {
        id: 1,
        nom: 'Jhon Smith',
        texte: 'Vous avez reçu une demande d\'em...',
        image: 'john-smith.jpg',
        date: { jour: 'Aujourd\'hui', heure: '14h30' },
        count: 3,
    },
];

const MessageItem = ({ nom, texte, image, date, count }) => (
    <div id="content">
        <div id="content-msg">
            <div id="profil">
                <img src={`images/${image}`} alt={nom} />
            </div>
            <div id="text-content">
                <p id="nom">{nom}</p>
                <p id="text-msg">{texte}</p>
                <p id="duree"><span>{date.jour}</span>, <span>{date.heure}</span></p>
            </div>
        </div>
        <div id="count-msg">
            <p>{count}</p>
        </div>
    </div>
);

const Messages = () => (
    <div id="message">
        <div className="image btn-notif">
            <img src="../../../public/assets/images/icone/message.png" alt="" />
        </div>
        <div id="count">
            <small>{messagesData.length}</small>
        </div>
        <div id="container-msg">
            <div id="content-message">
                <div id="head-message">
                    <h4>Message</h4>
                </div>
                <div id="body-message">
                    {messagesData.map(message => (
                        <MessageItem key={message.id} {...message} />
                    ))}
                </div>
                <div id="foot-message">
                    <button>Voire tous</button>
                </div>
            </div>
        </div>
    </div>
);

export default Messages;

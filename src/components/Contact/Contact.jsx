import React from "react";
import "./Contact.css"
function Contact() {
    return (
        <section id="contact" className="card contact">
            <h2>Aloqa</h2>
            <div className="addres">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Telegram_2019_Logo.svg/500px-Telegram_2019_Logo.svg.png" alt="telegram img" />
            <p className="telegram-addres"> @shahriyor-dev</p>
            </div>
            <div className="addres">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4mRR3F97gvtKKUrlGXPM3eQWaiNS9F2ro0w&s" alt="phone icon" />
                <p>+998 94 893 35 32</p>
            </div>

        </section>
    );
}

export default Contact;
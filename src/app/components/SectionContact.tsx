"use client";
import { useState } from "react";
import Span from "./Span";
import { FaLinkedinIn } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const email = "matheus.profissional1e05@gmail.com";

export default function SectionContact() {
    const [copied, setCopied] = useState(false);

    async function handleCopyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 3000);
        } catch {}
    }

    return (
        <section data-aos="fade-right" className="section-contact" id="contato">
            <div className="div-container">
                <div className="div-span">
                    <Span name="contato" />
                </div>
                <div className="div-title-span">
                    <h1>Eu gostaria de trabalhar com você</h1>
                    <div>
                        <span className="circle"></span><span>Disponível, por agora...</span>
                    </div>
                </div>
                <div className="div-title-second">
                    <h2 onClick={handleCopyEmail}>
                        <span className="email-text">{email}</span>
                        <span className="copy-text">{copied ? "E-mail copiado!" : "Copiar Email"}</span>
                    </h2>
                </div>
                <div className="div-contact">
                    <a target="_blank" href="https://www.linkedin.com/in/matheus-silva-martins373/"><span><FaLinkedinIn className="icon" /> Linkedin</span></a>
                    <a target="_blank" href="https://github.com/MatheusMartinsDeveloper"><span><FaGithub className="icon" /> Github</span></a>
                    <a target="_blank" href="mailto:matheus.profissional1e05@gmail.com"><span><SiGmail className="icon" /> G-mail</span></a>
                </div>
            </div>
            <div className="line"></div>
        </section>
    );
}
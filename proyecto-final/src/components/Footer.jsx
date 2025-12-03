import "../css/Footer.css";

function Footer() {
    return (
        <>
        <footer>
            <div className="footer-contact">
                <h4>Contacto</h4>
                <p>📞 Tel: (81) 1234 5678</p>
                <p>📧 contacto@hechoennuevoleon.mx</p>
            </div>
            <div className="footer-bottom-logo">
                <img src="/Icons/logo-footer.svg" alt="Hecho en Nuevo León"/>
            </div>
        </footer>
        </>
    );
}

export default Footer;
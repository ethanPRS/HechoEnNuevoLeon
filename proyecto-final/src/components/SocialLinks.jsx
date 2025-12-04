import "../css/SocialLinks.css";

function SocialLinks({ instagram, facebook, email }) {
    return (
      <div className="emp-social-row">
        {instagram && (
          <a href={instagram} target="_blank" className="emp-icn">
            <img src="/Icons/instagram.svg" alt="Instagram" />
          </a>
        )}
  
        {facebook && (
          <a href={facebook} target="_blank" className="emp-icn">
            <img src="/Icons/Facebook.svg" alt="Facebook" />
          </a>
        )}
  
        {email && (
          <a href={`mailto:${email}`} className="emp-icn">
            <img src="/Icons/mail.svg" alt="Correo" />
          </a>
        )}
      </div>
    );
  }
  
  export default SocialLinks;
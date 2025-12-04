import { useNavigate } from "react-router-dom";
import "../css/BackButton.css";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      className="back-btn"
      type="button"
      onClick={() => navigate(-1)}
    >
      <img src="/Icons/chevron-left.svg" alt="volver" />
    </button>
  );
}

export default BackButton;


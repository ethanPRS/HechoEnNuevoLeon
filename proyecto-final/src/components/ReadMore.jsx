import { useState } from "react";

function ReadMore({ text, max = 140 }) {
  const [expanded, setExpanded] = useState(false);

  if (text.length <= max) return <p>{text}</p>;

  return (
    <p>
      {expanded ? text : text.slice(0, max) + "... "}
      <button className="leer-mas" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Ver menos" : "Leer más"}
      </button>
    </p>
  );
}

export default ReadMore;

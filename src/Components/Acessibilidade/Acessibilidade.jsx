import { useState } from "react";
import "./Acessibilidade.css";

export default function Acessibilidade() {
  const [open, setOpen] = useState(false);

  const increaseFont = () => {
    const current = parseFloat(
      getComputedStyle(document.documentElement).fontSize
    );

    document.documentElement.style.fontSize = `${current + 2}px`;
  };

  const decreaseFont = () => {
    const current = parseFloat(
      getComputedStyle(document.documentElement).fontSize
    );

    document.documentElement.style.fontSize = `${Math.max(
      current - 2,
      12
    )}px`;
  };

  const toggleContrast = () => {
    document.body.classList.toggle("high-contrast");
  };

  const toggleLinks = () => {
    document.body.classList.toggle("highlight-links");
  };

  const toggleMotion = () => {
    document.body.classList.toggle("reduce-motion");
  };

  const readPage = () => {
    const speech = new SpeechSynthesisUtterance(
      document.body.innerText
    );

    speech.lang = "pt-BR";
    window.speechSynthesis.speak(speech);
  };

return (
  <>
    <button
      className="accessibility-fab"
      onClick={() => setOpen(!open)}
    >
      ♿
    </button>

    <aside
      className={`accessibility-drawer ${
        open ? "open" : ""
      }`}
    >
      <div className="drawer-header">
        <h2>Acessibilidade</h2>

        <button
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
      </div>

      <div className="drawer-grid">
        <button onClick={increaseFont}>
          A+<br />
          Fonte +
        </button>

        <button onClick={decreaseFont}>
          A-<br />
          Fonte -
        </button>

        <button onClick={toggleContrast}>
          ◐<br />
          Contraste
        </button>

        <button onClick={toggleLinks}>
          🔗<br />
          Links
        </button>

        <button onClick={readPage}>
          🔊<br />
          Ler
        </button>

        <button onClick={toggleMotion}>
          🎞<br />
          Movimento
        </button>
      </div>
    </aside>
    
  </>
);
}
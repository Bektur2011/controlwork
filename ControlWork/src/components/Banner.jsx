import React from "react";

export default function Banner() {
  return (
    <section className="banner">
      <h1>Крупнейшая коллекция природных артефактов</h1>
      <p>Являясь всего лишь частью общей картины, интерактивные прототипы, которые представляют собой яркий пример европейского типа политической и социальной культуры.</p>
      <button className="explore-button">
        Исследовать
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" aria-hidden="true" focusable="false">
          <path d="M3 12h20M13 4l11 8-11 8" stroke="#b4ff65" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </button>
    </section>
  );
}

import React from "react";

export default function NewFlowers() {
  return (
    <section className="new-flowers">
      <div className="new-flowers-container">
        <h2>Новые артифакты</h2>
        <div className="image-and-box">
          <img src="/images/Group 213.png" alt="Новые цветы" className="new-flowers-img" />
          <div className="green-box">
            <h3>Kurische Nehrung 24</h3>
            <p>Вот вам яркий пример современных тенденций - начало повседневной работы по формированию позиции выявляет срочную потребность методов управления процессами.</p>
            <p>Есть над чем задуматься: представители современных социальных резервов своевременно верифицированы.</p>
            <button className="read-more-btn">читать далее &rarr;</button>
          </div>
        </div>
      </div>
    </section>
  );
}

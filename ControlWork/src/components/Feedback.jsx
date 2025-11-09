import React from "react";

export default function Feedback() {
  return (
    <section className="feedback">
      <h2>Помочь проекту</h2>
      <p>Равным образом, экономическая повестка сегодняшнего дня не даёт нам иного выбора, кроме определения прогресса профессионального сообщества. Как принято считать, элементы политического процесса рассмотрены исключительно в разрезе маркетинговых и финансовых предпосылок.</p>
      <div className="input-fields">
        <input type="text" placeholder="Имя" />
        <input type="email" placeholder="Email" />
        <button type="submit">Отправить</button>
      </div>
    </section>
  );
}

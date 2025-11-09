import React from "react";

export default function Flowers() {
    return (
        <section className="flowers">
            <h2>Популярные букеты</h2>
            <div className="flower-list">
                <div className="flower-card">
                    <img
                        src="/images/leaf.png"
                        alt="Fig. 1 (plant)"
                        onError={(e) => {
                            e.target.onerror = null;
                        }}
                    />
                    <h3>Fig. 1 (plant)</h3>
                    <p>Имеется спорная точка зрения, гласящая примерно следующее: активно развивающиеся страны третьего мира своевременно верифицированы. </p>
                    <button className="more-btn">Подробнее</button>
                </div>
                <div className="flower-card">
                    <img
                        src="/images/wood.png"
                        alt="Тюльпаны"
                        onError={(e) => {
                            e.target.onerror = null;
                        }}
                    />
                    <h3>Fig. 2 (flower)</h3>
                    <p>Прежде всего, синтетическое тестирование влечет за собой процесс внедрения и модернизации условий.</p>
                    <button className="more-btn">Подробнее</button>
                </div>
                <div className="flower-card">
                    <img
                        src="/images/branch.png"
                        alt="Лилии"
                        onError={(e) => {
                            e.target.onerror = null;
                        }}
                    />
                    <h3>Fig. 3 (leaf)</h3>
                    <p>Лишь непосредственные участники прогресса неоднозначны и будут в равной степени предоставлены сами себе для работы.</p>
                    <button className="more-btn">Подробнее</button>
                </div>
                <div className="flower-card">
                    <img
                        src="/images/redflower.png"
                        alt="Орхидеи"
                        onError={(e) => {
                            e.target.onerror = null;
                        }}
                    />
                    <h3>Fig. 4 (wood)</h3>
                    <p>Базовый вектор развития не даёт нам иного выбора, кроме определения новых предложений.</p>
                    <button className="more-btn">Подробнее</button>
                </div>
            </div>
        </section>
    );
}

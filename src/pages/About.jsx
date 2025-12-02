import React from "react";

export default function About() {
  return (
    <main className="page about-page">
      <div className="breadcrumbs">Главная / О нас</div>

      <h1 className="page__title">О нас</h1>

      <div className="about-page__content">
        <p className="about-page__text">
          Разнообразный и богатый опыт рамки и место обучения кадров способствует
          подготовке и реализации форм развития. Разнообразный и богатый опыт
          рамки и место обучения кадров способствует подготовке и реализации форм
          развития. С другой стороны реализация намеченных плановых решений...
        </p>

        <div className="about-page__images">
          <img
            src="https://picsum.photos/seed/mm-team-1/600/400"
            alt="Команда M&M"
            className="about-page__image"
          />
          <img
            src="https://picsum.photos/seed/mm-team-2/600/400"
            alt="Рабочий процесс"
            className="about-page__image"
          />
        </div>
      </div>
    </main>
  );
}

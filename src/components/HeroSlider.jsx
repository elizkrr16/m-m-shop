import { useState, useEffect, useRef } from 'react';

function HeroSlider({ onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const newCollectionRef = useRef(null);

  const heroSlides = [
    { id: 1, season: 'Весна — лето 2025', title: 'WITH LOVE,\nTO YOU', cta: 'Перейти в каталог' },
    { id: 2, season: 'Новая коллекция', title: 'M&M STUDIO', cta: 'Смотреть новинки' },
    { id: 3, season: 'Capsule Wardrobe', title: 'BASIC LINE', cta: 'Собрать образ' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleCTA = () => {
    onNavigate('/catalog');
  };

  return (
    <section className="hero">
      <div className={`hero-image hero-image--${heroSlides[activeSlide].id}`} />
      <div className="hero-content">
        <p className="hero-season">{heroSlides[activeSlide].season}</p>
        <h1 className="hero-title">
          {heroSlides[activeSlide].title.split('\n').map((line, idx) => (
            <span key={idx}>
              {line}
              <br />
            </span>
          ))}
        </h1>
        <button className="btn-primary" onClick={handleCTA}>
          {heroSlides[activeSlide].cta}
        </button>
        <div className="hero-dots">
          {heroSlides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              className={`dot ${index === activeSlide ? 'active' : ''}`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Слайд ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSlider;

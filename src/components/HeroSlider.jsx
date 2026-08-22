import React, { useState, useEffect, useRef } from 'react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1600&h=900&fit=crop',
    badge: '🔥 Hot & Fresh in Phnom Penh',
    title: 'Delicious Food\nDelivered to\nYour Door',
    highlight: 'Your Door',
    subtitle: 'Experience authentic flavors and modern cuisine from Foodbox OSTRO, right in the heart of Phnom Penh. Order fresh, fast, and satisfying meals.',
    ctaPrimary: 'ORDER NOW',
    ctaSecondary: 'VIEW MENU'
  },
  {
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&h=900&fit=crop',
    badge: "🥩 Chef's Charcoal Grill",
    title: 'Authentic Khmer\nGrilled Meats &\nLok Lak Specials',
    highlight: 'Lok Lak Specials',
    subtitle: 'Marinated to perfection with traditional spices, grilled over open charcoal, and served sizzling with Kampot pepper dipping sauce.',
    ctaPrimary: 'EXPLORE GRILL',
    ctaSecondary: 'BROWSE MENU'
  },
  {
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=1600&h=900&fit=crop',
    badge: '🦐 Fresh Daily Catch',
    title: 'Savory Seafood &\nTraditional Bowls\nMade Fresh',
    highlight: 'Made Fresh',
    subtitle: 'Crispy fish, fresh river prawns, and fragrant jasmine rice dishes prepared with fresh daily ingredients from local markets.',
    ctaPrimary: 'ORDER SEAFOOD',
    ctaSecondary: 'POPULAR DISHES'
  },
  {
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600&h=900&fit=crop',
    badge: '⚡ 24/7 Midnight Express',
    title: 'Late Night Cravings?\nHot Meals in 30 Min\nAnytime, Anywhere',
    highlight: 'Anytime, Anywhere',
    subtitle: 'Open 24/7 with fast doorstep delivery via foodpanda & GrabFood. Get 20% off your first online order today!',
    ctaPrimary: 'GET 20% OFF',
    ctaSecondary: 'HOW IT WORKS'
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(0);

  const AUTOPLAY_MS = 5500;

  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [isHovered]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const heroSection = document.getElementById('hero');
      if (!heroSection) return;
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      if (e.key === 'ArrowLeft') {
        setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
      }
      if (e.key === 'ArrowRight') {
        setCurrentSlide(prev => (prev + 1) % slides.length);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
    setIsHovered(true); // stop autoplay
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) setCurrentSlide(prev => (prev + 1) % slides.length);
      else setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
    }
    setIsHovered(false); // resume autoplay
  };

  const formatTitle = (titleStr, highlightStr) => {
    const parts = titleStr.split('\n');
    return (
      <h1 className="hero__title">
        {parts[0]}<br/>
        {parts[1]}<br/>
        <span className="hero__highlight">{highlightStr}</span>
      </h1>
    );
  };

  return (
    <section 
      className="hero" 
      id="hero"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((slide, index) => (
        <div 
          key={index} 
          className={`hero__slide ${index === currentSlide ? 'active' : ''}`} 
          style={{ backgroundImage: `url('${slide.image}')` }}
        >
          <div className="hero__overlay"></div>
          <div className="container hero__content">
            <span className="hero__badge">{slide.badge}</span>
            {formatTitle(slide.title, slide.highlight)}
            <p className="hero__subtitle">{slide.subtitle}</p>
            <div className="hero__cta">
              <a href="#popular" className="btn btn--primary">{slide.ctaPrimary}</a>
              <a href="#categories" className="btn btn--outline">{slide.ctaSecondary}</a>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows Removed */}

      {/* Pagination Dots */}
      <div className="hero__dots">
        {slides.map((_, index) => (
          <button 
            key={index} 
            className={`hero__dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          >
            <span 
              key={`${index}-${currentSlide === index}`}
              className="hero__dot-progress" 
              style={{ animation: index === currentSlide ? `dotFill ${AUTOPLAY_MS / 1000}s linear forwards` : 'none' }}
            ></span>
            <span className="hero__dot-num">0{index + 1}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

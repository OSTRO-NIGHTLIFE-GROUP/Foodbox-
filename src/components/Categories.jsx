import React, { useEffect, useRef } from 'react';

const categories = [
  { img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', title: 'Burgers', desc: 'Juicy Cambodian Burgers' },
  { img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', title: 'Grilled Meats', desc: 'Skewers & BBQ' },
  { img: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop', title: 'Rice Dishes', desc: 'Traditional Khmer Rice' },
  { img: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&h=300&fit=crop', title: 'Seafood', desc: 'Fresh Fish & Prawns' },
];

export default function Categories() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="categories" id="categories">
      <div className="container">
        <h2 className="section-title">BROWSE OUR CATEGORIES</h2>
        <div className="categories__grid">
          {categories.map((cat, i) => (
            <div 
              key={i} 
              className="category-card fade-in" 
              style={{ transitionDelay: `${i * 0.1}s` }}
              ref={el => cardsRef.current[i] = el}
            >
              <div className="category-card__img-wrap">
                <img src={cat.img} alt={cat.title} loading="lazy" width="400" height="300" />
              </div>
              <h3 className="category-card__title">{cat.title}</h3>
              <p className="category-card__desc">{cat.desc}</p>
              <a href="#" className="btn btn--sm">Browse</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

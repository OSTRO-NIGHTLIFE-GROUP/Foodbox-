import React, { useEffect, useRef, useState } from 'react';

const dishes = [
  { img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop', name: 'Lok Lak Burger', price: '$6.50', rating: '★★★★★' },
  { img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=300&fit=crop', name: 'Grilled Pork Skewers', price: '$5.00', rating: '★★★★★' },
  { img: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop', name: 'Seafood Amok', price: '$7.50', rating: '★★★★★' },
  { img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop', name: 'Spicy Fried Rice', price: '$4.50', rating: '★★★★★', halfStar: true }
];

export default function PopularDishes() {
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

  const handleAddToCart = (name) => {
    // Basic toast pop implementation inside the React component
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
      cartBadge.textContent = parseInt(cartBadge.textContent || '0') + 1;
      cartBadge.style.animation = 'none';
      void cartBadge.offsetHeight;
      cartBadge.style.animation = 'badgePop .3s ease';
    }

    let toast = document.getElementById('global-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'global-toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = `✓ ${name} added to cart!`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  };

  return (
    <section className="popular" id="popular">
      <div className="container">
        <h2 className="section-title">POPULAR DISHES</h2>
        <div className="popular__grid">
          {dishes.map((dish, i) => (
            <div 
              key={i} 
              className="dish-card fade-in"
              style={{ transitionDelay: `${i * 0.1}s` }}
              ref={el => cardsRef.current[i] = el}
            >
              <div className="dish-card__img-wrap">
                <img src={dish.img} alt={dish.name} loading="lazy" width="400" height="300" />
              </div>
              <div className="dish-card__body">
                <h3 className="dish-card__name">{dish.name}</h3>
                <div className="dish-card__rating">
                  <span className="stars">
                    {dish.halfStar ? <>★★★★<span className="star--half">★</span></> : dish.rating}
                  </span>
                </div>
                <span className="dish-card__price">{dish.price}</span>
                <button className="btn btn--sm btn--cart" onClick={() => handleAddToCart(dish.name)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

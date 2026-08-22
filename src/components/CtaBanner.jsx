import React, { useEffect, useRef } from 'react';

export default function CtaBanner() {
  const bannerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    if (bannerRef.current) observer.observe(bannerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="cta-banner">
      <div className="container cta-banner__inner fade-in" ref={bannerRef}>
        <div className="cta-banner__text">
          <h2>Open 24/7 — Order Anytime!</h2>
          <p>We never close. Craving a midnight snack or an early breakfast? Foodbox OSTRO has you covered.</p>
        </div>
        <div className="cta-banner__buttons">
          <a href="https://www.foodpanda.com.kh" target="_blank" rel="noopener noreferrer" className="btn btn--primary">Order on foodpanda</a>
          <a href="https://www.grab.com" target="_blank" rel="noopener noreferrer" className="btn btn--outline">Order on GrabFood</a>
        </div>
      </div>
    </section>
  );
}

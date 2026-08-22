import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

export default function MenuPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top when page loads

    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setProducts(items);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching menu items:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      <Navbar />
      
      <main className="menu-page">
        <section className="menu-header">
          <div className="container">
            <h1>Our Full <span>Menu</span></h1>
            <p>Explore our wide variety of delicious, freshly prepared dishes.</p>
          </div>
        </section>

        <section className="menu-content container section">
          {loading ? (
            <div className="menu-loading">Loading delicious items...</div>
          ) : products.length === 0 ? (
            <div className="menu-empty">
              <h2>No items found</h2>
              <p>Check back later for new additions to our menu!</p>
            </div>
          ) : (
            <div className="menu-grid">
              {products.map((item) => (
                <div key={item.id} className="menu-item-card">
                  <div className="menu-item-img">
                    <img src={item.imageUrl} alt={item.name} />
                    <span className="menu-item-price">${item.price.toFixed(2)}</span>
                  </div>
                  <div className="menu-item-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <button className="btn btn--primary btn--sm" style={{marginTop: '1rem'}}>Add to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

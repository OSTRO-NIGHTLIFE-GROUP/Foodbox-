import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function AdminDashboard() {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [activeTab, setActiveTab] = useState('add_product');
  const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(true);
  
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  // Fetch all products for the list view
  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setProducts(items);
      setLoadingProducts(false);
    }, (error) => {
      console.error("Error fetching products:", error);
      setLoadingProducts(false);
    });
    return () => unsubscribe();
  }, []);

  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch {
      setError('Failed to log out');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      setError('Please select an image for the product.');
      return;
    }

    try {
      setError('');
      setSuccess('');
      setLoading(true);

      const imageRef = ref(storage, `products/${Date.now()}_${image.name}`);
      const uploadResult = await uploadBytes(imageRef, image);
      const imageUrl = await getDownloadURL(uploadResult.ref);

      await addDoc(collection(db, 'products'), {
        name: productName,
        price: Number(price),
        description: description,
        imageUrl: imageUrl,
        createdAt: new Date()
      });

      setSuccess('Product added successfully!');
      setProductName('');
      setPrice('');
      setDescription('');
      setImage(null);
      e.target.reset();

    } catch (err) {
      console.error(err);
      setError('Failed to add product. Make sure Storage and Firestore rules allow writes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <Link to="/">Foodbox <span>Admin</span></Link>
        </div>
        
        <div className="sidebar-user">
          <div className="user-avatar">
            {currentUser?.email?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="user-info">
            <p className="greeting">Welcome back,</p>
            <p className="email" title={currentUser?.email}>{currentUser?.email}</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <a href="#" className="nav-item" onClick={(e) => e.preventDefault()}>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            Dashboard Overview
          </a>
          
          {/* Products Dropdown */}
          <div className="nav-dropdown-container">
            <a href="#" className="nav-item" onClick={(e) => { e.preventDefault(); setIsProductsMenuOpen(!isProductsMenuOpen); }}>
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              Products
              <svg className={`chevron ${isProductsMenuOpen ? 'open' : ''}`} viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </a>
            
            {isProductsMenuOpen && (
              <div className="nav-submenu">
                <a 
                  href="#" 
                  className={`nav-subitem ${activeTab === 'add_product' ? 'active' : ''}`} 
                  onClick={(e) => { e.preventDefault(); setActiveTab('add_product'); }}
                >
                  Add New Item
                </a>
                <a 
                  href="#" 
                  className={`nav-subitem ${activeTab === 'view_items' ? 'active' : ''}`} 
                  onClick={(e) => { e.preventDefault(); setActiveTab('view_items'); }}
                >
                  All Items
                </a>
              </div>
            )}
          </div>

          <a href="#" className="nav-item" onClick={(e) => e.preventDefault()}>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            Orders
          </a>
          <a href="#" className="nav-item" onClick={(e) => e.preventDefault()}>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            Customers
          </a>
          <a href="#" className="nav-item" onClick={(e) => e.preventDefault()}>
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            Settings
          </a>
        </nav>
        
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="btn-logout">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Log Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">
        <header className="main-header">
          <h1>{activeTab === 'add_product' ? 'Add Product' : 'All Products'}</h1>
          <div className="header-actions" style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn--outline" onClick={() => navigate('/menu')}>View Full Menu</button>
            <button className="btn btn--primary" onClick={() => navigate('/')}>View Store</button>
          </div>
        </header>

        <div className="content-area">
          {activeTab === 'add_product' && (
            <div className="admin-card">
              <h2>Add New Product</h2>
              <p className="card-subtitle">Fill in the details below to add a new dish to your menu.</p>
              
              {error && <div className="alert alert--error">{error}</div>}
              {success && <div className="alert alert--success">{success}</div>}

              <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Product Name</label>
                    <input 
                      type="text" 
                      required 
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="e.g., Spicy Grilled Chicken"
                    />
                  </div>
                  
                  <div className="form-group flex-1">
                    <label>Price ($)</label>
                    <input 
                      type="number" 
                      required 
                      step="0.01"
                      min="0"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="e.g., 12.99"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Product Description</label>
                  <textarea 
                    required 
                    rows="4"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the dish ingredients and flavor..."
                  ></textarea>
                </div>

                <div className="form-group">
                  <label>Product Photo</label>
                  <div className="file-upload-box">
                    <input 
                      type="file" 
                      required 
                      accept="image/*"
                      onChange={handleImageChange}
                      className="file-input"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" className="btn btn--outline" onClick={(e) => e.target.form.reset()}>Cancel</button>
                  <button disabled={loading} type="submit" className="btn btn--primary">
                    {loading ? 'Uploading...' : 'Save Product'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'view_items' && (
            <div className="admin-card" style={{ maxWidth: '100%' }}>
              <h2>All Items</h2>
              <p className="card-subtitle">Manage all existing products in your store.</p>
              
              {loadingProducts ? (
                <p>Loading products...</p>
              ) : products.length === 0 ? (
                <p>No products found. Add some from the Add New Item tab!</p>
              ) : (
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(item => (
                        <tr key={item.id}>
                          <td>
                            <img src={item.imageUrl} alt={item.name} className="table-img" />
                          </td>
                          <td className="table-name">{item.name}</td>
                          <td className="table-desc">{item.description}</td>
                          <td className="table-price">${item.price.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

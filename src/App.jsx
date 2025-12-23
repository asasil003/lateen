import './App.css';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { useState } from 'react';
import LoginModal from './Login.jsx';
import CaretRightIcon from './Icons/CaretRight.png';
import Group196Icon from './Icons/Group 196.png';

// Import all product images
import img1 from './Images/1.png';
import img2 from './Images/2.png';
import img3 from './Images/3.png';
import img4 from './Images/4.png';
import img5 from './Images/5.png';
import img6 from './Images/6.png';
import img7 from './Images/7.png';
import img8 from './Images/8.png';
import img9 from './Images/9.png';
import img10 from './Images/10.png';
import img11 from './Images/11.png';
import img12 from './Images/12.png';
import img13 from './Images/13.png';
import img14 from './Images/14.png';
import img15 from './Images/15.png';
import img16 from './Images/16.png';
import img17 from './Images/17.png';
import img18 from './Images/18.png';
import img19 from './Images/19.png';
import img20 from './Images/20.png';
import img21 from './Images/21.png';
import img22 from './Images/22.png';

const imageArray = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21, img22];

const products = Array.from({ length: 20 }).map((_, i) => ({
  id: i + 1,
  title: ['Coffee Culture', 'Elegant Essentials', 'Warm Scarves', 'Timeless Ticking'][i % 4],
  price: [699, 299, 399, 899][i % 4],
  oldPrice: [899, 399, 499, 1199][i % 4],
  img: imageArray[(i % 22)],
  tag: ['Bestseller', 'Limited Stock', '', 'Customizable'][i % 4]
}))

const categories = [
  { title: 'Ceramics & Pottery', img: img5 },
  { title: 'Art & Gifting', img: img6 },
  { title: 'Fashion & Accessories', img: img7 },
  { title: 'Decor & Organization', img: img8 }
]

const filterCategories = [
  'Arm Chairs and Sofas (152)',
  'Bottles, Tumblers and Pitcher (24)',
  'Candles & Home Fragrances (15)',
  'Coffee Mugs (2)',
  'Plates and Platters (8)',
  'Cushion Covers (35)',
  'Storage Jars and Boxes (13)',
  'Figurines & Photoframes (9)',
  'Wall Art and Hangings (15)',
  'Wall Clocks (4)',
  'Bowls (11)'
]

const colors = [
  '#87ceeb', '#ff69b4', '#ffffff', '#ff6347', '#90ee90',
  '#40e0d0', '#ff69b4', '#ffa500', '#ffff00', '#00ff00', '#000000'
]

function FilterModal({ show, onClose }) {
  const [priceMin, setPriceMin] = useState(0)
  const [priceMax, setPriceMax] = useState(70000)
  const [selectedColor, setSelectedColor] = useState(null)

  if (!show) return null

  return (
    <div className="filter-modal-backdrop">
      <div className="filter-modal-panel">
        <button className="close-btn" onClick={onClose}>✕</button>
        
        <div className="filter-section">
          <h4 className="filter-title">CATEGORIES</h4>
          <ul className="filter-categories-list">
            {filterCategories.map((cat, idx) => (
              <li key={idx}>{cat}</li>
            ))}
          </ul>
        </div>

        <div className="filter-section">
          <h4 className="filter-title">PRICE</h4>
          <div className="price-sliders">
            <input type="range" min="0" max="70000" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} className="price-slider" />
            <input type="range" min="0" max="70000" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} className="price-slider" />
          </div>
          <p className="price-label">Price: ₹{priceMin} - ₹{priceMax}</p>
        </div>

        <div className="filter-section">
          <h4 className="filter-title">COLOR</h4>
          <div className="color-swatches">
            {colors.map((color, idx) => (
              <button
                key={idx}
                className={`color-swatch ${selectedColor === color ? 'selected' : ''}`}
                style={{ backgroundColor: color, border: color === '#ffffff' ? '2px solid #ccc' : 'none' }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}



function ProductCard({ p }) {
  return (
    <div className="col-6 col-sm-4 col-md-3 mb-4">
      <div className="card product-card h-100 shadow-sm">
        {p.tag && <span className="badge bg-light text-dark position-absolute tag-badge">{p.tag}</span>}
        <div className="image-wrap">
          <img src={p.img} className="card-img-top" alt={p.title} />
        </div>
        <div className="card-body py-2">
          <h6 className="card-title mb-1 small">{p.title}</h6>
          <p className="price mb-1">₹{p.price} <span className="old-price">₹{p.oldPrice}</span></p>
          <div className="d-flex justify-content-between align-items-center">
            <button className="btn btn-sm btn-dark">Add to Cart</button>
            <button className="btn btn-sm btn-outline-secondary">♡</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [showFilter, setShowFilter] = useState(false)
  const [showLogin, setShowLogin] = useState(false)

  return (
    <div>
      <div className="promo-bar text-center py-2">Kick off the New Year with free shipping on orders over Rs. 999!</div>
      <Header onProfileClick={() => setShowLogin(true)} />
      <FilterModal show={showFilter} onClose={() => setShowFilter(false)} />
      <LoginModal show={showLogin} onClose={() => setShowLogin(false)} />
      <FilterModal show={showFilter} onClose={() => setShowFilter(false)} />
      <main className="container py-5">
        <div className="text-center mb-4">
          <h2 className="mb-1">Shop All Products</h2>
          <p className="text-muted small">Curated products for home and gifting</p>
        </div>

        <div className="category-row mb-4">
          <div className="d-flex justify-content-center gap-4 align-items-center flex-wrap">
            <div className="category-arrow">
              <button className="btn btn-light btn-sm p-2"><img src={CaretRightIcon} alt="prev" className="arrow-icon"/></button>
            </div>
            {categories.map((c, idx) => (
              <div key={idx} className="text-center category-item">
                <img src={c.img} alt={c.title} className="rounded-circle category-img" />
                <div className="small text-muted mt-2">{c.title}</div>
              </div>
            ))}
            <div className="category-arrow category-arrow-right">
              <button className="btn btn-light btn-sm p-2"><img src={CaretRightIcon} alt="next" className="arrow-icon"/></button>
            </div>
          </div>
        </div>

        <div className="row mb-3 align-items-center">
          <div className="col-md-6">
            <div className="d-flex align-items-center gap-2">
              <button className="btn btn-outline-secondary btn-sm" onClick={() => setShowFilter(true)}>
                Filters
              </button>
              <select className="form-select form-select-sm w-auto">
                <option>Alphabet a-z</option>
                <option>Price low to high</option>
              </select>
            </div>
          </div>
          <div className="col-md-6 text-end">
            <div className="btn-group" role="group">
              <button className="btn btn-sm"><img src={Group196Icon} alt="icon" style={{height:20}}/></button>
            </div>
          </div>
        </div>

        <div className="row">
          {products.map(p => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App

import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header className="site-header">
        <div className="header-inner">
          <div className="logo">
            Mainframe <span>Landing</span>
          </div>
          <nav className="main-nav">
            <ul>
              <li><a href="#">Trang chủ</a></li>
              <li><a href="#">Sản phẩm</a></li>
              <li><a href="#">Giới thiệu</a></li>
              <li><a href="#">Liên hệ</a></li>
            </ul>
          </nav>
          <div className="header-actions">
            <input id="searchInput" type="text" placeholder="Tìm kiếm..." />
            <button className="cart-btn">
              🛒 <span className="cart-count">0</span>
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>Chào mừng đến với Mainframe</h1>
          <p>Trang đích hiện đại, nhanh và dễ dùng.</p>
          <button
            className="btn btn-primary btn-block"
            onClick={() => setCount((c) => c + 1)}
          >
            Nhấn vào tôi ({count})
          </button>
        </div>
      </section>

      <section className="products">
        <h2 className="section-title">Sản phẩm nổi bật</h2>
        <div className="product-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="product-card">
              <img
                src="https://via.placeholder.com/300x200"
                alt={`Sản phẩm ${i}`}
              />
              <div className="product-info">
                <h3>Sản phẩm {i}</h3>
                <p>Mô tả ngắn gọn cho sản phẩm số {i}.</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

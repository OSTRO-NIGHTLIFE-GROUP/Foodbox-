import React from "react";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="navbar__logo">
            <svg
              className="navbar__logo-icon"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              width="36"
              height="36"
            >
              <rect width="40" height="40" rx="8" fill="#D92D2D" />
              <path
                d="M10 28V18l10-8 10 8v10a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z"
                fill="#fff"
              />
              <rect x="16" y="22" width="8" height="8" rx="1" fill="#D92D2D" />
            </svg>
            <span className="navbar__logo-text">
              FOODBOX <strong>OSTRO</strong>
            </span>
          </div>
          <p className="footer__tagline">
            OSTRO Foodbox makes delicious, creative, high-quality, delicious food boxes to customers in Phnom Penh City for breakfast, lunch, and dinner boxes. We serve you with the best service/product. Call now to order and we will deliver your order to your place!
          </p>
        </div>

        <div className="footer__links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#hero">Home</a>
            </li>
            <li>
              <a href="#categories">Menu</a>
            </li>
            <li>
              <a href="#popular">Categories</a>
            </li>
            <li>
              <a href="#how-it-works">Offers</a>
            </li>
            <li>
              <a href="#footer">Track Order</a>
            </li>
          </ul>
        </div>

        <div className="footer__social">
          <h4>Social Media</h4>
          <div className="footer__social-icons">
            <a href="https://web.facebook.com/foodboxostro" aria-label="Facebook" className="footer__social-link">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="24"
                height="24"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/foodbox_ostro/" aria-label="Instagram" className="footer__social-link">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="24"
                height="24"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1.5"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
            <a href="https://www.tiktok.com/@foodbox.ostro7?is_from_webapp=1&sender_device=pc" aria-label="TikTok" className="footer__social-link">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width="24"
                height="24"
              >
                <path d="M12.53.02C13.84 0 15.14.01 16.44.04c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.25-.71 4.46-2.15 6.16-1.55 1.83-4.01 2.75-6.38 2.37-2.67-.42-4.9-2.28-5.83-4.81-.62-1.7-.62-3.62-.06-5.32.74-2.27 2.45-4.14 4.7-4.92 1.46-.5 3.06-.57 4.56-.25.02 1.37.01 2.75.01 4.12-1.34-.33-2.82-.1-3.95.69-1.29.91-1.92 2.62-1.42 4.11.45 1.34 1.71 2.32 3.12 2.42 1.51.1 3.01-.58 3.86-1.76.7-1 1.02-2.28 1.04-3.52.05-5.5.03-11.01.03-16.51Z" />
              </svg>
            </a>

          </div>
        </div>

        <div className="footer__contact">
          <h4>Contact Info</h4>
          <ul>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="16"
                height="16"
              >
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              #28 & 30, Street 130, Corner Street 5, Sangkat Psar Kandal 1, Khan Doun Penh Phnom Penh, 12204
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="16"
                height="16"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.8.3 1.5.6 2.2a2 2 0 0 1-.4 2.1L8 9.3a16 16 0 0 0 6.7 6.7l1.3-1.3a2 2 0 0 1 2.1-.4c.7.3 1.5.5 2.2.6a2 2 0 0 1 1.7 2z" />
              </svg>
              +855 93 288 991
            </li>
            <li>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="16"
                height="16"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              order@foodboxostro.com
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__delivery">
        <div className="container footer__delivery-inner">
          <span>Delivery Partners:</span>
          <div className="footer__delivery-logos" style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <img src="/delivery-grab.png" alt="Grab" style={{ height: '24px', objectFit: 'contain' }} />
            <img src="/delivery-egets.png" alt="eGets" style={{ height: '24px', objectFit: 'contain' }} />
            <img src="/wownow-logo-no-frame.png" alt="WOWNOW" style={{ height: '24px', objectFit: 'contain' }} />
            <img src="/delivery-foodpanda.png" alt="foodpanda" style={{ height: '24px', objectFit: 'contain' }} />
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>
            &copy; 2026 Foodbox OSTRO — Part of the Ostro Nightlife Group. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

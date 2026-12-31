import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { ROUTES } from '../../app/router/routePaths';

export default function CustomerFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to={ROUTES.HOME} className="brand-link brand-logo-stack" style={{ marginBottom: '0.75rem' }} aria-label="SHUBAMASTHU GDK Home">
              <img
                src="/shubamasthu_logo.png"
                alt="SHUBAMASTHU Shopping Mall"
                style={{ height: 68, width: 'auto', objectFit: 'contain', display: 'block' }}
              />
              <span className="brand-logo-sub brand-logo-sub--light brand-logo-sub--footer">GDK</span>
            </Link>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: '#c8c0b6', maxWidth: 280 }}>
              Contemporary Indian clothing, handloom sarees, tailored menswear, and organic kids
              apparel — designed, owned, and fulfilled directly by SHUBAMASTHU.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '1rem', fontSize: '0.8rem' }}>
              <span className="flex items-center gap-2"><ShieldCheck size={15} color="#f5c976" /> 100% Original Products</span>
              <span className="flex items-center gap-2"><Truck size={15} color="#f5c976" /> Pan-India Insured Delivery</span>
              <span className="flex items-center gap-2"><RotateCcw size={15} color="#f5c976" /> 14-Day Easy Returns</span>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Online Shopping</h3>
            <ul className="footer-links">
              <li><Link to="/category/men">Men</Link></li>
              <li><Link to="/category/women">Women</Link></li>
              <li><Link to="/category/kids">Kids</Link></li>
              <li><Link to="/category/ethnic-wear">Ethnic Wear</Link></li>
              <li><Link to="/category/western-wear">Western Wear</Link></li>
              <li><Link to="/category/occasion-wear">Occasion Wear</Link></li>
              <li><Link to={ROUTES.OFFERS}>Offers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Customer Policies</h3>
            <ul className="footer-links">
              <li><Link to={ROUTES.SUPPORT.CONTACT}>Contact Us</Link></li>
              <li><Link to={ROUTES.SUPPORT.FAQ}>FAQ</Link></li>
              <li><Link to={ROUTES.POLICIES.SHIPPING}>Shipping Policy</Link></li>
              <li><Link to={ROUTES.POLICIES.RETURNS}>Return &amp; Exchange</Link></li>
              <li><Link to={ROUTES.POLICIES.REFUNDS}>Refund Policy</Link></li>
              <li><Link to={ROUTES.POLICIES.PRIVACY}>Privacy Policy</Link></li>
              <li><Link to={ROUTES.POLICIES.TERMS}>Terms of Use</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Your Account</h3>
            <ul className="footer-links">
              <li><Link to={ROUTES.ACCOUNT}>Account Overview</Link></li>
              <li><Link to={ROUTES.MY_ORDERS}>My Orders</Link></li>
              <li><Link to={ROUTES.WISHLIST}>Wishlist</Link></li>
              <li><Link to={ROUTES.ADDRESS_BOOK}>Saved Addresses</Link></li>
              <li><Link to={ROUTES.SUPPORT.TICKETS}>Support Tickets</Link></li>
              <li><Link to={ROUTES.POLICIES.ABOUT}>About SHUBAMASTHU</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact &amp; App</h3>
            <ul className="footer-links">
              <li>care@shubamasthu.in</li>
              <li>+91 80 4123 8900</li>
              <li>Mon–Sat, 9:30 AM – 7:00 PM IST</li>
              <li style={{ marginTop: '0.5rem', color: '#f5c976', fontWeight: 600 }}>Payments Accepted</li>
              <li className="text-xs">UPI &middot; Cards &middot; Net Banking &middot; COD</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} SHUBAMASTHU Retail Pvt. Ltd. All rights reserved.</span>
          <span>Made in India &middot; INR (&#8377;) &middot; Asia/Kolkata</span>
        </div>
      </div>
    </footer>
  );
}

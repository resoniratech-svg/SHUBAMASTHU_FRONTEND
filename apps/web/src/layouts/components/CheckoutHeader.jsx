import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { ROUTES } from '../../app/router/routePaths';

export default function CheckoutHeader({ activeStep = 'bag' }) {
  const steps = [
    { id: 'bag', label: 'BAG', to: ROUTES.CART },
    { id: 'address', label: 'ADDRESS', to: ROUTES.CHECKOUT_ADDRESS },
    { id: 'payment', label: 'PAYMENT', to: ROUTES.CHECKOUT_PAYMENT },
  ];
  const activeIndex = steps.findIndex((s) => s.id === activeStep);

  return (
    <header className="checkout-top-header">
      <div className="container checkout-top-inner">
        <Link to={ROUTES.HOME} className="brand-link brand-logo-stack" aria-label="SHUBAMASTHU GDK Home">
          <img
            src="/shubamasthu_logo.png"
            alt="SHUBAMASTHU Shopping Mall"
            className="brand-logo-img"
          />
          <span className="brand-logo-sub">GDK</span>
        </Link>

        <nav className="checkout-stepper" aria-label="Checkout progress">
          {steps.map((step, idx) => (
            <div key={step.id} className="checkout-stepper-item">
              <Link
                to={step.to}
                className={`checkout-stepper-label ${
                  idx === activeIndex ? 'active' : idx < activeIndex ? 'done' : ''
                }`}
              >
                {step.label}
              </Link>
              {idx < steps.length - 1 ? (
                <span
                  className={`checkout-stepper-line ${idx < activeIndex ? 'done' : ''}`}
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ))}
        </nav>

        <div className="checkout-secure-badge">
          <ShieldCheck size={20} strokeWidth={2} />
          <span>100% SECURE</span>
        </div>
      </div>
    </header>
  );
}

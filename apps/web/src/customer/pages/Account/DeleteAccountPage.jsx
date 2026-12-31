import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Gift, Heart, PackageX, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { ROUTES } from '../../../app/router/routePaths';
import AccountShell from '../../components/AccountShell';

export default function DeleteAccountPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const [agreed, setAgreed] = useState(false);

  const firstName = user?.name ? user.name.trim().split(/\s+/)[0] : 'Customer';

  const handleDeleteAnyway = () => {
    if (!agreed) return;
    logout();
    showToast('Account deletion requested (Demo mode — signed out)', 'info');
    navigate(ROUTES.HOME, { replace: true });
  };

  return (
    <AccountShell>
      <div className="myntra-del-shell">
        <div className="myntra-del-topbar">
          <h2>Delete Account</h2>
        </div>

        <div className="myntra-del-body">
          <div className="myntra-del-hero">
            <div>
              <h3>
                {firstName},
                <br />
                Is this goodbye?
              </h3>
              <p>Are you sure you don&apos;t want to reconsider?</p>
            </div>
            <div className="myntra-del-hero-art" aria-hidden="true">
              <Heart size={42} strokeWidth={1.6} />
            </div>
          </div>

          <div className="myntra-del-info-card">
            <div className="myntra-del-info-head">We will be sad to see you go!</div>

            <div className="myntra-del-benefit-row">
              <div className="myntra-del-art-circle" aria-hidden="true">
                <ShoppingBag size={28} strokeWidth={1.6} />
              </div>
              <div>
                <strong>You&apos;ll lose your benefits</strong>
                <p>
                  Your order history, saved addresses, coupons and account preferences will be
                  permanently removed,{' '}
                  <Link to={ROUTES.SUPPORT.HELP}>Know more.</Link>
                </p>
              </div>
            </div>

            <div className="myntra-del-split-grid">
              <div className="myntra-del-split-col">
                <div className="myntra-del-art-circle is-amber" aria-hidden="true">
                  <PackageX size={24} strokeWidth={1.6} />
                </div>
                <strong>Your order history will get deleted</strong>
                <p>
                  Any pending orders, exchanges, returns or refunds will no longer be
                  accessible via your account, <Link to={ROUTES.SUPPORT.HELP}>Know more.</Link>
                </p>
              </div>

              <div className="myntra-del-split-col">
                <div className="myntra-del-art-circle is-rose" aria-hidden="true">
                  <Gift size={24} strokeWidth={1.6} />
                </div>
                <strong>Welcome offers won&apos;t repeat</strong>
                <p>
                  New user perks are reserved for your first sign-up and cannot be claimed
                  again by recreating an account with the same email or phone number.
                </p>
              </div>
            </div>
          </div>

          <label className="myntra-del-agree">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>I agree to all the terms and conditions*</span>
          </label>

          <div className="myntra-del-actions">
            <button
              type="button"
              className={`myntra-del-btn-outline ${agreed ? 'ready' : ''}`}
              disabled={!agreed}
              onClick={handleDeleteAnyway}
            >
              DELETE ANYWAY
            </button>
            <button
              type="button"
              className="myntra-del-btn-keep"
              onClick={() => navigate(ROUTES.ACCOUNT)}
            >
              KEEP ACCOUNT
            </button>
          </div>
        </div>
      </div>
    </AccountShell>
  );
}

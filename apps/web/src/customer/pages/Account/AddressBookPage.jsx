import { useState } from 'react';
import { useAuth } from '../../../app/providers/AuthProvider';
import { useToast } from '../../../app/providers/ToastProvider';
import { deleteAddress, listAddresses, saveAddress } from '../../../services/mockStore';
import AccountShell from '../../components/AccountShell';

const EMPTY_FORM = {
  fullName: '',
  phone: '',
  postalCode: '',
  state: '',
  house: '',
  street: '',
  locality: '',
  city: '',
  label: 'home',
  openSaturday: false,
  openSunday: false,
  isDefault: false,
};

function AddressCard({ address, onEdit, onRemove }) {
  const tagLabel = address.label === 'office' || address.label === 'work' ? 'OFFICE' : 'HOME';

  return (
    <article className="myntra-addr-card">
      <div className="myntra-addr-body">
        <div className="myntra-addr-head">
          <strong>{address.fullName}</strong>
          <span className="myntra-addr-tag">{tagLabel}</span>
        </div>

        <p className="myntra-addr-lines">
          {address.line1}
          {address.line2 ? (
            <>
              <br />
              {address.line2}
            </>
          ) : null}
          <br />
          {address.city} - {address.postalCode}
          <br />
          {address.state}
        </p>

        <div className="myntra-addr-mobile">Mobile: {address.phone}</div>
      </div>

      <div className="myntra-addr-actions">
        <button type="button" onClick={() => onEdit(address)}>
          EDIT
        </button>
        <button type="button" onClick={() => onRemove(address.id)}>
          REMOVE
        </button>
      </div>
    </article>
  );
}

export default function AddressBookPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [addresses, setAddresses] = useState(listAddresses);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const defaultAddress = addresses.find((a) => a.isDefault) || addresses[0] || null;
  const otherAddresses = addresses.filter((a) => defaultAddress && a.id !== defaultAddress.id);

  const openAddModal = () => {
    setForm({
      ...EMPTY_FORM,
      fullName: user?.name || '',
      phone: user?.phone ? user.phone.replace(/\D/g, '').slice(-10) : '',
      isDefault: addresses.length === 0,
    });
    setModalOpen(true);
  };

  const openEditModal = (address) => {
    const normalizedType =
      address.label === 'office' || address.label === 'work' ? 'office' : 'home';
    setForm({
      id: address.id,
      fullName: address.fullName || '',
      phone: (address.phone || '').replace(/\D/g, '').slice(-10),
      postalCode: address.postalCode || '',
      state: address.state || '',
      house: address.house || address.line1 || '',
      street: address.street || address.line2 || '',
      locality: address.locality || '',
      city: address.city || '',
      label: normalizedType,
      openSaturday: Boolean(address.openSaturday),
      openSunday: Boolean(address.openSunday),
      isDefault: Boolean(address.isDefault),
    });
    setModalOpen(true);
  };

  const handleRemove = (id) => {
    setAddresses(deleteAddress(id));
    showToast('Address removed', 'info');
  };

  const isFormValid =
    form.fullName.trim().length >= 2 &&
    /^\d{10}$/.test(form.phone) &&
    /^\d{6}$/.test(form.postalCode) &&
    form.state.trim().length >= 2 &&
    form.house.trim().length >= 1 &&
    form.street.trim().length >= 2 &&
    form.locality.trim().length >= 2 &&
    form.city.trim().length >= 2;

  const handleSave = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const line1Parts = [form.house.trim(), form.street.trim()].filter(Boolean);
    const payload = {
      ...(form.id ? { id: form.id } : {}),
      fullName: form.fullName.trim(),
      phone: form.phone,
      line1: line1Parts.join(', '),
      line2: form.locality.trim(),
      house: form.house.trim(),
      street: form.street.trim(),
      locality: form.locality.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      postalCode: form.postalCode,
      country: 'India',
      label: form.label,
      openSaturday: form.label === 'office' ? form.openSaturday : false,
      openSunday: form.label === 'office' ? form.openSunday : false,
      isDefault: form.isDefault,
    };

    setAddresses(saveAddress(payload));
    setModalOpen(false);
    showToast(form.id ? 'Address updated' : 'Address added', 'success');
  };

  return (
    <AccountShell>
      <div className="myntra-addr-header">
        <h2>Saved Addresses</h2>
        <button type="button" className="myntra-addr-add-btn" onClick={openAddModal}>
          + ADD NEW ADDRESS
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="myntra-subpage-card">
          <p className="text-sm text-muted" style={{ margin: 0 }}>
            No saved addresses yet. Add one for faster checkout.
          </p>
        </div>
      ) : (
        <>
          {defaultAddress ? (
            <section className="myntra-addr-section">
              <h3 className="myntra-addr-section-title">DEFAULT ADDRESS</h3>
              <AddressCard
                address={defaultAddress}
                onEdit={openEditModal}
                onRemove={handleRemove}
              />
            </section>
          ) : null}

          {otherAddresses.length > 0 ? (
            <section className="myntra-addr-section">
              <h3 className="myntra-addr-section-title">OTHER ADDRESSES</h3>
              <div className="myntra-addr-list">
                {otherAddresses.map((addr) => (
                  <AddressCard
                    key={addr.id}
                    address={addr}
                    onEdit={openEditModal}
                    onRemove={handleRemove}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}

      {modalOpen ? (
        <div
          className="myntra-addr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={form.id ? 'Edit Address' : 'Add New Address'}
          onClick={() => setModalOpen(false)}
        >
          <form
            className="myntra-addr-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSave}
            noValidate
          >
            <div className="myntra-addr-modal-title">
              {form.id ? 'EDIT ADDRESS' : 'ADD NEW ADDRESS'}
            </div>

            <div className="myntra-addr-modal-scroll">
              <div className="myntra-addr-modal-section">
                <input
                  type="text"
                  className="myntra-underline-input"
                  placeholder="Name *"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  className="myntra-underline-input"
                  placeholder="Mobile *"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })
                  }
                />
              </div>

              <div className="myntra-addr-modal-gap" />

              <div className="myntra-addr-modal-section">
                <div className="myntra-underline-row">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    className="myntra-underline-input"
                    placeholder="Pincode *"
                    value={form.postalCode}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        postalCode: e.target.value.replace(/\D/g, '').slice(0, 6),
                      })
                    }
                  />
                  <input
                    type="text"
                    className="myntra-underline-input"
                    placeholder="State *"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                  />
                </div>

                <input
                  type="text"
                  className="myntra-underline-input"
                  placeholder="House Number/Tower/Block*"
                  value={form.house}
                  onChange={(e) => setForm({ ...form, house: e.target.value })}
                />

                <input
                  type="text"
                  className="myntra-underline-input"
                  placeholder="Address (Building, Street, Area) *"
                  value={form.street}
                  onChange={(e) => setForm({ ...form, street: e.target.value })}
                />

                <input
                  type="text"
                  className="myntra-underline-input"
                  placeholder="Locality/ Town *"
                  value={form.locality}
                  onChange={(e) => setForm({ ...form, locality: e.target.value })}
                />

                <input
                  type="text"
                  className="myntra-underline-input"
                  placeholder="City/ District *"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>

              <div className="myntra-addr-modal-gap" />

              <div className="myntra-addr-modal-section">
                <div className="myntra-addr-type-label">Type of Address *</div>
                <div className="myntra-addr-radios">
                  <label className="myntra-addr-radio">
                    <input
                      type="radio"
                      name="addr-type"
                      value="home"
                      checked={form.label === 'home'}
                      onChange={() => setForm({ ...form, label: 'home' })}
                    />
                    <span>Home</span>
                  </label>

                  <label className="myntra-addr-radio">
                    <input
                      type="radio"
                      name="addr-type"
                      value="office"
                      checked={form.label === 'office'}
                      onChange={() => setForm({ ...form, label: 'office' })}
                    />
                    <span>Office</span>
                  </label>
                </div>

                {form.label === 'office' ? (
                  <div className="myntra-addr-weekends">
                    <div className="myntra-addr-type-label">
                      Is your office open on weekends?
                    </div>
                    <label className="myntra-addr-check">
                      <input
                        type="checkbox"
                        checked={form.openSaturday}
                        onChange={(e) =>
                          setForm({ ...form, openSaturday: e.target.checked })
                        }
                      />
                      <span>Open on Saturday</span>
                    </label>
                    <label className="myntra-addr-check">
                      <input
                        type="checkbox"
                        checked={form.openSunday}
                        onChange={(e) =>
                          setForm({ ...form, openSunday: e.target.checked })
                        }
                      />
                      <span>Open on Sunday</span>
                    </label>
                  </div>
                ) : null}

                <div className="myntra-addr-divider" />

                <label className="myntra-addr-check">
                  <input
                    type="checkbox"
                    checked={form.isDefault}
                    onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                  />
                  <span>Make this as my default address</span>
                </label>
              </div>
            </div>

            <div className="myntra-addr-modal-footer">
              <button
                type="button"
                className="myntra-addr-btn-cancel"
                onClick={() => setModalOpen(false)}
              >
                CANCEL
              </button>
              <button
                type="submit"
                className={`myntra-addr-btn-save ${isFormValid ? 'ready' : ''}`}
                disabled={!isFormValid}
              >
                SAVE
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </AccountShell>
  );
}

import { useEffect, useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { coverUrls, getTemplate } from '@shared/catalog';
import { PASSWORD_MAX, PASSWORD_MIN, type Address, type Customer, type CustomerOrder } from '@shared/account';
import { courierTrackingUrl } from '@shared/admin';
import { formatMoney, SHIPPING } from '@shared/pricing';
import type { OrderStatus } from '@shared/types';
import { IconBook, IconCheck, IconLock, IconTruck } from '../components/Doodles';
import { ADDRESS_LISTS, useAddressAssist } from '../components/AddressAssist';
import { Button, LinkButton } from '../components/Kit';
import { api, ApiError } from '../lib/api';
import { useAuth } from '../store/auth';
import { toast } from '../store/toast';
import { optionSummary } from './Cart';
import './commerce.css';
import './Account.css';

const BUILT_SUPPORT_EMAIL = (import.meta.env.VITE_SUPPORT_EMAIL as string | undefined) || null;

/** The support address, from the server's settings (so it needs no rebuild), or the build. */
function useSupportEmail() {
  const [email, setEmail] = useState<string | null>(BUILT_SUPPORT_EMAIL);
  useEffect(() => { api.authConfig().then(c => c.supportEmail && setEmail(c.supportEmail), () => undefined); }, []);
  return email;
}

const TABS = [
  { key: 'orders', label: 'My orders', icon: IconTruck },
  { key: 'profile', label: 'Profile & address', icon: IconBook },
  { key: 'security', label: 'Password', icon: IconLock },
] as const;

const STAGES = ['Order received', 'Printing & binding', 'On its way', 'Delivered'];

/** What each internal status means to the person who ordered. `stage` indexes STAGES; null has no progress bar. */
const STATUS: Record<OrderStatus, { label: string; stage: number | null; tone: string }> = {
  awaiting_files: { label: 'Upload incomplete', stage: null, tone: 'warn' },
  received: { label: 'Order received', stage: 0, tone: 'info' },
  ready_to_print: { label: 'Order received', stage: 0, tone: 'info' },
  printing: { label: 'Printing & binding', stage: 1, tone: 'info' },
  binding: { label: 'Printing & binding', stage: 1, tone: 'info' },
  quality_check: { label: 'Printing & binding', stage: 1, tone: 'info' },
  packed: { label: 'Printing & binding', stage: 1, tone: 'info' },
  shipped: { label: 'On its way', stage: 2, tone: 'info' },
  delivered: { label: 'Delivered', stage: 3, tone: 'good' },
  on_hold: { label: 'On hold', stage: null, tone: 'warn' },
  cancelled: { label: 'Cancelled', stage: null, tone: 'off' },
  returned: { label: 'Returned', stage: null, tone: 'off' },
};

const date = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function OrderCard({ order, supportEmail }: { order: CustomerOrder; supportEmail: string | null }) {
  const status = STATUS[order.status];
  const d = order.delivery;
  return (
    <li className="acct-order sketch">
      <header className="acct-order__head">
        <div><span>Order</span><strong className="mono">{order.id}</strong></div>
        <div><span>Placed</span><strong>{date(order.createdAt)}</strong></div>
        <div><span>Total</span><strong>{formatMoney(order.totals.total)}</strong></div>
        <p className={`acct-status acct-status--${status.tone}`}>{status.label}</p>
      </header>

      <ul className="acct-order__items">
        {order.items.map((item, i) => {
          const tpl = getTemplate(item.templateSlug);
          return (
            <li key={i}>
              {tpl?.hasCoverArt ? <img src={coverUrls(item.templateSlug).small} alt="" loading="lazy" /> : <span className="acct-order__blank dot-paper" />}
              <div>
                <strong>{item.qty > 1 ? `${item.qty} × ` : ''}{item.title}</strong>
                <span>{optionSummary(item)}</span>
              </div>
              <b>{formatMoney(item.unitPrice * item.qty)}</b>
            </li>
          );
        })}
      </ul>

      <details className="acct-order__more">
        <summary>Track & order details</summary>
        {status.stage !== null && (
          <ol className="acct-track">
            {STAGES.map((label, i) => (
              <li key={label} className={i <= status.stage! ? 'is-done' : ''}>
                <span>{i <= status.stage! ? <IconCheck width={14} /> : i + 1}</span>{label}
              </li>
            ))}
          </ol>
        )}
        {order.status === 'awaiting_files' && <p>Your pages didn’t finish uploading, so this order won’t be printed. Please place it again.</p>}
        {order.trackingNumber && (
          <p className="acct-order__tracking">
            {order.carrier} · tracking number <strong>{order.trackingNumber}</strong>
            {order.carrier && courierTrackingUrl(order.carrier, order.trackingNumber) && (
              <> · <a className="text-link" href={courierTrackingUrl(order.carrier, order.trackingNumber)!} target="_blank" rel="noreferrer">Track your parcel ↗</a></>
            )}
          </p>
        )}
        <div className="acct-order__cols">
          <div>
            <h3>Delivering to</h3>
            <p>{d.name}<br />{d.address1}{d.address2 ? `, ${d.address2}` : ''}<br />{d.city}, {d.state} {d.postalCode}<br />{d.country} · {d.phone}</p>
          </div>
          <div>
            <h3>Payment</h3>
            <p>
              {order.paymentMethod === 'cod' ? 'Cash on delivery' : 'Online'}<br />
              Diaries {formatMoney(order.totals.subtotal)}<br />
              {order.totals.bundleDiscount + order.totals.promoDiscount > 0 && <>Discount −{formatMoney(order.totals.bundleDiscount + order.totals.promoDiscount)}<br /></>}
              {SHIPPING[order.totals.shippingMethod].label} delivery {order.totals.shipping ? formatMoney(order.totals.shipping) : 'free'}
            </p>
          </div>
        </div>
        {supportEmail && <a className="text-link" href={`mailto:${supportEmail}?subject=Order ${order.id}`}>Get help with this order</a>}
      </details>
    </li>
  );
}

function Orders() {
  const [orders, setOrders] = useState<CustomerOrder[] | null>(null);
  const [error, setError] = useState('');
  const supportEmail = useSupportEmail();

  useEffect(() => { api.myOrders().then(r => setOrders(r.orders), e => setError(e.message)); }, []);

  if (error) return <p className="acct-card sketch" role="alert">{error}</p>;
  if (!orders) return <div className="acct-loading"><span className="loader" aria-label="Loading your orders" /></div>;
  if (!orders.length) {
    return (
      <div className="acct-card acct-card--empty sketch">
        <h2>No orders yet</h2>
        <p>When you order a diary, you can follow it here.</p>
        <LinkButton to="/templates" lines>Start a diary</LinkButton>
      </div>
    );
  }
  return <ul className="acct-orders">{orders.map(o => <OrderCard key={o.id} order={o} supportEmail={supportEmail} />)}</ul>;
}

/** Shared submit handling for the two account forms. */
function useAccountForm(save: () => Promise<{ user: Customer }>, done: string, after?: () => void) {
  const signedIn = useAuth(s => s.signedIn);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    try {
      signedIn((await save()).user);
      after?.();
      toast(done);
    } catch (err) {
      if (err instanceof ApiError && err.fields) setErrors(err.fields);
      else toast(err instanceof Error ? err.message : 'Couldn’t save — please try again.', 'error');
    }
    setBusy(false);
  };
  return { errors, busy, submit };
}

function Field({ id, label, error, className = '', ...props }: InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; error?: string }) {
  return (
    <div className={`field ${className}`}>
      <label className="field__label" htmlFor={`acct-${id}`}>{label}</label>
      <input {...props} id={`acct-${id}`} className="input" aria-invalid={error ? true : undefined} />
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}

const NO_ADDRESS: Address = { address1: '', address2: '', city: '', state: '', postalCode: '', country: 'India' };

function Profile({ user }: { user: Customer }) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState<Address>(user.address ?? NO_ADDRESS);
  const { errors, busy, submit } = useAccountForm(() => api.saveProfile({ name, phone, address }), 'Your details are saved');

  const assist = useAddressAssist(address, patch => setAddress(a => ({ ...a, ...patch })));
  const line = (key: keyof Address, label: string, autoComplete: string, className?: string, extra: { list?: string; inputMode?: 'numeric' } = {}) => (
    <Field id={key} label={label} className={className} autoComplete={autoComplete} error={errors[key]} {...extra}
      value={address[key] ?? ''} onChange={e => setAddress(a => ({ ...a, [key]: e.target.value }))} />
  );

  return (
    <form className="acct-card sketch" onSubmit={submit} noValidate>
      <h2>Your details</h2>
      <div className="form-grid">
        <Field id="name" label="Full name" autoComplete="name" value={name} error={errors.name} onChange={e => setName(e.target.value)} />
        <Field id="phone" label="Phone" type="tel" autoComplete="tel" value={phone} error={errors.phone} onChange={e => setPhone(e.target.value)} />
        <Field id="email" label={user.hasGoogle ? 'Email (signed in with Google)' : 'Email'} className="form-grid__full" value={user.email} readOnly />
      </div>
      <h2>Delivery address</h2>
      <p>We fill this in for you at checkout.</p>
      <div className="form-grid">
        {assist.locate}
        {line('address1', 'House / flat no., building, street', 'address-line1', 'form-grid__full')}
        {line('address2', 'Area, landmark (optional)', 'address-line2', 'form-grid__full', { list: ADDRESS_LISTS.address2 })}
        <div>
          {line('postalCode', 'PIN / postal code', 'postal-code', undefined, { inputMode: 'numeric' })}
          {assist.pinNote}
        </div>
        {line('city', 'City', 'address-level2', undefined, { list: ADDRESS_LISTS.city })}
        {line('state', 'State', 'address-level1', undefined, { list: ADDRESS_LISTS.state })}
        {line('country', 'Country', 'country-name', undefined, { list: ADDRESS_LISTS.country })}
      </div>
      {assist.lists}
      <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save details'}</Button>
    </form>
  );
}

function Security({ user }: { user: Customer }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const { errors, busy, submit } = useAccountForm(
    () => api.changePassword({ current, next }), 'Password saved', () => { setCurrent(''); setNext(''); },
  );
  return (
    <form className="acct-card sketch" onSubmit={submit}>
      <h2>{user.hasPassword ? 'Change password' : 'Set a password'}</h2>
      <p>{user.hasPassword ? 'Changing it logs you out on your other devices.' : 'You sign in with Google. Add a password if you also want to log in with your email.'}</p>
      <div className="form-grid">
        {user.hasPassword && (
          <Field id="current" label="Current password" type="password" className="form-grid__full" autoComplete="current-password" required
            value={current} error={errors.current} onChange={e => setCurrent(e.target.value)} />
        )}
        <Field id="next" label="New password" type="password" className="form-grid__full" autoComplete="new-password" required
          minLength={PASSWORD_MIN} maxLength={PASSWORD_MAX} placeholder={`At least ${PASSWORD_MIN} characters`}
          value={next} error={errors.next} onChange={e => setNext(e.target.value)} />
      </div>
      <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save password'}</Button>
    </form>
  );
}

export default function Account() {
  const { user, checked, requireAuth, logout } = useAuth();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const tab = TABS.find(t => t.key === params.get('tab'))?.key ?? 'orders';

  // Ask straight away on arrival; closing the popup leaves the button below.
  useEffect(() => { requireAuth(); }, [requireAuth]);

  if (!checked) return <div className="acct-loading wrap"><span className="loader" aria-label="Loading your account" /></div>;
  if (!user) {
    return (
      <div className="cart-empty wrap">
        <h1>Log in to see your account</h1>
        <p>Your orders and saved details live here.</p>
        <Button onClick={() => requireAuth()}>Log in or sign up</Button>
      </div>
    );
  }

  const signOut = async () => {
    try {
      await logout();
      navigate('/');
      toast('You’re logged out');
    } catch {
      toast('Couldn’t log you out — check your connection', 'error');
    }
  };

  return (
    <div className="acct wrap">
      <header className="acct__head">
        <span className="acct__avatar" aria-hidden>{user.name.charAt(0).toUpperCase()}</span>
        <div>
          <h1>Hi, {user.name.split(' ')[0]}</h1>
          <p>{user.email}</p>
        </div>
      </header>

      <div className="acct__grid">
        <nav className="acct__nav" aria-label="Account">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" aria-current={tab === key ? 'page' : undefined} onClick={() => setParams(key === 'orders' ? {} : { tab: key }, { replace: true })}>
              <Icon width={20} /> {label}
            </button>
          ))}
          <Link to="/diaries"><IconBook width={20} /> My diaries</Link>
          <button type="button" className="acct__logout" onClick={signOut}>Log out</button>
        </nav>
        <section className="acct__body">
          {tab === 'orders' ? <Orders /> : tab === 'profile' ? <Profile key={user.id} user={user} /> : <Security user={user} />}
        </section>
      </div>
    </div>
  );
}

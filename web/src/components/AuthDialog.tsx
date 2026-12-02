import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router';
import { coverUrls, COVERS } from '@shared/catalog';
import { PASSWORD_MAX, PASSWORD_MIN, type Customer } from '@shared/account';
import { api, ApiError } from '../lib/api';
import { useAuth } from '../store/auth';
import { BookMockup } from './BookMockup';
import { IconCheck, IconClose, IconEye, Starburst } from './Doodles';
import { GoogleButton } from './GoogleButton';
import { Button, Logo } from './Kit';
import './AuthDialog.css';

const SHELVES = [['jaipur', 'north-goa', 'amritsar'], ['leh', 'kolkata', 'alappuzha']];

/** The left half: covers standing on two shelves. */
function Bookshelf() {
  return (
    <aside className="auth__art grid-paper">
      <Logo className="auth__logo" />
      <div className="auth__shelves" aria-hidden>
        {SHELVES.map((shelf, row) => (
          <div className="auth__shelf" key={row}>
            {shelf.map(slug => (
              <BookMockup eager key={slug} src={coverUrls(slug).small} width="100%" tilt={-18} spineColor={COVERS.find(c => c.slug === slug)?.coverColor} />
            ))}
          </div>
        ))}
        <Starburst className="auth__burst float" color="var(--white)" />
      </div>
      <div className="auth__pitch">
        <p className="auth__tagline">Your trips deserve a spot on the <span className="hl">shelf</span>.</p>
        <ul>
          <li><IconCheck width={16} /> {COVERS.length} hand-illustrated covers</li>
          <li><IconCheck width={16} /> Photos stay on your device until you order</li>
          <li><IconCheck width={16} /> Cash on delivery</li>
        </ul>
      </div>
    </aside>
  );
}

function AuthForm() {
  const signedIn = useAuth(s => s.signedIn);
  const cancel = useAuth(s => s.cancel);
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [values, setValues] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const signup = mode === 'signup';

  useEffect(() => { if (!dialog.current?.open) dialog.current?.showModal(); }, []);

  const finish = async (request: Promise<{ user: Customer }>) => {
    setBusy(true);
    setErrors({});
    setFailure('');
    try {
      signedIn((await request).user);
    } catch (err) {
      if (err instanceof ApiError && err.fields) setErrors(err.fields);
      else setFailure(err instanceof ApiError ? err.message : 'Something went wrong — please try again.');
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    finish(signup ? api.signup(values) : api.login(values));
  };

  const switchTo = (next: typeof mode) => { setMode(next); setErrors({}); setFailure(''); };
  const googleError = useCallback((message: string) => setFailure(message), []);

  const field = (key: keyof typeof values, label: string, props: React.ComponentProps<'input'>) => (
    <div className="field">
      <label className="field__label" htmlFor={`auth-${key}`}>{label}</label>
      <div className="auth__control">
        <input
          id={`auth-${key}`} className="input" required value={values[key]} aria-invalid={errors[key] ? true : undefined}
          onChange={e => setValues(v => ({ ...v, [key]: e.target.value }))} {...props}
        />
        {key === 'password' && (
          <button type="button" className="auth__peek" aria-pressed={show} aria-label="Show password" onClick={() => setShow(s => !s)}><IconEye width={20} /></button>
        )}
      </div>
      {errors[key] && <span className="field__error">{errors[key]}</span>}
    </div>
  );

  return (
    <dialog ref={dialog} className="auth" aria-labelledby="auth-title" onClose={cancel}>
      <Bookshelf />
      <div className="auth__panel">
        <button type="button" className="icon-btn auth__close" aria-label="Close" onClick={cancel}><IconClose width={20} /></button>
        <div className="auth__box">
          <h2 id="auth-title">{signup ? 'Create your account' : 'Welcome back'}</h2>
          <p className="auth__lede">{signup ? 'Save your details and start designing your diary.' : 'Log in to carry on with your diary.'}</p>

          <div className="auth__tabs" role="group" aria-label="Log in or sign up">
            <button type="button" aria-pressed={!signup} onClick={() => switchTo('login')}>Log in</button>
            <button type="button" aria-pressed={signup} onClick={() => switchTo('signup')}>Sign up</button>
          </div>

          <GoogleButton onCredential={credential => finish(api.googleLogin(credential))} onError={googleError} />

          <form className="auth__form" onSubmit={submit}>
            {signup && field('name', 'Full name', { autoComplete: 'name', maxLength: 80, placeholder: 'Your name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 160, placeholder: 'you@example.com' })}
            {field('password', 'Password', {
              type: show ? 'text' : 'password', autoComplete: signup ? 'new-password' : 'current-password', maxLength: PASSWORD_MAX,
              ...(signup ? { minLength: PASSWORD_MIN, placeholder: `At least ${PASSWORD_MIN} characters` } : { placeholder: 'Your password' }),
            })}
            {failure && <p className="auth__failure" role="alert">{failure}</p>}
            <Button type="submit" variant="ink" block disabled={busy}>{busy ? 'One moment…' : signup ? 'Create account' : 'Log in'}</Button>
          </form>

          <p className="auth__fine">We use your details only for your account and your orders.</p>
        </div>
      </div>
    </dialog>
  );
}

/** The log-in / sign-up popup. Render once per layout; `useAuth().requireAuth()` opens it. */
export function AuthDialog() {
  const prompting = useAuth(s => s.prompting);
  const cancel = useAuth(s => s.cancel);
  const { pathname } = useLocation();
  // Leaving the page abandons the popup, so signing in later can't resume an old action.
  useEffect(() => () => cancel(), [pathname, cancel]);
  return prompting ? <AuthForm /> : null;
}

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router';
import { coverUrls, COVERS } from '@shared/catalog';
import { PASSWORD_MAX, PASSWORD_MIN } from '@shared/account';
import { api, ApiError, type AuthResult, type VerifyStep } from '../lib/api';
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

type Mode = 'login' | 'signup' | 'forgot' | 'code';

function AuthForm() {
  const signedIn = useAuth(s => s.signedIn);
  const cancel = useAuth(s => s.cancel);
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<Mode>('signup');
  const [values, setValues] = useState({ name: '', email: '', password: '', code: '' });
  const [step, setStep] = useState<VerifyStep | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState('');
  const [notice, setNotice] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const codeInput = useRef<HTMLInputElement>(null);

  useEffect(() => { if (!dialog.current?.open) dialog.current?.showModal(); }, []);
  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const reset = () => { setErrors({}); setFailure(''); setNotice(''); };
  const switchTo = (next: Mode) => { setMode(next); setStep(null); reset(); setValues(v => ({ ...v, code: '', password: next === 'forgot' ? '' : v.password })); };

  const askForCode = (verify: VerifyStep) => {
    setStep(verify);
    setMode('code');
    setValues(v => ({ ...v, code: '', password: verify.purpose === 'reset' ? '' : v.password }));
    setResendIn(60);
    setNotice(`We emailed a 6-digit code to ${verify.email}. It expires in ${verify.minutes} minutes.`);
    setTimeout(() => codeInput.current?.focus(), 50);
  };

  const run = async (request: () => Promise<AuthResult | { verify: VerifyStep }>) => {
    setBusy(true);
    reset();
    try {
      const result = await request();
      if ('user' in result) signedIn(result.user);
      else askForCode(result.verify);
    } catch (err) {
      // Field problems show under their field; anything else in the box above the button.
      if (err instanceof ApiError && err.fields) setErrors(err.fields);
      else setFailure(err instanceof ApiError ? err.message : 'Something went wrong — please try again.');
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'signup') run(() => api.signup(values));
    else if (mode === 'login') run(() => api.login(values));
    else if (mode === 'forgot') run(() => api.forgotPassword(values.email.trim()));
    else if (step?.purpose === 'reset') run(() => api.resetPassword({ email: step.email, code: values.code, password: values.password }));
    else if (step) run(() => api.verify({ email: step.email, purpose: step.purpose as 'signup' | 'login', code: values.code }));
  };

  const resend = async () => {
    if (!step || resendIn > 0) return;
    reset();
    try {
      const r = await api.resendCode({ email: step.email, purpose: step.purpose });
      askForCode(r.verify);
    } catch (err) {
      setFailure(err instanceof ApiError ? err.message : 'Couldn’t send a new code — please try again.');
    }
  };

  const googleError = useCallback((message: string) => setFailure(message), []);

  const field = (key: keyof typeof values, label: string, props: React.ComponentProps<'input'>) => (
    <div className="field">
      <label className="field__label" htmlFor={`auth-${key}`}>{label}</label>
      <div className="auth__control">
        <input
          id={`auth-${key}`} className="input" required value={values[key]} aria-invalid={errors[key] ? true : undefined}
          onChange={e => setValues(v => ({ ...v, [key]: key === 'code' ? e.target.value.replace(/\D/g, '').slice(0, 6) : e.target.value }))} {...props}
        />
        {key === 'password' && (
          <button type="button" className="auth__peek" aria-pressed={show} aria-label="Show password" onClick={() => setShow(s => !s)}><IconEye width={20} /></button>
        )}
      </div>
      {errors[key] && <span className="field__error">{errors[key]}</span>}
    </div>
  );

  const resetting = mode === 'code' && step?.purpose === 'reset';
  const heading = mode === 'signup' ? 'Create your account' : mode === 'login' ? 'Welcome back' : mode === 'forgot' ? 'Reset your password' : resetting ? 'Choose a new password' : 'Check your email';
  const lede = mode === 'signup' ? 'Save your details and start designing your diary.'
    : mode === 'login' ? 'Log in to carry on with your diary.'
    : mode === 'forgot' ? 'Enter your account email and we’ll send you a code.'
    : '';
  const submitLabel = mode === 'signup' ? 'Create account' : mode === 'login' ? 'Log in' : mode === 'forgot' ? 'Send code' : resetting ? 'Save password & log in' : 'Verify & continue';

  return (
    <dialog ref={dialog} className="auth" aria-labelledby="auth-title" onClose={cancel}>
      <Bookshelf />
      <div className="auth__panel">
        <button type="button" className="icon-btn auth__close" aria-label="Close" onClick={cancel}><IconClose width={20} /></button>
        <div className="auth__box">
          <h2 id="auth-title">{heading}</h2>
          {lede && <p className="auth__lede">{lede}</p>}

          {(mode === 'login' || mode === 'signup') && (
            <>
              <div className="auth__tabs" role="group" aria-label="Log in or sign up">
                <button type="button" aria-pressed={mode === 'login'} onClick={() => switchTo('login')}>Log in</button>
                <button type="button" aria-pressed={mode === 'signup'} onClick={() => switchTo('signup')}>Sign up</button>
              </div>
              <GoogleButton onCredential={credential => run(() => api.googleLogin(credential))} onError={googleError} />
            </>
          )}

          <form className="auth__form" onSubmit={submit}>
            {notice && <p className="auth__notice" role="status">{notice}</p>}
            {mode === 'signup' && field('name', 'Full name', { autoComplete: 'name', maxLength: 80, placeholder: 'Your name' })}
            {mode !== 'code' && field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 160, placeholder: 'you@example.com' })}
            {mode === 'code' && field('code', '6-digit code', { ref: codeInput, inputMode: 'numeric', autoComplete: 'one-time-code', pattern: '\\d{6}', minLength: 6, maxLength: 6, placeholder: '••••••', className: 'input auth__code' })}
            {(mode === 'login' || mode === 'signup' || resetting) && field('password', resetting ? 'New password' : 'Password', {
              type: show ? 'text' : 'password', autoComplete: mode === 'login' ? 'current-password' : 'new-password', maxLength: PASSWORD_MAX,
              ...(mode === 'login' ? { placeholder: 'Your password' } : { minLength: PASSWORD_MIN, placeholder: `At least ${PASSWORD_MIN} characters` }),
            })}
            {mode === 'login' && <button type="button" className="auth__link auth__link--end" onClick={() => switchTo('forgot')}>Forgot password?</button>}
            {failure && <p className="auth__failure" role="alert">{failure}</p>}
            <Button type="submit" variant="ink" block disabled={busy}>{busy ? 'One moment…' : submitLabel}</Button>
            {mode === 'code' && (
              <p className="auth__resend">
                Didn’t get it? Check spam, or{' '}
                <button type="button" className="auth__link" disabled={resendIn > 0} onClick={resend}>{resendIn > 0 ? `send a new code in ${resendIn}s` : 'send a new code'}</button>
              </p>
            )}
            {(mode === 'code' || mode === 'forgot') && (
              <button type="button" className="auth__link" onClick={() => switchTo(step?.purpose === 'signup' ? 'signup' : 'login')}>← Back</button>
            )}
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

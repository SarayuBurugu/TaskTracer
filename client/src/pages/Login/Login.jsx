import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  HiClipboardList,
  HiMail,
  HiLockClosed,
  HiEye,
  HiEyeOff,
  HiCheckCircle,
  HiLightningBolt,
  HiShieldCheck,
} from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';

const features = [
  { icon: <HiCheckCircle />, text: 'Track tasks with priority levels and due dates' },
  { icon: <HiLightningBolt />, text: 'Real-time dashboard with progress insights' },
  { icon: <HiShieldCheck />, text: 'Your data is private and secure' },
];

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    setGlobalError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setIsSubmitting(true);
    try {
      await login(form);
      navigate('/', { replace: true });
    } catch (err) {
      setGlobalError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      {/* ---- LEFT PANEL ---- */}
      <aside className={styles.leftPanel}>
        <div className={styles.leftBrand}>
          <HiClipboardList className={styles.leftLogoIcon} />
          <span className={styles.leftLogoText}>Task<span>Tracker</span></span>
        </div>

        <div className={styles.leftBody}>
          <h2 className={styles.leftTagline}>
            Get things<br /><span>done faster.</span>
          </h2>
          <p className={styles.leftSub}>
            A simple, focused task manager built for people who actually want to ship.
          </p>
          <ul className={styles.featureList}>
            {features.map((f, i) => (
              <li key={i} className={styles.featureItem}>
                <span className={styles.featureDot}>{f.icon}</span>
                {f.text}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.leftFooter}>
          © {new Date().getFullYear()} TaskTracker
        </div>
      </aside>

      {/* ---- RIGHT PANEL ---- */}
      <main className={styles.rightPanel}>
        <div className={styles.formBox}>
          {/* Mobile-only logo */}
          <div className={styles.mobileLogoRow}>
            <HiClipboardList className={styles.mobileLogoIcon} />
            <span className={styles.mobileLogoText}>Task<span>Tracker</span></span>
          </div>

          <h1 className={styles.heading}>Welcome back</h1>
          <p className={styles.subheading}>Sign in to pick up where you left off.</p>

          {globalError && <div className={styles.globalError}>{globalError}</div>}

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-email">Email</label>
              <div className={styles.inputWrapper}>
                <HiMail className={styles.inputIcon} />
                <input
                  id="login-email"
                  type="email"
                  className={`${styles.input} ${errors.email ? styles.error : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  autoComplete="email"
                  autoFocus
                />
              </div>
              {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="login-password">Password</label>
              <div className={styles.inputWrapper}>
                <HiLockClosed className={styles.inputIcon} />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`${styles.input} ${errors.password ? styles.error : ''}`}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.togglePasswordBtn}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <HiEyeOff /> : <HiEye />}
                </button>
              </div>
              {errors.password && <span className={styles.errorMsg}>{errors.password}</span>}
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className={styles.divider}>or</div>

          <p className={styles.switchText}>
            New here?{' '}
            <Link to="/register" className={styles.switchLink}>Create a free account</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;

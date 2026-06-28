import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  HiClipboardList,
  HiUser,
  HiMail,
  HiLockClosed,
  HiEye,
  HiEyeOff,
  HiCheckCircle,
  HiLightningBolt,
  HiShieldCheck,
} from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import styles from '../Login/Login.module.css';

const features = [
  { icon: <HiCheckCircle />, text: 'Set up in under 30 seconds — no credit card needed' },
  { icon: <HiLightningBolt />, text: 'Smart filters and live search to stay focused' },
  { icon: <HiShieldCheck />, text: 'Passwords stored with bcrypt — properly' },
];

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'At least 6 characters please';
    if (form.confirmPassword !== form.password) errs.confirmPassword = "Passwords don't match";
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
      const { name, email, password } = form;
      await register({ name, email, password });
      navigate('/', { replace: true });
    } catch (err) {
      setGlobalError(err.response?.data?.message || 'Registration failed. Please try again.');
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
            Your tasks,<br /><span>organized.</span>
          </h2>
          <p className={styles.leftSub}>
            Join and start managing your work the way it should be — simple, clear, and actually helpful.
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

        <div className={styles.leftFooter}>© {new Date().getFullYear()} TaskTracker</div>
      </aside>

      {/* ---- RIGHT PANEL ---- */}
      <main className={styles.rightPanel}>
        <div className={styles.formBox}>
          <div className={styles.mobileLogoRow}>
            <HiClipboardList className={styles.mobileLogoIcon} />
            <span className={styles.mobileLogoText}>Task<span>Tracker</span></span>
          </div>

          <h1 className={styles.heading}>Create your account</h1>
          <p className={styles.subheading}>Free forever. No hidden catches.</p>

          {globalError && <div className={styles.globalError}>{globalError}</div>}

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="reg-name">Full Name</label>
              <div className={styles.inputWrapper}>
                <HiUser className={styles.inputIcon} />
                <input
                  id="reg-name"
                  type="text"
                  className={`${styles.input} ${errors.name ? styles.error : ''}`}
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  autoFocus
                  autoComplete="name"
                />
              </div>
              {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="reg-email">Email</label>
              <div className={styles.inputWrapper}>
                <HiMail className={styles.inputIcon} />
                <input
                  id="reg-email"
                  type="email"
                  className={`${styles.input} ${errors.email ? styles.error : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  autoComplete="email"
                />
              </div>
              {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="reg-password">Password</label>
              <div className={styles.inputWrapper}>
                <HiLockClosed className={styles.inputIcon} />
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`${styles.input} ${errors.password ? styles.error : ''}`}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  autoComplete="new-password"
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

            <div className={styles.field}>
              <label className={styles.label} htmlFor="reg-confirm">Confirm Password</label>
              <div className={styles.inputWrapper}>
                <HiLockClosed className={styles.inputIcon} />
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  className={`${styles.input} ${errors.confirmPassword ? styles.error : ''}`}
                  placeholder="Same again"
                  value={form.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  autoComplete="new-password"
                />
              </div>
              {errors.confirmPassword && <span className={styles.errorMsg}>{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <div className={styles.divider}>or</div>

          <p className={styles.switchText}>
            Already have an account?{' '}
            <Link to="/login" className={styles.switchLink}>Sign in</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;

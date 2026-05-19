import { useState } from 'react';
import { FiX, FiEye, FiEyeOff, FiMail, FiLock, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { loginUser, registerUser } from '../services/api';

const AuthModal = ({isOpen, mode: initialMode = 'login', onClose }) => {
  if (!isOpen) return null;
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginErrors, setLoginErrors] = useState({});

  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [registerErrors, setRegisterErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateLogin = () => {
    const errs = {};
    if (!loginForm.email) errs.email = 'Email je obavezan';
    else if (!emailRegex.test(loginForm.email)) errs.email = 'Email nije validan';
    if (!loginForm.password) errs.password = 'Lozinka je obavezna';
    return errs;
  };

  const validateRegister = () => {
    const errs = {};
    if (!registerForm.name) errs.name = 'Ime je obavezno';
    else if (registerForm.name.length < 3) errs.name = 'Ime mora imati min. 3 znaka';
    if (!registerForm.email) errs.email = 'Email je obavezan';
    else if (!emailRegex.test(registerForm.email)) errs.email = 'Email nije validan';
    if (!registerForm.password) errs.password = 'Lozinka je obavezna';
    else if (registerForm.password.length < 6) errs.password = 'Lozinka mora imati min. 6 znakova';
    if (!registerForm.confirmPassword) errs.confirmPassword = 'Potvrda lozinke je obavezna';
    else if (registerForm.password !== registerForm.confirmPassword) errs.confirmPassword = 'Lozinke se ne podudaraju';
    return errs;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const errs = validateLogin();
    setLoginErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const user = await loginUser(loginForm.email, loginForm.password);
      if (!user) {
        setLoginErrors({ general: 'Pogrešan email ili lozinka' });
        return;
      }
      login(user);
      toast.success(`Dobrodošli, ${user.name}! 👋`);
      onClose();
    } catch {
      setLoginErrors({ general: 'Greška pri prijavi. Pokušajte ponovo.' });
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const errs = validateRegister();
    setRegisterErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const newUser = await registerUser({
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
      });
      login(newUser);
      toast.success(`Dobrodošli, ${newUser.name}! Registracija uspješna. 🎉`);
      onClose();
    } catch (err) {
      setRegisterErrors({ general: err.message || 'Greška pri registraciji.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-container">
        <button className="modal-close" onClick={onClose}>
          <FiX size={18} />
        </button>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', color: 'var(--brown-deep)', marginBottom: 4 }}>
            {mode === 'login' ? 'Prijava' : 'Registracija'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {mode === 'login' ? 'Prijavite se na vaš račun' : 'Kreirajte novi račun'}
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', background: 'var(--cream)', borderRadius: 10, padding: 4, marginBottom: 28 }}>
          {['login', 'register'].map(tab => (
            <button
              key={tab}
              onClick={() => setMode(tab)}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: 8,
                border: 'none',
                background: mode === tab ? 'var(--brown-rich)' : 'transparent',
                color: mode === tab ? 'white' : 'var(--text-medium)',
                fontWeight: 500,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontFamily: 'Jost, sans-serif',
                letterSpacing: '0.03em',
              }}
            >
              {tab === 'login' ? 'Prijava' : 'Registracija'}
            </button>
          ))}
        </div>

        {/* Login Forma */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {loginErrors.general && (
              <div style={{ padding: '12px 16px', background: '#fff5f5', border: '1px solid #fed7d7', borderRadius: 8, color: '#c53030', fontSize: '0.88rem' }}>
                {loginErrors.general}
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Email</label>
              <div style={{ position: 'relative' }}>
                <FiMail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  className={`form-input ${loginErrors.email ? 'error' : ''}`}
                  style={{ paddingLeft: 40 }}
                  placeholder="vas@email.com"
                  value={loginForm.email}
                  onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                />
              </div>
              {loginErrors.email && <span className="form-error">{loginErrors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Lozinka</label>
              <div style={{ position: 'relative' }}>
                <FiLock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input ${loginErrors.password ? 'error' : ''}`}
                  style={{ paddingLeft: 40, paddingRight: 40 }}
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {loginErrors.password && <span className="form-error">{loginErrors.password}</span>}
            </div>

            <div style={{ marginTop: 4, fontSize: '0.82rem', color: 'var(--text-muted)', background: 'var(--cream)', padding: '10px 14px', borderRadius: 8 }}>
              Demo: <strong>admin@zenica.com</strong> / <strong>admin123</strong>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} disabled={loading}>
              {loading ? 'Prijavljivanje...' : 'Prijavite se'}
            </button>
          </form>
        )}

        {/* Register Forma */}
        {mode === 'register' && (
          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {registerErrors.general && (
              <div style={{ padding: '12px 16px', background: '#fff5f5', border: '1px solid #fed7d7', borderRadius: 8, color: '#c53030', fontSize: '0.88rem' }}>
                {registerErrors.general}
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Ime i prezime</label>
              <div style={{ position: 'relative' }}>
                <FiUser size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className={`form-input ${registerErrors.name ? 'error' : ''}`}
                  style={{ paddingLeft: 40 }}
                  placeholder="Vaše ime"
                  value={registerForm.name}
                  onChange={e => setRegisterForm({ ...registerForm, name: e.target.value })}
                />
              </div>
              {registerErrors.name && <span className="form-error">{registerErrors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <div style={{ position: 'relative' }}>
                <FiMail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  className={`form-input ${registerErrors.email ? 'error' : ''}`}
                  style={{ paddingLeft: 40 }}
                  placeholder="vas@email.com"
                  value={registerForm.email}
                  onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })}
                />
              </div>
              {registerErrors.email && <span className="form-error">{registerErrors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Lozinka</label>
              <div style={{ position: 'relative' }}>
                <FiLock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input ${registerErrors.password ? 'error' : ''}`}
                  style={{ paddingLeft: 40, paddingRight: 40 }}
                  placeholder="Min. 6 znakova"
                  value={registerForm.password}
                  onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {registerErrors.password && <span className="form-error">{registerErrors.password}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Potvrdi lozinku</label>
              <div style={{ position: 'relative' }}>
                <FiLock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  className={`form-input ${registerErrors.confirmPassword ? 'error' : ''}`}
                  style={{ paddingLeft: 40 }}
                  placeholder="Ponovite lozinku"
                  value={registerForm.confirmPassword}
                  onChange={e => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                />
              </div>
              {registerErrors.confirmPassword && <span className="form-error">{registerErrors.confirmPassword}</span>}
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }} disabled={loading}>
              {loading ? 'Registracija...' : 'Kreiraj račun'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;

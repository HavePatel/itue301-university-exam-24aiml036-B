import { useState } from 'react';
import { useAuth } from '../components/AuthContext';
import { useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [register, setRegister] = useState(false);
  const [message, setMessage] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setMessage('');
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/${register ? 'register' : 'login'}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, name }),
        }
      );
      const data = await response.json();

      if (!response.ok) throw new Error(data.message || 'Request failed');

      if (register) {
        setRegister(false);
        setMessage('Account created. Please log in.');
        setEmail('');
        setPassword('');
        setName('');
        return;
      }

      if (data.success && data.token) {
        login({
          name: data.user.name,
          email: data.user.email,
          token: data.token,
          role: data.user.role,
        });
        navigate(data.user.role === 'agent' ? '/agent' : '/book');
      } else {
        throw new Error(data.message || 'Login failed');
      }
    } catch (error) {
      setMessage(error.message || 'Error connecting to server');
    }
  };

  const isSuccessMessage = message.startsWith('Account created');

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-brand-icon">📦</div>
        </div>
        <h1 className="login-heading">SwiftParcel</h1>
        <p className="login-description">
          {register
            ? 'Create your SwiftParcel account.'
            : 'Welcome back. Sign in to your account.'}
        </p>

        <form onSubmit={handleLogin} className="login-form">
          {register && (
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                className="sp-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              className="sp-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="sp-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="sp-btn-primary" style={{ width: '100%' }}>
            {register ? 'Create Account' : 'Login'}
          </button>
        </form>

        <div className="login-actions">
          <button
            type="button"
            onClick={() => {
              setRegister(!register);
              setMessage('');
            }}
            className="sp-btn-secondary"
            style={{ width: '100%' }}
          >
            {register ? 'Have an account? Log in' : 'Create customer account'}
          </button>
        </div>

        {message && (
          <div
            role={isSuccessMessage ? 'status' : 'alert'}
            className={isSuccessMessage ? 'success-message' : 'error-message'}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

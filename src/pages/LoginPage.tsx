import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../lib/store';

interface LoginPageProps {
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
}

export default function LoginPage({
  isLoggedIn,
  setIsLoggedIn,
}: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isLoggedIn) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === ADMIN_EMAIL &&
      password === ADMIN_PASSWORD
    ) {
      setIsLoggedIn(true);
      setError('');
      navigate('/admin/dashboard', { replace: true });
    } else {
      setError('ईमेल किंवा पासवर्ड चुकीचा आहे.');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream-100 px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl bg-white p-7 shadow-cardHover sm:p-9">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-400/15 text-gold-600">
            <Lock size={24} />
          </span>
          <h1 className="mt-4 font-display text-xl font-bold text-brown-900 sm:text-2xl">
            व्यवस्थापन प्रवेश
          </h1>
          <p className="mt-1.5 text-xs text-brown-500">
            केवळ अधिकृत व्यवस्थापकांसाठी
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              ईमेल
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={ADMIN_EMAIL}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-brown-700">
              पासवर्ड
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field"
            />
          </div>
          {error && (
            <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}
          <button type="submit" className="btn-primary w-full !py-3">
            प्रवेश करा
          </button>
        </form>

        <div className="mt-5 rounded-lg bg-cream-100 p-3.5 text-center">
          <p className="text-[11px] font-semibold text-brown-600">
            डेमो प्रवेश: {ADMIN_EMAIL} / {ADMIN_PASSWORD}
          </p>
        </div>

        <div className="mt-4 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brown-600 transition-colors hover:text-brown-900"
          >
            <ArrowLeft size={14} />
            वेबसाइटवर परत जा
          </Link>
        </div>
      </div>
    </div>
  );
}

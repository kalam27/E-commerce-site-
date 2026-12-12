import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export function LoginView() {
  const { login, navigate } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    login(email.trim());
    navigate({ page: 'orders' });
  };

  return (
    <div className="px-5">
      <div className="max-w-[480px] mx-auto my-12 mb-16 bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
        <h1 className="text-[1.65rem] font-extrabold mb-1.5 text-[#070B12]">
          Welcome Back
        </h1>
        <p className="text-[#475569] text-[0.92rem] mb-6">
          Sign in to track your orders and access faster checkout.
        </p>

        {error && (
          <div className="bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] py-2.5 px-3.5 rounded-lg text-[0.88rem] mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="loginEmail" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
              Email Address
            </label>
            <input
              id="loginEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="arjun.mehta@haroba.in"
              className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="loginPassword" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
              Password
            </label>
            <input
              id="loginPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-lg font-semibold text-[0.96rem] bg-[#0066FF] hover:bg-[#1D4ED8] text-white transition-all cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-[#E2E8F0] text-center text-[0.9rem] text-[#475569]">
          New to HAROBA?{' '}
          <button
            type="button"
            onClick={() => navigate({ page: 'register' })}
            className="text-[#0066FF] font-semibold hover:underline cursor-pointer"
          >
            Create an account
          </button>
        </div>
      </div>
    </div>
  );
}

export function RegisterView() {
  const { register, navigate } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    register(name.trim(), email.trim());
    navigate({ page: 'orders' });
  };

  return (
    <div className="px-5">
      <div className="max-w-[480px] mx-auto my-12 mb-16 bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-[0_8px_24px_rgba(15,23,42,0.08)]">
        <h1 className="text-[1.65rem] font-extrabold mb-1.5 text-[#070B12]">
          Create HAROBA Account
        </h1>
        <p className="text-[#475569] text-[0.92rem] mb-6">
          Enjoy express checkout, order history, and warranty tracking.
        </p>

        {error && (
          <div className="bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] py-2.5 px-3.5 rounded-lg text-[0.88rem] mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="regName" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
              Full Name
            </label>
            <input
              id="regName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Rivera"
              className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="regEmail" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
              Email Address
            </label>
            <input
              id="regEmail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
              className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <div className="mb-5">
            <label htmlFor="regPassword" className="block text-[0.88rem] font-semibold mb-1.5 text-[#070B12]">
              Password
            </label>
            <input
              id="regPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full py-2.5 px-3.5 border border-[#E2E8F0] rounded-lg text-[0.94rem] focus:outline-none focus:border-[#0066FF]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-lg font-semibold text-[0.96rem] bg-[linear-gradient(135deg,#0284C7_0%,#0055FF_100%)] hover:brightness-110 text-white transition-all cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-[#E2E8F0] text-center text-[0.9rem] text-[#475569]">
          Already have an account?{' '}
          <button
            type="button"
            onClick={() => navigate({ page: 'login' })}
            className="text-[#0066FF] font-semibold hover:underline cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}

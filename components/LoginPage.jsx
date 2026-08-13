import React, { useState } from 'react';
import { Zap, Mail, Lock, User as UserIcon, Eye, EyeOff, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { login, signup, requestPasswordRecovery, AuthError, MissingIdentityError } from '@netlify/identity';

export default function LoginPage({ onLoginSuccess, onBackToHome }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const resetMessages = () => {
    setError('');
    setNotice('');
  };

  const describeAuthError = (err) => {
    if (err instanceof MissingIdentityError) {
      return 'Identity isn’t enabled for this site yet.';
    }
    if (err instanceof AuthError) {
      switch (err.status) {
        case 401: return 'Invalid email or password.';
        case 403: return 'Signups are currently not allowed.';
        case 404: return 'No account found for that email.';
        case 422: return 'Check your email and password — password may be too weak.';
        default: return err.message || 'Something went wrong. Please try again.';
      }
    }
    return err?.message || 'Something went wrong. Please try again.';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);

    try {
      if (mode === 'login') {
        const user = await login(email, password);
        onLoginSuccess(user);
      } else if (mode === 'signup') {
        const user = await signup(email, password, { full_name: fullName });
        if (user.emailVerified) {
          onLoginSuccess(user);
        } else {
          setNotice('Account created! Check your email to confirm before logging in.');
          setMode('login');
        }
      } else if (mode === 'forgot') {
        await requestPasswordRecovery(email);
        setNotice('If that email exists, a reset link is on its way.');
      }
    } catch (err) {
      setError(describeAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-24 relative overflow-hidden">
      {/* Ambient background glow, consistent with Hero */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
      <div className="glow-effect bg-purple-600/30 -top-20 -left-20" />
      <div className="glow-effect bg-cyan-500/20 bottom-0 right-0" />

      <div className="relative w-full max-w-md">
        {/* Logo / Brand */}
        <button
          onClick={onBackToHome}
          className="flex items-center justify-center gap-3 mb-8 mx-auto group"
        >
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 p-[1px] shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#07090E] rounded-[11px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-400 fill-purple-400/20 group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <span className="text-2xl font-extrabold tracking-tight font-display text-white">
            Hire<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">Up</span>
          </span>
        </button>

        <div className="glass-card rounded-3xl p-7 sm:p-9 shadow-2xl shadow-purple-950/30">
          <h1 className="text-2xl font-bold font-display text-white text-center mb-1.5">
            {mode === 'login' && 'Welcome back'}
            {mode === 'signup' && 'Create your account'}
            {mode === 'forgot' && 'Reset your password'}
          </h1>
          <p className="text-sm text-slate-400 text-center mb-7">
            {mode === 'login' && 'Log in to find creative work or hire top creators.'}
            {mode === 'signup' && 'Join HireUp and start your creative journey.'}
            {mode === 'forgot' && 'Enter your email and we’ll send you a reset link.'}
          </p>

          {error && (
            <div className="mb-5 flex items-start gap-2 text-sm text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {notice && (
            <div className="mb-5 flex items-start gap-2 text-sm text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-3">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Password
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => { resetMessages(); setMode('forgot'); }}
                      className="text-xs text-purple-400 hover:text-purple-300 font-medium"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/[0.05] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="relative group overflow-hidden rounded-xl p-[1px] font-semibold text-sm w-full mt-2 focus:outline-none disabled:opacity-60"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 rounded-xl group-hover:opacity-90 transition-opacity" />
              <span className="relative w-full py-3 rounded-[11px] bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white flex items-center justify-center gap-1.5 transition-all shadow-md shadow-purple-600/30">
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    {mode === 'login' && 'Log In'}
                    {mode === 'signup' && 'Create Account'}
                    {mode === 'forgot' && 'Send Reset Link'}
                    <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </>
                )}
              </span>
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-400">
            {mode === 'login' && (
              <>
                Don't have an account?{' '}
                <button
                  onClick={() => { resetMessages(); setMode('signup'); }}
                  className="text-purple-400 hover:text-purple-300 font-semibold"
                >
                  Sign up
                </button>
              </>
            )}
            {mode === 'signup' && (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => { resetMessages(); setMode('login'); }}
                  className="text-purple-400 hover:text-purple-300 font-semibold"
                >
                  Log in
                </button>
              </>
            )}
            {mode === 'forgot' && (
              <button
                onClick={() => { resetMessages(); setMode('login'); }}
                className="text-purple-400 hover:text-purple-300 font-semibold"
              >
                Back to log in
              </button>
            )}
          </div>
        </div>

        <button
          onClick={onBackToHome}
          className="w-full text-center mt-6 text-sm text-slate-500 hover:text-slate-300 transition-colors"
        >
          &larr; Back to home
        </button>
      </div>
    </div>
  );
}

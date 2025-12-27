
import React, { useState } from 'react';
import { AuthMode, User } from '../types.ts';
import { supabase } from '../services/supabase.ts';

interface AuthProps {
  onAuthSuccess: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'signup') {
        if (!name) throw new Error('Full name is required');
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name }
          }
        });
        if (signUpError) throw signUpError;
        if (data.user) {
          onAuthSuccess({
            id: data.user.id,
            email: data.user.email || '',
            name: data.user.user_metadata?.name || name
          });
        }
      } else {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        if (data.user) {
          onAuthSuccess({
            id: data.user.id,
            email: data.user.email || '',
            name: data.user.user_metadata?.name || 'User'
          });
        }
      }
    } catch (err: any) {
      setError(err.message || 'An authentication error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 sm:mt-24 px-4">
      <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-[#0ea5e9] rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg shadow-sky-100">
            M
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-slate-400 text-sm font-medium">
            {mode === 'login' 
              ? 'Your quiet space for thought awaits.' 
              : 'Begin your journey into mindfulness.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-1">Full Name</label>
              <input 
                type="text" 
                value={name}
                required
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-sky-200 focus:ring-4 focus:ring-sky-50 transition-all outline-none text-slate-800 placeholder:text-slate-300"
                placeholder="Jane Doe"
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-1">Email Address</label>
            <input 
              type="email" 
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-sky-200 focus:ring-4 focus:ring-sky-50 transition-all outline-none text-slate-800 placeholder:text-slate-300"
              placeholder="name@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-1">Password</label>
            <input 
              type="password" 
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-transparent focus:bg-white focus:border-sky-200 focus:ring-4 focus:ring-sky-50 transition-all outline-none text-slate-800 placeholder:text-slate-300"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 animate-in fade-in zoom-in duration-200">
              <i className="fa-solid fa-circle-exclamation mr-2"></i>
              {error}
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3 disabled:opacity-50 mt-4 active:scale-[0.98]"
          >
            {loading ? (
              <i className="fa-solid fa-circle-notch animate-spin"></i>
            ) : (
              mode === 'login' ? 'Continue' : 'Start Journaling'
            )}
          </button>
        </form>

        <div className="mt-10 text-center pt-8 border-t border-slate-50">
          <p className="text-sm text-slate-400 font-medium">
            {mode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
              className="text-[#0ea5e9] font-bold hover:underline ml-1"
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;

import React, { useState } from 'react';
import { X, LogIn, UserPlus, LogOut, CheckCircle2 } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export const AuthModal: React.FC = () => {
  const { user, isAuthModalOpen, setAuthModalOpen, signIn, signOut } = useLearning();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('btech2026.taanishaa@isu.ac.in');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your display name.');
      return;
    }
    signIn(email, mode === 'signup' ? name : undefined);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#182D3B]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-xl bg-[#F7F6F0] border border-[#182D3B]/15 shadow-2xl p-6">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <h2
              id="auth-modal-title"
              className="text-xl font-bold text-[#182D3B]"
            >
              {user ? 'Learner Account' : mode === 'signin' ? 'Sign In to VISUAL LEARN' : 'Create Learner Account'}
            </h2>
            <p className="text-sm text-[#182D3B]/70 mt-1">
              {user
                ? 'Your flashcards, collections, notes, and quiz scores are persisted locally.'
                : 'Save flashcards, bookmark verified resources, and track mastery across sessions.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            className="p-2 rounded-lg text-[#182D3B]/60 hover:text-[#182D3B] hover:bg-[#DCE8E4]/60 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {user ? (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-[#DCE8E4]/60 border border-[#73968A]/30">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#182D3B]">
                <CheckCircle2 className="w-4 h-4 text-[#5A7B70]" />
                <span>{user.name}</span>
              </div>
              <p className="text-xs text-[#182D3B]/75 mt-1">{user.email}</p>
              <p className="text-xs text-[#5A7B70] mt-1">{user.roleLabel}</p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  signOut();
                  setAuthModalOpen(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#182D3B] border border-[#182D3B]/20 hover:bg-[#182D3B]/5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] cursor-pointer"
              >
                Continue Studying
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-1 p-1 rounded-lg bg-[#DCE8E4]/60">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError('');
                }}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-[#F7F6F0] text-[#182D3B] shadow-xs'
                    : 'text-[#182D3B]/70 hover:text-[#182D3B]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                }}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-[#F7F6F0] text-[#182D3B] shadow-xs'
                    : 'text-[#182D3B]/70 hover:text-[#182D3B]'
                }`}
              >
                Create Account
              </button>
            </div>

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-[#182D3B] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#182D3B]/20 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#182D3B] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@university.edu"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#182D3B]/20 text-sm text-[#182D3B] focus:outline-none focus:border-[#73968A]"
              />
            </div>

            {error && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => signIn('btech2026.taanishaa@isu.ac.in', 'Taanisha A.')}
                className="text-xs font-medium text-[#5A7B70] hover:underline cursor-pointer"
              >
                Use Demo Learner Account
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#F7F6F0] bg-[#182D3B] hover:bg-[#244052] cursor-pointer"
              >
                {mode === 'signin' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{mode === 'signin' ? 'Sign In' : 'Create Account'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

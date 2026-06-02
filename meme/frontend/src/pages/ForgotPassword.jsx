import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../context/AuthContext';
import AuthForm from '../components/AuthForm';
import ThemeToggle from '../components/ThemeToggle';
import { Mail, RefreshCw, ArrowLeft, Send } from 'lucide-react';
import { motion } from 'framer-motion';

// Zod Schema
const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address')
});

export default function ForgotPassword() {
  const { forgotPassword } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: ''
    }
  });

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);
    try {
      setSubmittedEmail(data.email);
      await forgotPassword(data.email);
      setSuccess(true);
    } catch (err) {
      // Handled by toast system
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-dark-950 transition-colors duration-300 relative overflow-hidden bg-grid-pattern">
      {/* Decorative Orbs */}
      <div className="absolute top-[15%] right-[10%] w-80 h-80 glow-orb-primary rounded-full filter blur-[100px] opacity-15 pointer-events-none" />
      <div className="absolute bottom-[15%] left-[10%] w-80 h-80 glow-orb-secondary rounded-full filter blur-[100px] opacity-15 pointer-events-none" />

      {/* Floating Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <AuthForm
        title={success ? 'Check your email' : 'Forgot Password'}
        subtitle={
          success 
            ? 'We have simulated sending a reset link to your email.' 
            : 'Enter your email address and we will send you a reset link.'
        }
      >
        {!success ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email Input */}
            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs font-bold text-slate-500 dark:text-dark-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white/50 dark:bg-dark-900/50 text-slate-800 dark:text-dark-100 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none focus:border-transparent transition-all ${
                    errors.email 
                      ? 'border-rose-500 focus:ring-rose-500' 
                      : 'border-slate-200 dark:border-dark-800/80 focus:ring-brand-500'
                  }`}
                  {...register('email')}
                />
                <Mail className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3" />
              </div>
              {errors.email && (
                <span className="block text-[10px] font-bold text-rose-500 uppercase tracking-wide mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Sending link...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Reset Link
                </>
              )}
            </motion.button>
          </form>
        ) : (
          <div className="space-y-6 text-center py-2">
            <div className="p-4 rounded-2xl bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/20 text-xs text-slate-600 dark:text-dark-300 leading-relaxed">
              We simulated a reset pipeline request. A token was generated for <span className="font-bold text-brand-500 dark:text-brand-400">{submittedEmail}</span>. In a real environment, you would check your inbox.
            </div>

            <Link
              to="/login"
              className="w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-dark-800 dark:hover:bg-dark-750 text-slate-700 dark:text-dark-200 font-bold text-sm transition-all flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Sign In
            </Link>
          </div>
        )}

        {!success && (
          <p className="text-xs text-center text-slate-500 dark:text-dark-400 mt-6 pt-4 border-t border-slate-200/50 dark:border-dark-800/80">
            Remembered your password?{' '}
            <Link
              to="/login"
              className="font-bold text-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors inline-flex items-center gap-1"
            >
              Sign in
            </Link>
          </p>
        )}
      </AuthForm>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '../context/AuthContext';
import { useMeme } from '../context/MemeContext';
import AuthForm from '../components/AuthForm';
import PasswordInput from '../components/PasswordInput';
import ThemeToggle from '../components/ThemeToggle';
import { User, Mail, RefreshCw, UserCheck, Laugh } from 'lucide-react';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  username: z.string().min(3, 'Username must be at least 3 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, 'Password must contain uppercase, lowercase, and numbers'),
  confirmPassword: z.string().min(1, 'Confirm password is required'),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms and conditions' })
  })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
});

const MEME_COLLAGE = [
  'https://api.memegen.link/images/drake.png',
  'https://api.memegen.link/images/boyfriend.png',
  'https://api.memegen.link/images/two_buttons.png',
  'https://api.memegen.link/images/change.png',
  'https://api.memegen.link/images/doge.png',
  'https://api.memegen.link/images/success.png',
  'https://api.memegen.link/images/fine.png',
  'https://api.memegen.link/images/grumpycat.png',
  'https://api.memegen.link/images/philosoraptor.png',
  'https://api.memegen.link/images/spongebob.png',
];

export default function Register() {
  const { register: registerUser } = useAuth();
  const { showToast } = useMeme();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false
    }
  });

  const onSubmit = async (data) => {
    if (loading) return;
    setLoading(true);
    try {
      await registerUser(data.name, data.username, data.email, data.password);
      navigate('/');
    } catch (err) {
      // Toast displayed by AuthContext
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex grid grid-cols-1 lg:grid-cols-12 relative overflow-hidden bg-light-bg dark:bg-dark-bg transition-colors duration-300 select-none">
      {/* Floating Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Left Pane: Hero Branding */}
      <div className="hidden lg:flex lg:col-span-6 bg-slate-950 text-white flex-col justify-between p-12 relative overflow-hidden border-r border-white/5 bg-grain">
        {/* Collage Background */}
        <div className="absolute inset-0 z-0 columns-2 gap-4 p-4 opacity-15 overflow-hidden pointer-events-none">
          {MEME_COLLAGE.map((url, idx) => (
            <img 
              key={idx} 
              src={url} 
              alt="Meme template backdrop" 
              className="w-full mb-4 rounded-3xl border border-white/5 object-cover grayscale brightness-75 scale-95" 
            />
          ))}
        </div>

        {/* Blurred dark overlay */}
        <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-[4px] z-10" />

        {/* Logo */}
        <div className="flex items-center gap-2.5 z-20 relative">
          <div className="bg-gradient-to-r from-brand-500 to-indigo-600 p-2.5 rounded-full shadow-lg shadow-brand-500/20">
            <Laugh className="w-5 h-5 text-white" />
          </div>
          <span className="font-hero font-extrabold text-lg tracking-tight italic bg-gradient-to-r from-brand-400 to-chartreuse-450 bg-clip-text text-transparent">
            MemeVerse
          </span>
        </div>

        {/* Headline */}
        <div className="my-auto space-y-6 max-w-lg z-20 relative">
          <h2 className="text-5xl font-hero font-extrabold leading-none tracking-tight uppercase">
            JOIN THE <br/>
            <span className="bg-gradient-to-r from-chartreuse-400 to-emerald-450 bg-clip-text text-transparent italic">CREATIVE DECK</span><br/>
            OF MEME MAKERS.
          </h2>
          <p className="text-xs font-mono font-bold text-brand-300 uppercase tracking-widest leading-relaxed">
            Create an account to pin favorites, save configurations, and compile HD downloads.
          </p>
        </div>

        <div className="z-20 relative text-[10px] font-mono text-brand-400/80">
          CSE Showcase Portfolio. Secured with local HttpOnly JWT token rotators.
        </div>
      </div>

      {/* Right Pane: Register Form */}
      <div className="flex col-span-1 lg:col-span-6 items-center justify-center p-6 md:p-12 relative z-10">
        {/* Dynamic decorative blobs in background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
          <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-brand-500/25 filter blur-[80px] animate-aurora" />
          <div className="absolute bottom-[20%] left-[-10%] w-[300px] h-[300px] rounded-full bg-chartreuse-500/25 filter blur-[80px] animate-aurora" style={{ animationDelay: '-6s' }} />
        </div>

        <AuthForm
          title="Sign Up"
          subtitle="Join the zine network and export high-res vector templates."
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Full Name */}
            <div className="space-y-1">
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  placeholder=" "
                  className={`peer w-full pl-10 pr-4 py-3 rounded-2xl border bg-white/40 dark:bg-white/5 text-slate-800 dark:text-dark-100 text-sm focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all placeholder-transparent ${
                    errors.name 
                      ? 'border-rose-500 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-white/10 focus:border-brand-500'
                  }`}
                  {...register('name')}
                />
                <label 
                  htmlFor="name"
                  className="absolute left-9.5 top-0 text-[10px] font-semibold text-slate-400 bg-white dark:bg-[#121225] px-1.5 transform -translate-y-1/2 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-brand-500 cursor-text"
                >
                  Full Name
                </label>
                <User className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
              {errors.name && (
                <span className="block text-[10px] text-rose-500 mt-1 pl-1">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Username */}
            <div className="space-y-1">
              <div className="relative">
                <input
                  id="username"
                  type="text"
                  placeholder=" "
                  className={`peer w-full pl-10 pr-4 py-3 rounded-2xl border bg-white/40 dark:bg-white/5 text-slate-800 dark:text-dark-100 text-sm focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all placeholder-transparent ${
                    errors.username 
                      ? 'border-rose-500 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-white/10 focus:border-brand-500'
                  }`}
                  {...register('username')}
                />
                <label 
                  htmlFor="username"
                  className="absolute left-9.5 top-0 text-[10px] font-semibold text-slate-400 bg-white dark:bg-[#121225] px-1.5 transform -translate-y-1/2 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-brand-500 cursor-text"
                >
                  Username
                </label>
                <UserCheck className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
              {errors.username && (
                <span className="block text-[10px] text-rose-500 mt-1 pl-1">
                  {errors.username.message}
                </span>
              )}
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  placeholder=" "
                  className={`peer w-full pl-10 pr-4 py-3 rounded-2xl border bg-white/40 dark:bg-white/5 text-slate-800 dark:text-dark-100 text-sm focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all placeholder-transparent ${
                    errors.email 
                      ? 'border-rose-500 focus:ring-rose-500/20' 
                      : 'border-slate-200 dark:border-white/10 focus:border-brand-500'
                  }`}
                  {...register('email')}
                />
                <label 
                  htmlFor="email"
                  className="absolute left-9.5 top-0 text-[10px] font-semibold text-slate-400 bg-white dark:bg-[#121225] px-1.5 transform -translate-y-1/2 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-brand-500 cursor-text"
                >
                  Email Address
                </label>
                <Mail className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
              {errors.email && (
                <span className="block text-[10px] text-rose-500 mt-1 pl-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1">
              <PasswordInput
                label="Choose Password"
                placeholder=" "
                error={errors.password}
                {...register('password')}
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <PasswordInput
                label="Confirm Password"
                placeholder=" "
                error={errors.confirmPassword}
                {...register('confirmPassword')}
              />
            </div>

            {/* Terms and Conditions */}
            <div className="space-y-1.5 pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="rounded-lg border border-slate-200 dark:border-white/10 text-brand-500 focus:ring-brand-500/20 bg-white/40 dark:bg-white/5 w-4 h-4 cursor-pointer mt-0.5"
                  {...register('acceptTerms')}
                />
                <span className="text-[11px] text-slate-500 dark:text-dark-400 font-bold leading-relaxed">
                  I accept the{' '}
                  <a href="#terms" className="text-brand-500 hover:text-brand-600 dark:text-chartreuse-450 dark:hover:text-chartreuse-500 transition-colors">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#privacy" className="text-brand-500 hover:text-brand-600 dark:text-chartreuse-450 dark:hover:text-chartreuse-500 transition-colors">
                    Privacy Policy
                  </a>
                </span>
              </label>
              {errors.acceptTerms && (
                <span className="block text-[10px] text-rose-500 mt-1 pl-1">
                  {errors.acceptTerms.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-gradient-to-r from-brand-500 to-indigo-650 text-white font-bold text-xs uppercase tracking-widest shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 transition-all hover:scale-[1.01] active:scale-[0.97] flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Login redirect */}
          <p className="text-[11px] text-center text-slate-500 dark:text-dark-400 mt-6 pt-4 border-t border-slate-250/20 dark:border-white/5 font-bold">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-brand-500 hover:text-brand-600 dark:text-chartreuse-450 dark:hover:text-chartreuse-500 transition-colors uppercase tracking-widest"
            >
              Sign in
            </Link>
          </p>
        </AuthForm>
      </div>
    </div>
  );
}

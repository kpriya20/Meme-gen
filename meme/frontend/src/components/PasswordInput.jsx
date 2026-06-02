import React, { useState, forwardRef } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const PasswordInput = forwardRef(({ label = 'Password', error, name, onChange, onBlur, ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const [passwordValue, setPasswordValue] = useState('');

  // Password strength calculation
  const calculateStrength = (pwd) => {
    if (!pwd) return { score: 0, text: '', color: 'bg-slate-200 dark:bg-dark-800' };
    
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 2) {
      return { score, text: 'Weak', color: 'bg-rose-500', width: 'w-1/3' };
    } else if (score <= 4) {
      return { score, text: 'Moderate', color: 'bg-amber-500', width: 'w-2/3' };
    } else {
      return { score, text: 'Strong', color: 'bg-emerald-500', width: 'w-full' };
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordValue(e.target.value);
    if (onChange) {
      onChange(e);
    }
  };

  const strength = calculateStrength(passwordValue);

  return (
    <div className="space-y-1.5 w-full">
      <div className="relative">
        <input
          id={name}
          name={name}
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          placeholder=" "
          onChange={handlePasswordChange}
          onBlur={onBlur}
          className={`peer w-full pl-4 pr-11 py-3 rounded-2xl border bg-white/40 dark:bg-white/5 text-slate-800 dark:text-dark-100 text-sm focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all placeholder-transparent ${
            error 
              ? 'border-rose-500 focus:border-rose-500' 
              : 'border-slate-200 dark:border-white/10 focus:border-brand-500'
          }`}
          {...props}
        />
        
        <label 
          htmlFor={name}
          className="absolute left-3.5 top-0 text-[10px] font-semibold text-slate-400 bg-white dark:bg-[#121225] px-1.5 transform -translate-y-1/2 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:text-slate-400 peer-placeholder-shown:font-normal peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-brand-500 cursor-text"
        >
          {label}
        </label>
        
        <button
          type="button"
          onClick={() => setShowPassword(prev => !prev)}
          className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-650 transition-colors"
          tabIndex="-1"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? (
            <EyeOff className="w-4.5 h-4.5" />
          ) : (
            <Eye className="w-4.5 h-4.5" />
          )}
        </button>
      </div>

      {/* Strength Info indicator */}
      <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 px-1">
        {passwordValue ? (
          <span className="flex items-center gap-1.5">
            <span>Strength:</span>
            <span className={
              strength.text === 'Weak' ? 'text-rose-500' : strength.text === 'Moderate' ? 'text-amber-500' : 'text-emerald-500'
            }>
              {strength.text}
            </span>
          </span>
        ) : (
          <span>Enter secure password</span>
        )}
      </div>

      {passwordValue && (
        <div className="h-1 w-full bg-slate-200 dark:bg-dark-800 rounded-full overflow-hidden mt-1">
          <div className={`h-full ${strength.color} ${strength.width} transition-all duration-350`} />
        </div>
      )}

      {error && (
        <span className="block text-[10px] text-rose-500 mt-1 pl-1">
          {error.message}
        </span>
      )}
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';

export default PasswordInput;

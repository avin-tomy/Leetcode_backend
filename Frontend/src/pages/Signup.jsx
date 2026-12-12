import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { Check, CircleX, Lock, Mail, User } from 'lucide-react';
import { registerUser, clearAuthError } from '../authSlice';
import AuthLayout from '../components/AuthLayout';
import { TextField, PasswordToggle } from '../components/TextField';

// Mirrors validator.isStrongPassword on the backend so users see problems before submitting.
const PASSWORD_RULES = [
  { label: '8+ characters', test: (v) => v.length >= 8 },
  { label: 'Uppercase letter', test: (v) => /[A-Z]/.test(v) },
  { label: 'Lowercase letter', test: (v) => /[a-z]/.test(v) },
  { label: 'Number', test: (v) => /\d/.test(v) },
  { label: 'Symbol', test: (v) => /[^A-Za-z0-9]/.test(v) },
];

const signupSchema = z.object({
  firstName: z.string().trim().min(3, 'At least 3 characters').max(20, 'At most 20 characters'),
  emailId: z.string().trim().email('Enter a valid email address'),
  password: z.string().refine((v) => PASSWORD_RULES.every((rule) => rule.test(v)), 'Password does not meet all requirements'),
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const { register, handleSubmit, control, formState: { errors } } = useForm({ resolver: zodResolver(signupSchema) });
  const password = useWatch({ control, name: 'password' }) || '';

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const onSubmit = (data) => dispatch(registerUser(data));

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start solving problems in under a minute."
      footer={<>Already have an account? <Link to="/login" className="link link-primary font-medium no-underline hover:underline">Log in</Link></>}
    >
      {error && (
        <div role="alert" className="alert alert-error alert-soft mb-6 text-sm">
          <CircleX size={18} />
          <span>{error}</span>
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <TextField
          label="First name"
          icon={User}
          placeholder="Ada"
          autoComplete="given-name"
          error={errors.firstName?.message}
          {...register('firstName')}
        />
        <TextField
          label="Email"
          icon={Mail}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.emailId?.message}
          {...register('emailId')}
        />
        <div className="space-y-2.5">
          <TextField
            label="Password"
            icon={Lock}
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a strong password"
            autoComplete="new-password"
            error={errors.password?.message}
            trailing={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((v) => !v)} />}
            {...register('password')}
          />
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs" aria-label="Password requirements">
            {PASSWORD_RULES.map((rule) => {
              const met = rule.test(password);
              return (
                <li key={rule.label} className={`flex items-center gap-1.5 transition-colors ${met ? 'text-success' : 'text-base-content/50'}`}>
                  <span className={`grid size-3.5 place-items-center rounded-full ${met ? 'bg-success/15' : 'bg-base-300'}`}>
                    {met && <Check size={10} strokeWidth={3} />}
                  </span>
                  {rule.label}
                </li>
              );
            })}
          </ul>
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading && <span className="loading loading-spinner loading-sm" />}
          Create account
        </button>
      </form>
    </AuthLayout>
  );
}

export default Signup;

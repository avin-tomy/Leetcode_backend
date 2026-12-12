import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { CircleX, Lock, Mail } from 'lucide-react';
import { loginUser, clearAuthError } from '../authSlice';
import AuthLayout from '../components/AuthLayout';
import { TextField, PasswordToggle } from '../components/TextField';

const loginSchema = z.object({
  emailId: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  // Redirect after login is handled by the /login route in App.jsx.
  const onSubmit = (data) => dispatch(loginUser(data));

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to pick up where you left off."
      footer={<>New to CodeLab? <Link to="/signup" className="link link-primary font-medium no-underline hover:underline">Create an account</Link></>}
    >
      {error && (
        <div role="alert" className="alert alert-error alert-soft mb-6 text-sm">
          <CircleX size={18} />
          <span>{error}</span>
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <TextField
          label="Email"
          icon={Mail}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.emailId?.message}
          {...register('emailId')}
        />
        <TextField
          label="Password"
          icon={Lock}
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password?.message}
          trailing={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((v) => !v)} />}
          {...register('password')}
        />
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading && <span className="loading loading-spinner loading-sm" />}
          Log in
        </button>
      </form>
    </AuthLayout>
  );
}

export default Login;

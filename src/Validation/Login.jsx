import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Eye, EyeOff, Lock, Mail, ArrowLeft } from 'lucide-react';
import { contextprovider } from '../Auth/AuthContext';

const Login = () => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const [value, setValue] = useState('');
    const [valid, setValid] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const { login, forget, handlegoogle, setLoading } = useContext(contextprovider);
    const navigate = useNavigate();
    const location = useLocation();
    const redirectTo = location.state?.from || location.state || '/home';

    const checker = (e) => {
        const email_check = e.target.value;
        setValue(email_check);
        setError('');
        if (emailRegex.test(email_check)) {
            setValid(true);
        } else {
            setValid(false);
        }
    };

    const formsubmit = (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        const password = e.target.pass.value;

        if (value.length === 0) {
            setError('Please enter your email.');
            return;
        }
        if (!emailRegex.test(value)) {
            setError('Please enter a valid @gmail.com address.');
            return;
        }
        if (password.length === 0) {
            setError('Please enter your password.');
            return;
        }

        setSubmitting(true);
        login(value, password)
            .then((res) => {
                if (!res.user.emailVerified) {
                    setMessage('Signed in. Please verify your email.');
                }
                navigate(redirectTo, { replace: true });
            })
            .catch((err) => {
                setError(err?.message?.replace('Firebase: ', '') || 'Failed to sign in. Please check your credentials.');
            })
            .finally(() => {
                setSubmitting(false);
            });
    };

    const handleForgotPassword = () => {
        setError('');
        setMessage('');
        if (!value.trim()) {
            setError('Please enter your email address first to reset your password.');
            return;
        }
        forget(value.trim())
            .then(() => {
                setMessage('Password reset email sent. Please check your inbox.');
            })
            .catch((err) => {
                setError(err?.message?.replace('Firebase: ', '') || 'Could not send reset email.');
            });
    };

    const handleGoogleSignIn = () => {
        setError('');
        setMessage('');
        handlegoogle()
            .then((res) => {
                const userInfo = {
                    name: res.user.displayName,
                    email: res.user.email,
                };
                fetch('http://localhost:3000/user/all', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json',
                    },
                    body: JSON.stringify(userInfo),
                })
                    .then((res) => res.json())
                    .then(() => {
                        navigate(redirectTo, { replace: true });
                    })
                    .catch((err) => {
                        setError(err?.message || 'Failed to save user data.');
                    });
            })
            .catch((err) => {
                setLoading(false);
                setError(err?.message?.replace('Firebase: ', '') || 'Google sign-in failed.');
            });
    };

    return (
        <div className="espresso relative flex min-h-screen items-center justify-center px-4 py-12 text-cream">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(201,160,99,0.12),transparent_55%)]" />

            <div className="relative z-10 grid w-full max-w-4xl overflow-hidden rounded-3xl border border-[#3d2a1f] bg-[#241711] shadow-[0_25px_70px_rgba(0,0,0,0.65)] lg:grid-cols-2">
                {/* Left Brand Panel */}
                <div className="hidden flex-col justify-between border-r border-[#3d2a1f] bg-[#1a110c] p-10 lg:flex">
                    <div>
                        <Link
                            to="/home"
                            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft transition-colors hover:text-gold"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Home
                        </Link>

                        <p className="mt-10 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                            Welcome Back
                        </p>
                        <h1 className="mt-3 text-4xl font-bold leading-tight text-cream">
                            Savor Every <span className="text-gold">Moment</span>
                        </h1>
                        <p className="mt-4 text-sm leading-relaxed text-parchment">
                            Sign in to access your favorite dishes, manage reservations, and enjoy a personalized dining experience.
                        </p>
                    </div>

                    <div className="border-t border-[#3d2a1f] pt-6">
                        <p className="text-xs uppercase tracking-[0.2em] text-muted">
                            Fine Culinary Craft
                        </p>
                        <p className="mt-1 text-sm text-goldsoft">
                            Fresh ingredients, warm ambiance, unforgettable taste.
                        </p>
                    </div>
                </div>

                {/* Right Form Panel */}
                <div className="p-7 sm:p-10">
                    <div className="mb-6 lg:hidden">
                        <Link
                            to="/home"
                            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft transition-colors hover:text-gold"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Home
                        </Link>
                    </div>

                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                        Member Access
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-cream sm:text-3xl">
                        Sign In
                    </h2>
                    <p className="mt-1 text-sm text-parchment">
                        Enter your credentials to continue.
                    </p>

                    {error && (
                        <div className="mt-5 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-200">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="mt-5 rounded-xl border border-[#c9a063]/50 bg-[#1a110c] px-4 py-3 text-xs text-goldsoft">
                            {message}
                        </div>
                    )}

                    <form onSubmit={formsubmit} className="mt-6 space-y-4">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-parchment">
                                Email
                            </label>
                            <div className="relative flex items-center">
                                <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-gold" />
                                <input
                                    type="email"
                                    required
                                    value={value}
                                    onChange={checker}
                                    placeholder="you@gmail.com"
                                    className={`w-full rounded-xl border bg-[#1a110c] py-3 pl-10 pr-4 text-sm text-cream placeholder-[#8f7b69] outline-none transition-colors ${
                                        value && !valid
                                            ? 'border-red-500/60'
                                            : 'border-[#3d2a1f] focus:border-[#c9a063]'
                                    }`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-parchment">
                                Password
                            </label>
                            <div className="relative flex items-center">
                                <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-gold" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="pass"
                                    required
                                    placeholder="Enter your password"
                                    className="w-full rounded-xl border border-[#3d2a1f] bg-[#1a110c] py-3 pl-10 pr-11 text-sm text-cream placeholder-[#8f7b69] outline-none transition-colors focus:border-[#c9a063]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute right-3.5 text-muted transition-colors hover:text-goldsoft"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-xs">
                            <button
                                type="button"
                                onClick={handleForgotPassword}
                                className="cursor-pointer text-goldsoft transition-colors hover:text-gold hover:underline"
                            >
                                Forgot password?
                            </button>
                            <Link
                                to="/signup"
                                className="text-parchment transition-colors hover:text-goldsoft hover:underline"
                            >
                                Not a user? Sign Up
                            </Link>
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="btn mt-2 w-full text-sm disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {submitting ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="my-5 flex items-center gap-3">
                        <div className="h-px flex-1 bg-[#3d2a1f]" />
                        <span className="text-[11px] uppercase tracking-widest text-muted">or</span>
                        <div className="h-px flex-1 bg-[#3d2a1f]" />
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="btn-outline flex w-full items-center justify-center gap-2 py-2.5 text-xs font-semibold"
                    >
                        Continue with Google
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;

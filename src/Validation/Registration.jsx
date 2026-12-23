import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Eye, EyeOff, Lock, Mail, User, ArrowLeft } from 'lucide-react';
import { contextprovider } from '../Auth/AuthContext';

const Registration = () => {
    const { signin, handlegoogle, setLoading } = useContext(contextprovider);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        setSubmitting(true);
        signin(email, password)
            .then((res) => {
                const userInfo = {
                    name: name.trim() || res.user.displayName,
                    email: res.user.email,
                };
                return fetch('http://localhost:3000/user/all', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json',
                    },
                    body: JSON.stringify(userInfo),
                })
                    .then((res) => res.json())
                    .then(() => {
                        navigate('/home', { replace: true });
                    })
                    .catch((err) => {
                        setError(err?.message || 'Failed to save user data.');
                    });
            })
            .catch((err) => {
                setError(err?.message?.replace('Firebase: ', '') || 'Registration failed. Please try again.');
            })
            .finally(() => {
                setSubmitting(false);
            });
    };

    const handleGoogleSignUp = () => {
        setError('');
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
                        navigate('/home', { replace: true });
                    })
                    .catch((err) => {
                        setError(err?.message || 'Failed to save user data.');
                    });
            })
            .catch((err) => {
                setLoading(false);
                setError(err?.message?.replace('Firebase: ', '') || 'Google sign-up failed.');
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
                            Join Our Table
                        </p>
                        <h1 className="mt-3 text-4xl font-bold leading-tight text-cream">
                            Create Your <span className="text-gold">Account</span>
                        </h1>
                        <p className="mt-4 text-sm leading-relaxed text-parchment">
                            Become a member to explore seasonal specials, save your favorite dishes, and enjoy seamless ordering.
                        </p>
                    </div>

                    <div className="border-t border-[#3d2a1f] pt-6">
                        <p className="text-xs uppercase tracking-[0.2em] text-muted">
                            Crafted For Food Lovers
                        </p>
                        <p className="mt-1 text-sm text-goldsoft">
                            Rich flavors, artisanal hospitality, curated just for you.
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
                        New Member
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-cream sm:text-3xl">
                        Sign Up
                    </h2>
                    <p className="mt-1 text-sm text-parchment">
                        Fill in your details to get started.
                    </p>

                    {error && (
                        <div className="mt-5 rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-parchment">
                                Full Name
                            </label>
                            <div className="relative flex items-center">
                                <User className="pointer-events-none absolute left-3.5 h-4 w-4 text-gold" />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Your name"
                                    className="w-full rounded-xl border border-[#3d2a1f] bg-[#1a110c] py-3 pl-10 pr-4 text-sm text-cream placeholder-[#8f7b69] outline-none transition-colors focus:border-[#c9a063]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-parchment">
                                Email
                            </label>
                            <div className="relative flex items-center">
                                <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-gold" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-[#3d2a1f] bg-[#1a110c] py-3 pl-10 pr-4 text-sm text-cream placeholder-[#8f7b69] outline-none transition-colors focus:border-[#c9a063]"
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
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="At least 6 characters"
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

                        <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-parchment">
                                Confirm Password
                            </label>
                            <div className="relative flex items-center">
                                <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-gold" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Confirm your password"
                                    className="w-full rounded-xl border border-[#3d2a1f] bg-[#1a110c] py-3 pl-10 pr-4 text-sm text-cream placeholder-[#8f7b69] outline-none transition-colors focus:border-[#c9a063]"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end text-xs">
                            <Link
                                to="/signin"
                                className="text-parchment transition-colors hover:text-goldsoft hover:underline"
                            >
                                Already have an account? Sign In
                            </Link>
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="btn mt-2 w-full text-sm disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {submitting ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className="my-5 flex items-center gap-3">
                        <div className="h-px flex-1 bg-[#3d2a1f]" />
                        <span className="text-[11px] uppercase tracking-widest text-muted">or</span>
                        <div className="h-px flex-1 bg-[#3d2a1f]" />
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleSignUp}
                        className="btn-outline flex w-full items-center justify-center gap-2 py-2.5 text-xs font-semibold"
                    >
                        Continue with Google
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Registration;

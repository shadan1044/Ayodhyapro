"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useGlobalState } from '@/context';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const AuthFlow = () => {
    const { auth, setAuth } = useGlobalState();
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [step, setStep] = useState<'emailInput' | 'login' | 'resendVerification' | 'signup'>('emailInput');
    const [message, setMessage] = useState('');
    const [isVisible, setIsVisible] = useState(false); // For animation
    const router = useRouter();

    useEffect(() => {
        setIsVisible(true); // Trigger the animation
    }, []);

    // Email and password validation functions
    const isValidEmail = (email: any) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const isValidPassword = (password: any) => password.length >= 8;

    const handleEmailSubmit = async () => {
        console.log("Email entered:", email); // Debugging line

        if (!email) {
            setMessage("Please enter your email.");
            return;
        }

        if (!isValidEmail(email)) {
            setMessage("Please enter a valid email address.");
            console.log("Email validation failed:", email); // Debugging line
            return;
        }

        setMessage(""); // Clear previous messages

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/check-user`, { email });
            const { exists, verified } = response.data;

            console.log("API response:", response.data); // Debugging line

            if (exists) {
                if (verified) {
                    setStep('login'); // Go to password login
                } else {
                    setStep('resendVerification'); // Go to resend verification step
                }
            } else {
                setStep('signup'); // Go to signup step
            }
        } catch (error) {
            setMessage('Error checking email');
            console.error("Error during email check:", error);
        }
    };

    const handleLogin = async () => {
        if (!email) {
            setMessage("Please enter your email.");
            return;
        }

        if (!isValidEmail(email)) {
            setMessage("Please enter a valid email address.");
            return;
        }

        if (!password) {
            setMessage("Please enter your password.");
            return;
        }

        if (!isValidPassword(password)) {
            setMessage("Password must be at least 8 characters.");
            return;
        }

        setMessage(""); // Clear previous messages

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/login`, { email, password });
            if (response && response.status === 200) {
                setAuth({
                    ...auth,
                    user: response.data.user,
                    token: response.data.token,
                });
                localStorage.setItem("auth", JSON.stringify(response.data));
                setEmail('');
                setPassword('');
                router.push('/');
                // toast.success("Login successful!");
                setMessage('Login successful');
            }
        } catch (error) {
            setMessage('Login failed');
            console.error("Error during login:", error);
        }
    };

    const handleSignup = async () => {
        if (!name) {
            setMessage("Please enter your name.");
            return;
        }

        if (!email) {
            setMessage("Please enter your email.");
            return;
        }

        if (!isValidEmail(email)) {
            setMessage("Please enter a valid email address.");
            return;
        }

        if (!password) {
            setMessage("Please enter a password.");
            return;
        }

        if (!isValidPassword(password)) {
            setMessage("Password must be at least 8 characters.");
            return;
        }

        setMessage(""); // Clear previous messages

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/add-user`, { name, email, password });
            setMessage(response.data.message);
            setStep("emailInput");
        } catch (error) {
            setMessage('Signup failed');
            console.error("Error during signup:", error);
        }
    };

    const handleResendVerification = async () => {
        if (!email) {
            setMessage("Please enter your email to resend verification.");
            return;
        }

        try {
            const response = await axios.post(`${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/resend-verification`, { email });
            setMessage(response.data.message);
        } catch (error) {
            setMessage('Resend verification failed');
            console.error("Error during resend verification:", error);
        }
    };

    return (
        <div
            className="relative min-h-screen bg-cover bg-center flex justify-center items-center bg-[url('/assets/jpgs/ramji.jpg')]"
            style={{
                backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0) 13.85%, rgba(0, 0, 0, 0.4) 39.2%), 
                              linear-gradient(180deg, rgba(0, 0, 0, 0) 24.25%, rgba(0, 0, 0, 0.1) 32.01%, rgba(0, 0, 0, 0.35) 50.83%, rgba(0, 0, 0, 0.56) 67.03%, #000 99.98%), 
                              url('/assets/jpgs/ramji.jpg')`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
            }}>

            <div
                className={`p-8 rounded-lg w-full max-w-md z-50 transition-transform duration-1000 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                    }`}
            >
                <h1 className="text-2xl font-bold text-white mb-2 text-center">
                    {step === 'login' ? 'Login' : step === 'signup' ? 'Sign up' : 'Welcome'}
                </h1>
                <p className="text-white mb-6 text-center">
                    {step === 'login'
                        ? 'Enter your password to continue'
                        : step === 'signup'
                            ? 'Create an account to start exploring'
                            : 'Enter your email to continue'}
                </p>

                {/* Display a message if any */}
                {message && <p className="text-yellow-300 text-center mb-4">{message}</p>}

                {/* Email Input */}
                {step === 'emailInput' && (
                    <div className="mb-4">
                        <label htmlFor="email" className=" text-white">Email</label>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full mt-2 px-4 py-3 text-[14px] text-white font-light rounded-[12px] border focus:border-none bg-black/10 outline-none focus:ring-1 focus:ring-[var(--primary-color)] placeholder-[#F2F2F2] backdrop-blur-md"
                        />
                        <button onClick={handleEmailSubmit} className="w-full bg-[#EF6307] text-white px-4 py-3 rounded-[12px] mt-4 hover:bg-[var(--primary-color)] hover:text-white">
                            Continue with email
                        </button>
                    </div>
                )}

                {/* Password Input for Login */}
                {step === 'login' && (
                    <div className="mb-4">
                        <label htmlFor="password" className="text-white">Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full mt-2 px-4 py-3 text-[14px] text-white font-light rounded-[12px] border focus:border-none bg-black/10 focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)] placeholder-[#F2F2F2] backdrop-blur-md"
                        />
                        <button onClick={handleLogin} className="w-full bg-[#EF6307] text-white px-4 py-3 rounded-[12px] mt-4 hover:bg-[var(--primary-color)] hover:text-white">
                            Login
                        </button>
                    </div>
                )}

                {/* Resend Verification Email Button */}
                {step === 'resendVerification' && (
                    <div className="mb-4">
                        <p className="text-white mb-2">Your account is not verified. Please verify your email.</p>
                        <button onClick={handleResendVerification} className="w-full bg-[#EF6307] text-white placeholder:white px-4 py-3 rounded-[12px] mt-4 hover:bg-[var(--primary-color)] hover:text-white">
                            Resend Verification Email
                        </button>
                        <button onClick={() => { setStep("login") }} className="w-full bg-[#EF6307] text-white px-4 py-3 rounded-[12px] mt-4 hover:bg-[var(--primary-color)] hover:text-white">
                            Login
                        </button>
                    </div>
                )}

                {/* Signup Form */}
                {step === 'signup' && (
                    <>
                        <div className="mb-4">
                            <label htmlFor="name" className="text-white">Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full mt-2 px-4 py-3 text-[14px] text-white font-light rounded-[12px] border focus:border-none bg-black/10 focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)] placeholder-[#F2F2F2] backdrop-blur-md"
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="text-white">Set a Password</label>
                            <input
                                type="password"
                                placeholder="Create password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full mt-2 px-4 py-3 text-[14px] text-white font-light rounded-[12px] border focus:border-none bg-black/10 focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)] placeholder-[#F2F2F2] backdrop-blur-md"
                            />
                        </div>
                        <button onClick={handleSignup} className="w-full bg-[#EF6307] text-white placeholder:white px-4 py-3 rounded-[12px] mt-4 hover:bg-[var(--primary-color)] hover:text-white">
                            Sign Up
                        </button>
                    </>
                )}
            </div>
        </div >
    );
};

export default AuthFlow;

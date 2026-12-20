"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useGlobalState } from "@/context";
import { useRouter } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";


const AuthFlow = () => {
    const { auth, setAuth } = useGlobalState();
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [verificationCode, setVerificationCode] = useState("");
    const [step, setStep] = useState<"emailInput" | "verifyCode" | "signup">("emailInput");
    const [message, setMessage] = useState("");
    const [isVisible, setIsVisible] = useState(false); // For animation
    const router = useRouter();

    useEffect(() => {
        setIsVisible(true); // Trigger the animation
    }, []);

    // Email validation function
    const isValidEmail = (email: string) =>
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

    const handleEmailSubmit = async () => {
        if (!email) {
            setMessage("Error: Please enter your email.");
            return;
        }

        if (!isValidEmail(email)) {
            setMessage("Error: Please enter a valid email address.");
            return;
        }

        setMessage(""); // Clear previous messages

        try {
            // Check if the user exists
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/check-user`,
                { email }
            );

            const { exists } = response.data;

            if (exists) {
                setMessage("Verification code sent to your email.");
                await axios.post(
                    `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/signin`,
                    { email }
                );
                setStep("verifyCode");
            } else {
                setStep("signup");
                setMessage("Please enter your name to complete the registration.");
            }
        } catch (error) {
            setMessage("Error: Unable to check email. Please try again later.");
            console.error("Error during email submission:", error);
        }
    };






    // Handle Google Login
    const handleGoogleSuccess = async (credentialResponse: any) => {
        try {
            const { credential } = credentialResponse;

            if (!credential) {
                setMessage("Error: Google authentication failed.");
                return;
            }

            // Decode the Google token to extract user details
            const userInfo: any = jwtDecode(credential);
            const { name, email } = userInfo;

            if (!email || !name) {
                setMessage("Error: Failed to retrieve user information from Google.");
                return;
            }

            // Send user information to your backend
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/google-login`,
                { token: credential }
            );

            // Set auth and save token in localStorage
            const { user, token } = response.data;
            setAuth({ user, token });
            localStorage.setItem("auth", JSON.stringify({ user, token }));
            router.push("/");
        } catch (error) {
            setMessage("Error: Google sign-in failed. Please try again.");
            console.error("Error during Google login:", error);
        }
    };

    const handleGoogleError = () => {
        setMessage("Error: Google sign-in failed. Please try again.");
    };





    const handleSignup = async () => {
        if (!name) {
            setMessage("Error: Please enter your name.");
            return;
        }

        setMessage(""); // Clear previous messages

        try {
            // Send sign-in request with name and email
            await axios.post(
                `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/signin`,
                { email, name }
            );
            setMessage("Verification code sent to your email.");
            setStep("verifyCode");
        } catch (error) {
            setMessage("Error: Unable to sign up. Please try again later.");
            console.error("Error during signup:", error);
        }
    };

    const handleCodeVerification = async () => {
        if (!email || !verificationCode) {
            setMessage("Error: Please enter both email and verification code.");
            return;
        }

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_SERVER_API}/api/v1/auth/verify-code`,
                { email, verificationCode }
            );

            if (response.status === 200) {
                setAuth({
                    ...auth,
                    user: response.data.user,
                    token: response.data.token,
                });
                localStorage.setItem("auth", JSON.stringify(response.data));
                setEmail("");
                setVerificationCode("");
                router.push("/");
            }
        } catch (error) {
            setMessage("Error: Verification failed. Please try again.");
            console.error("Error during verification:", error);
        }
    };

    const [buttonWidth, setButtonWidth] = useState(300);

    useEffect(() => {
        const updateButtonWidth = () => {
            const width = window.innerWidth < 450 ? window.innerWidth - 64 : 386;
            setButtonWidth(width);
        };

        window.addEventListener('resize', updateButtonWidth);
        updateButtonWidth();

        return () => window.removeEventListener('resize', updateButtonWidth);
    }, []);

    return (
        <div
            className="relative min-h-screen bg-cover bg-center flex justify-center items-center bg-[url('/assets/jpgs/ramji.jpg')]"
            style={{
                backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0) 13.85%, rgba(0, 0, 0, 0.4) 39.2%), 
                              linear-gradient(180deg, rgba(0, 0, 0, 0.1) 32.01%, rgba(0, 0, 0, 0.35) 50.83%, rgba(0, 0, 0, 0.56) 67.03%, #000 99.98%), 
                              url('/assets/jpgs/ramji.jpg')`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div
                className={`p-8 rounded-lg w-full max-w-md z-50 transition-transform duration-1000 ease-out ${isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                    }`}
            >
                <h1 className="text-2xl font-bold text-white mb-2 text-center">
                    {step === "verifyCode"
                        ? "Verify Code"
                        : step === "signup"
                            ? "Sign up"
                            : "Welcome"}
                </h1>
                <p className="text-white mb-6 text-center">
                    {step === "verifyCode"
                        ? "Enter the code sent to your email to continue."
                        : step === "signup"
                            ? "Create an account to start exploring."
                            : "Enter your email to continue."}
                </p>

                {message && (
                    <p
                        className={`text-center mb-4 ${message.includes("Error") || message.includes("failed")
                            ? "text-red-500"
                            : "text-yellow-300"
                            }`}
                    >
                        {message}
                    </p>
                )}




                <div className="mb-4">
                    <label htmlFor="email" className="text-white">
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full mt-2 px-4 py-3 text-[14px] text-white font-light rounded-[12px] bg-black/10 outline-none ring-1 ring-[var(--primary-color)] placeholder-[#F2F2F2] backdrop-blur-md"
                        disabled={step === "verifyCode"}
                    />
                    {step === "emailInput" && (
                        <button
                            onClick={handleEmailSubmit}
                            disabled={!email}
                            className={`w-full px-4 py-3 rounded-[12px] mt-4 ${email
                                ? 'bg-[#EF6307] text-white hover:bg-[var(--primary-color)] hover:text-white'
                                : 'bg-[#C4C4C4] text-[#7D7D7D] cursor-not-allowed'
                                }`}
                        >
                            Continue with email
                        </button>
                    )}

                    <div className="flex items-center my-4">
                        <hr className="flex-grow border-gray-400" />
                        <span className="mx-4 text-[#f0f0f0]">or</span>
                        <hr className="flex-grow border-gray-400" />
                    </div>


                    {/* Google Login Button */}
                    <div className="flex justify-center mt-4">
                        {/* <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden' }}> */}
                        <div className="w-full rounded-[12px] overflow-hidden bg-white">
                            <GoogleLogin
                                onSuccess={handleGoogleSuccess}
                                onError={handleGoogleError}
                                text="continue_with"
                                width={buttonWidth}
                            />
                        </div>
                    </div>
                </div>

                {step === "signup" && (
                    <>
                        <div className="mb-4">
                            <label htmlFor="name" className="text-white">
                                Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full mt-2 px-4 py-3 text-[14px] text-white font-light rounded-[12px] bg-black/10 outline-none ring-1 ring-[var(--primary-color)] placeholder-[#F2F2F2] backdrop-blur-md"
                            />
                        </div>
                        <button
                            onClick={handleSignup}
                            className="w-full bg-[#EF6307] text-white px-4 py-3 rounded-[12px] mt-4 hover:bg-[var(--primary-color)] hover:text-white"
                        >
                            Sign Up
                        </button>
                    </>
                )}

                {step === "verifyCode" && (
                    <div className="mb-4">
                        <label htmlFor="verificationCode" className="text-white">
                            Verification Code
                        </label>
                        <input
                            type="text"
                            placeholder="Enter verification code"
                            value={verificationCode}
                            onChange={(e) => setVerificationCode(e.target.value)}
                            className="w-full mt-2 px-4 py-3 text-[14px] text-white font-light rounded-[12px] bg-black/10 outline-none ring-1 ring-[var(--primary-color)] placeholder-[#F2F2F2] backdrop-blur-md"
                        />
                        <button
                            onClick={handleCodeVerification}
                            className="w-full bg-[#EF6307] text-white px-4 py-3 rounded-[12px] mt-4 hover:bg-[var(--primary-color)] hover:text-white"
                        >
                            Verify Code
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuthFlow;

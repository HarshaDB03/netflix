import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const SignupForm: React.FC = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            const result = signup(name, email, password);
            if (result.success) {
                navigate("/");
            } else {
                setError(result.error || "Signup failed");
            }
            setIsLoading(false);
        }, 500);
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="bg-black/75 backdrop-blur-sm rounded-lg p-12 md:p-16">
                <h1 className="text-3xl font-bold text-white mb-7">Sign Up</h1>

                {error && (
                    <div className="bg-orange-500/20 border border-orange-500 text-orange-300 rounded-md px-4 py-3 mb-5 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="relative">
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder=" "
                            className="peer w-full bg-[#333] text-white rounded-md px-4 pt-6 pb-2 outline-none focus:ring-2 focus:ring-white/40 transition-all placeholder-transparent"
                        />
                        <label
                            htmlFor="name"
                            className="absolute left-4 top-2 text-xs text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Full Name
                        </label>
                    </div>

                    <div className="relative">
                        <input
                            type="email"
                            id="signup-email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder=" "
                            className="peer w-full bg-[#333] text-white rounded-md px-4 pt-6 pb-2 outline-none focus:ring-2 focus:ring-white/40 transition-all placeholder-transparent"
                        />
                        <label
                            htmlFor="signup-email"
                            className="absolute left-4 top-2 text-xs text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Email address
                        </label>
                    </div>

                    <div className="relative">
                        <input
                            type="password"
                            id="signup-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder=" "
                            className="peer w-full bg-[#333] text-white rounded-md px-4 pt-6 pb-2 outline-none focus:ring-2 focus:ring-white/40 transition-all placeholder-transparent"
                        />
                        <label
                            htmlFor="signup-password"
                            className="absolute left-4 top-2 text-xs text-gray-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs"
                        >
                            Password
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-[#E50914] hover:bg-[#F40612] text-white font-semibold py-3 rounded-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-6"
                    >
                        {isLoading ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                </svg>
                                Creating account...
                            </span>
                        ) : (
                            "Sign Up"
                        )}
                    </button>
                </form>

                <div className="mt-8 text-gray-400 text-base">
                    Already have an account?{" "}
                    <Link to="/login" className="text-white hover:underline font-medium">
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;

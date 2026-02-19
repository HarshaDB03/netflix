import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Navbar: React.FC = () => {
    const { user, logout } = useAuth();
    const [isScrolled, setIsScrolled] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-3 transition-all duration-500 ${isScrolled ? "bg-[#141414]" : "bg-gradient-to-b from-black/80 to-transparent"
                }`}
        >
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1">
                <svg viewBox="0 0 111 30" className="h-7 md:h-8 fill-[#E50914]" aria-hidden="true">
                    <path d="M105.06 1.519l-1.272 10.092c-.141 1.118-.307 2.234-.438 3.352h-.071c-.419-1.259-.844-2.504-1.309-3.741L98.84 1.519H93.72v27.078h4.487v-9.937c0-1.656-.036-4.087-.107-5.884h.071l1.486 3.776 3.565 8.729h1.521l3.566-8.835 1.485-3.67h.072c-.072 1.798-.108 4.228-.108 5.884v9.937h4.523V1.519h-5.115l-2.705 7.06c-.321.82-.607 1.725-.893 2.617h-.072c-.285-.892-.572-1.797-.893-2.617l-2.669-7.06h-5.129zM80.776 28.596h4.98V1.519h-4.98v27.077zM72.064 28.596h4.98V1.519h-4.98v27.077zM59.81 1.519v27.077h14.336v-4.39H64.79v-7.132h8.11v-4.39h-8.11V5.909h9.036V1.52H59.81zM42.342 5.909h6.022v22.687h4.98V5.909h6.022V1.52H42.342v4.39zM34.153 13.725h8.252V9.335h-8.252V5.909h8.929V1.52H29.173v27.077h14.336v-4.39h-9.356v-10.48zM19.26 1.519H14.28v16.854l.036 4.425h-.072l-1.699-3.742L5.201 1.519H0v27.078h4.98V11.684l-.036-4.353h.072l1.7 3.67 7.343 17.595h5.201V1.519z" />
                </svg>
            </Link>

            {/* Right side */}
            <div className="flex items-center gap-5">
                <div className="relative">
                    <button
                        onClick={() => setShowDropdown(!showDropdown)}
                        className="flex items-center gap-2 cursor-pointer group"
                    >
                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#E50914] to-[#B20710] flex items-center justify-center text-sm font-bold text-white uppercase">
                            {user?.name?.charAt(0) || "U"}
                        </div>
                        <svg
                            className={`w-4 h-4 text-white transition-transform ${showDropdown ? "rotate-180" : ""}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    {showDropdown && (
                        <div className="absolute right-0 mt-2 w-56 bg-[#141414] border border-gray-700 rounded-md shadow-2xl overflow-hidden animate-fade-in">
                            <div className="px-4 py-3 border-b border-gray-700">
                                <p className="text-sm font-medium text-white">{user?.name}</p>
                                <p className="text-xs text-gray-400 mt-0.5">{user?.email}</p>
                            </div>
                            <button
                                onClick={() => {
                                    setShowDropdown(false);
                                    logout();
                                }}
                                className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                            >
                                Sign out of Netflix
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

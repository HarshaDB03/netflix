import React from "react";
import SignupForm from "../components/auth/SignupForm";
import { Link } from "react-router-dom";

const Signup: React.FC = () => {
    return (
        <div className="min-h-screen relative flex items-center justify-center">
            {/* Background */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://assets.nflxext.com/ffe/siteui/vlv3/bfc0fc46-24f6-4d70-85b3-7799315c01dd/web/IN-en-20240923-TRIFECTA-perspective_74e21c52-def9-479e-ae8e-07078e0f3a82_medium.jpg')`,
                }}
            />

            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-20 px-6 md:px-12 py-5">
                <Link to="/">
                    <svg viewBox="0 0 111 30" className="h-8 md:h-10 fill-[#E50914]" aria-hidden="true">
                        <path d="M105.06 1.519l-1.272 10.092c-.141 1.118-.307 2.234-.438 3.352h-.071c-.419-1.259-.844-2.504-1.309-3.741L98.84 1.519H93.72v27.078h4.487v-9.937c0-1.656-.036-4.087-.107-5.884h.071l1.486 3.776 3.565 8.729h1.521l3.566-8.835 1.485-3.67h.072c-.072 1.798-.108 4.228-.108 5.884v9.937h4.523V1.519h-5.115l-2.705 7.06c-.321.82-.607 1.725-.893 2.617h-.072c-.285-.892-.572-1.797-.893-2.617l-2.669-7.06h-5.129zM80.776 28.596h4.98V1.519h-4.98v27.077zM72.064 28.596h4.98V1.519h-4.98v27.077zM59.81 1.519v27.077h14.336v-4.39H64.79v-7.132h8.11v-4.39h-8.11V5.909h9.036V1.52H59.81zM42.342 5.909h6.022v22.687h4.98V5.909h6.022V1.52H42.342v4.39zM34.153 13.725h8.252V9.335h-8.252V5.909h8.929V1.52H29.173v27.077h14.336v-4.39h-9.356v-10.48zM19.26 1.519H14.28v16.854l.036 4.425h-.072l-1.699-3.742L5.201 1.519H0v27.078h4.98V11.684l-.036-4.353h.072l1.7 3.67 7.343 17.595h5.201V1.519z" />
                    </svg>
                </Link>
            </div>

            {/* Form */}
            <div className="relative z-10 w-full px-4 mt-10">
                <SignupForm />
            </div>
        </div>
    );
};

export default Signup;

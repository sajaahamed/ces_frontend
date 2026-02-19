// src/pages/ForgotPassword.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/bg-pera.jpg";
import logoImage from "../assets/logo1.png";
import authAPI from "../services/authAPI";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setMessage("Please enter a valid email address");
      setMessageType("error");
      return;
    }

    setIsLoading(true);
    try {
      await authAPI.forgotPassword(email);
      setMessage("Password reset OTP has been sent to your email. Please check your inbox.");
      setMessageType("success");

      // Store email for reset password page
      localStorage.setItem("resetEmail", email);

      // Redirect to reset password page after 3 seconds
      setTimeout(() => {
        navigate("/reset-password");
      }, 3000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to send reset email. Please try again."
      );
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen w-screen bg-cover bg-center flex items-center justify-center overflow-auto py-8"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Soft green translucent blurred background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-300/30 via-green-200/25 to-transparent backdrop-blur-sm"></div>

      {/* Floating decorative shapes */}
      <div className="hidden lg:block absolute top-20 left-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="hidden lg:block absolute bottom-20 right-20 w-96 h-96 bg-red-900/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Forgot Password card */}
      <div className="relative z-10 w-[95%] sm:w-[90%] md:w-[85%] lg:w-full max-w-2xl min-h-[450px] lg:h-[500px] rounded-3xl shadow-2xl overflow-hidden border border-yellow-600/30 animate-fade-in-up flex flex-col lg:flex-row bg-white">
        
        {/* Left side - Branding */}
        <div className="hidden md:flex w-full lg:w-1/2 bg-gradient-to-br from-[#8B0000] via-[#A0001C] to-[#6B0000] flex-col items-center justify-center px-8 py-8 text-center relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-400/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-400/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 space-y-4 animate-slide-in-left">
            <div className="animate-float">
              <img 
                src={logoImage} 
                alt="University of Peradeniya Logo" 
                className="w-48 h-auto drop-shadow-2xl mx-auto filter brightness-110" 
              />
            </div>

            <div className="flex flex-col items-center space-y-2">
              <div className="flex items-center gap-2 animate-fade-in delay-200">
                <svg className="w-8 h-8 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span className="text-3xl font-extrabold text-yellow-300 drop-shadow-lg">
                  Reset
                </span>
              </div>
              
              <span className="text-lg font-medium text-yellow-100/90 drop-shadow">
                Your Password
              </span>
              
              <span className="text-xl font-semibold text-yellow-300 drop-shadow">
                Secure & Easy
              </span>
            </div>

            <div className="pt-4 border-t border-yellow-400/30 animate-fade-in delay-600">
              <p className="text-yellow-100 font-semibold text-sm">
                Enter your email to receive reset instructions
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Forgot Password Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-gray-50 via-white to-gray-100">
          
          <div className="w-full max-w-sm relative z-10 animate-slide-in-right">
            {/* Title */}
            <div className="text-center mb-6">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 drop-shadow mb-2">
                Forgot Password
              </h1>
              <p className="text-gray-600 text-sm">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>

            {/* Message alerts */}
            {message && (
              <div className={`mb-4 p-3 rounded-lg text-sm ${
                messageType === 'success' 
                  ? 'bg-green-100 text-green-800 border border-green-300' 
                  : 'bg-red-100 text-red-800 border border-red-300'
              }`}>
                {message}
              </div>
            )}

            {/* Forgot Password Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition"
                  placeholder="Enter your email address"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#8B0000] to-[#A0001C] text-white font-semibold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>

            {/* Back to Login */}
            <p className="text-center text-gray-600 text-sm mt-6">
              Remember your password?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-[#8B0000] font-semibold hover:underline"
              >
                Back to Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

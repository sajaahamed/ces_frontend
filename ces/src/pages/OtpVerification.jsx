// src/pages/OtpVerification.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/bg-pera.jpg";
import logoImage from "../assets/logo1.png";
import authAPI from "../services/authAPI";

const OtpVerification = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    // Get email from localStorage (set during registration)
    const storedEmail = localStorage.getItem("registrationEmail");
    if (storedEmail) {
      setEmail(storedEmail);
    }
  }, []);

  // Countdown timer for resend OTP
  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(timer - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(value);
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!otp || otp.length !== 6) {
      setMessage("Please enter a valid 6-digit OTP");
      setMessageType("error");
      return;
    }

    setIsLoading(true);
    try {
      await authAPI.verifyOtp(email, otp);
      setMessage("Email verified successfully! You will be able to login once the admin activates your account.");
      setMessageType("success");
      
      // Clear localStorage
      localStorage.removeItem("registrationEmail");
      
      // Redirect to login after 5 seconds
      setTimeout(() => {
        navigate("/login");
      }, 5000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "OTP verification failed. Please try again."
      );
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setMessage("");
    setResendLoading(true);
    try {
      await authAPI.verifyOtp(email, ""); // This would trigger resending OTP (implement in backend)
      setMessage("OTP resent to your email. Please check your inbox.");
      setMessageType("success");
      setTimer(60); // 60 second cooldown
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to resend OTP. Please try again."
      );
      setMessageType("error");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen w-screen bg-cover bg-center flex items-center justify-center overflow-auto py-8"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000]/40 via-[#A0001C]/30 to-[#6B0000]/40 backdrop-blur-[2px]"></div>

      {/* Floating decorative shapes */}
      <div className="hidden lg:block absolute top-20 left-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="hidden lg:block absolute bottom-20 right-20 w-96 h-96 bg-red-900/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* OTP Verification card */}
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
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="text-3xl font-extrabold text-yellow-300 drop-shadow-lg">
                  Verify
                </span>
              </div>
              
              <span className="text-lg font-medium text-yellow-100/90 drop-shadow">
                Your Email Address
              </span>
              
              <span className="text-xl font-semibold text-yellow-300 drop-shadow">
                with One-Time Password
              </span>
            </div>

            <div className="pt-4 border-t border-yellow-400/30 animate-fade-in delay-600">
              <p className="text-yellow-100 font-semibold text-sm">
                We've sent a verification code to your email
              </p>
            </div>
          </div>
        </div>

        {/* Right side - OTP Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-gray-50 via-white to-gray-100">
          
          <div className="w-full max-w-sm relative z-10 animate-slide-in-right">
            {/* Title */}
            <div className="text-center mb-6">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 drop-shadow mb-2">
                Verify OTP
              </h1>
              <p className="text-gray-600 text-sm">
                Enter the 6-digit code sent to
              </p>
              <p className="text-gray-800 font-semibold text-sm mt-1">
                {email}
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

            {/* OTP Form */}
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              {/* OTP Input */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  One-Time Password
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={handleOtpChange}
                  maxLength="6"
                  className="w-full px-4 py-3 text-center text-2xl tracking-widest border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition"
                  placeholder="000000"
                />
                <p className="text-gray-500 text-xs mt-2">
                  Enter the 6-digit code from your email
                </p>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={isLoading || otp.length !== 6}
                className="w-full bg-gradient-to-r from-[#8B0000] to-[#A0001C] text-white font-semibold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Verifying..." : "Verify OTP"}
              </button>
            </form>

            {/* Resend OTP Section */}
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-gray-600 text-sm mb-3">
                Didn't receive the code?
              </p>
              <button
                onClick={handleResendOtp}
                disabled={resendLoading || timer > 0}
                className="text-[#8B0000] font-semibold hover:underline disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                {resendLoading ? "Resending..." : timer > 0 ? `Resend in ${timer}s` : "Resend OTP"}
              </button>
            </div>

            {/* Back to Login */}
            <p className="text-center text-gray-600 text-sm mt-6">
              Already verified?{" "}
              <button
                onClick={() => {
                  localStorage.removeItem("registrationEmail");
                  navigate("/login");
                }}
                className="text-[#8B0000] font-semibold hover:underline"
              >
                Go to Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;

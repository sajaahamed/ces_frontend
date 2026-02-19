// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/bg-pera.jpg";
import logoImage from "../assets/logo1.png";
import authAPI from "../services/authAPI";

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "STUDENT",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setMessage("First name is required");
      setMessageType("error");
      return false;
    }
    if (!formData.lastName.trim()) {
      setMessage("Last name is required");
      setMessageType("error");
      return false;
    }
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setMessage("Please enter a valid email");
      setMessageType("error");
      return false;
    }
    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters");
      setMessageType("error");
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      setMessageType("error");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      await authAPI.register(
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.password,
        formData.role
      );
      setMessage("Registration successful! Please check your email for OTP verification. Note: Admin approval is required after verification.");
      setMessageType("success");
      
      // Store email for OTP verification page
      localStorage.setItem("registrationEmail", formData.email);
      
      // Redirect to OTP verification page after 2 seconds
      setTimeout(() => {
        navigate("/verify-otp");
      }, 2000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed. Please try again."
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
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000]/40 via-[#A0001C]/30 to-[#6B0000]/40 backdrop-blur-[2px]"></div>

      {/* Floating decorative shapes */}
      <div className="hidden lg:block absolute top-20 left-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="hidden lg:block absolute bottom-20 right-20 w-96 h-96 bg-red-900/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Registration card */}
      <div className="relative z-10 w-[95%] sm:w-[90%] md:w-[85%] lg:w-full max-w-4xl min-h-[600px] lg:h-[650px] rounded-3xl shadow-2xl overflow-hidden border border-yellow-600/30 animate-fade-in-up flex flex-col lg:flex-row mx-4">
        
        {/* Left side - Branding - hidden on mobile */}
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
                <span className="text-4xl font-extrabold text-yellow-300 drop-shadow-lg">
                  Join Us
                </span>
              </div>
              
              <span className="text-lg font-medium text-yellow-100/90 drop-shadow">
                Start Your Learning Journey
              </span>
              
              <span className="text-xl font-semibold text-yellow-300 drop-shadow">
                at University of Peradeniya
              </span>
            </div>

            <div className="pt-4 border-t border-yellow-400/30 animate-fade-in delay-600">
              <p className="text-yellow-100 font-semibold">
                Create your account today
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Registration form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-gray-50 via-white to-gray-100">
          
          <div className="w-full max-w-sm relative z-10 animate-slide-in-right">
            {/* Title */}
            <div className="text-center mb-6">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 drop-shadow">
                Register
              </h1>
              <p className="text-gray-600 text-sm mt-2">
                Create your account to get started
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

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* First Name and Last Name - Two columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition"
                    placeholder="Enter your first name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              {/* Email and Role - Two columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Role
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition"
                  >
                    <option value="STUDENT">Student</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition pr-10"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B0000] focus:ring-2 focus:ring-[#8B0000]/20 transition pr-10"
                    placeholder="Confirm your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#8B0000] to-[#A0001C] text-white font-semibold py-3 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {isLoading ? "Registering..." : "Register"}
              </button>
            </form>

            {/* Login Link */}
            <p className="text-center text-gray-600 mt-6">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                className="text-[#8B0000] font-semibold hover:underline"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

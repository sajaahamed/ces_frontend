// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/bg-pera.jpg";
import logoImage from "../assets/logo1.png";
import authAPI from "../services/authAPI";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const navigate = useNavigate();

  const showPopup = (message, type = "error") => {
    setPopup({ show: true, message, type });
    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 5000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setPopup({ show: false, message: "", type: "" });
    try {
      const response = await authAPI.login(formData.email, formData.password);
      authAPI.setToken(response.data.token);
      // Persist a small `user` object for frontend role routing.
      let userObj = response.data.user;
      const token = response.data.token;
      if (!userObj && token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
          const firstName = payload.firstName || '';
          const lastName = payload.lastName || '';
          const fullName = `${firstName} ${lastName}`.trim() || payload.sub || formData.email;
          userObj = {
            firstName,
            lastName,
            name: fullName,
            role: payload.role || (payload.roles && payload.roles[0]) || 'STUDENT',
          };
        } catch (err) {
          userObj = { name: formData.email, role: 'STUDENT' };
        }
      }
      if (userObj) {
        localStorage.setItem('user', JSON.stringify(userObj));
      }
      showPopup("Login successful! Redirecting...", "success");
      console.log("Login Success:", response.data, userObj);
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (error) {
      showPopup(
        error.response?.data?.message ||
          "Login failed. Please check your credentials.",
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="relative h-screen w-screen bg-cover bg-center flex items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Soft green translucent blurred background overlay (slightly more transparent) */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-300/30 via-green-200/25 to-transparent backdrop-blur-sm fixed"></div>

      {/* Floating Popup Notification */}
      {popup.show && (
        <div className={`fixed top-10 left-1/2 -translate-x-1/2 z-[100] min-w-[300px] max-w-[90%] px-6 py-4 rounded-2xl shadow-2xl border-2 backdrop-blur-md animate-fade-in-down flex items-center gap-3 bg-white/95 ${
          popup.type === "success" 
            ? "border-green-100 text-green-800" 
            : "border-red-100 text-red-800"
        }`}>
          {popup.type === "success" ? (
            <svg className="w-6 h-6 shrink-0 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-6 h-6 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          <span className="font-medium text-sm sm:text-base">{popup.message}</span>
          <button 
            onClick={() => setPopup({ ...popup, show: false })}
            className="ml-auto hover:scale-110 transition-transform text-red-500 bg-red-50 p-1 rounded-full"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      )}

      {/* Floating decorative shapes - hidden on mobile */}
      <div className="hidden lg:block absolute top-20 left-20 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="hidden lg:block absolute bottom-20 right-20 w-96 h-96 bg-red-900/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="hidden lg:block absolute top-1/2 left-1/4 w-64 h-64 bg-yellow-300/5 rounded-full blur-2xl animate-bounce-slow"></div>

      {/* Responsive split card */}
      <div className="relative z-10 flex w-[95%] sm:w-[90%] md:w-[85%] lg:w-full max-w-2xl lg:h-[550px] rounded-3xl shadow-2xl overflow-hidden border border-yellow-600/30 animate-fade-in-up flex-col lg:flex-row mx-4">
        
        {/* Left side - University branding - hidden on mobile, shown on tablet/desktop */}
        <div className="hidden md:flex w-full lg:w-1/2 bg-gradient-to-br from-[#8B0000] via-[#A0001C] to-[#6B0000] flex-col items-center justify-center px-4 sm:px-8 py-8 text-center relative overflow-hidden">
          
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-400/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-400/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 space-y-3 sm:space-y-4 animate-slide-in-left">
            {/* Logo */}
            <div className="animate-float">
              <img 
                src={logoImage} 
                alt="University of Peradeniya Logo" 
                className="w-32 sm:w-40 md:w-48 h-auto drop-shadow-2xl mx-auto filter brightness-110" 
              />
            </div>

            {/* Welcome text */}
            <div className="flex flex-col items-center space-y-1 sm:space-y-2">
              <div className="flex items-center gap-2 animate-fade-in delay-200 flex-wrap justify-center">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L6.394 9.62l5 2.143 7-3a1 1 0 000-1.84l-7-3zM14 10.5v4.75c0 .41-.34.75-.75.75h-6.5c-.41 0-.75-.34-.75-.75V10.5l-.75-.75h-.5l2.5 1.5 4-2.5v3.25h2V8.75l2-1.25v3z" />
                </svg>
                <span className="text-2xl sm:text-3xl font-extrabold text-yellow-300 drop-shadow-lg">
                  Welcome
                </span>
              </div>
              
              <span className="text-base sm:text-lg font-medium text-yellow-100/90 drop-shadow animate-fade-in delay-300">
                to
              </span>
              
              <span className="text-lg sm:text-xl font-bold text-yellow-200 drop-shadow-lg leading-tight animate-fade-in delay-400">
                Course Enrollment
              </span>
              
              <span className="text-base sm:text-lg font-semibold text-yellow-300 drop-shadow animate-fade-in delay-500">
                System
              </span>
            </div>

            {/* University name */}
            <div className="pt-2 border-t border-yellow-400/30 animate-fade-in delay-600">
              <p className="text-yellow-100 font-semibold text-sm sm:text-base">
                University of Peradeniya
              </p>
            </div>

            {/* Feature icons */}
            <div className="flex gap-3 sm:gap-4 justify-center pt-2 animate-fade-in delay-700">
              {[
                { icon: 'book', label: 'Courses' },
                { icon: 'users', label: 'Faculty' },
                { icon: 'graduation', label: 'Students' }
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-1 group">
                  <div className="p-1.5 sm:p-2 bg-yellow-400/20 rounded-full group-hover:bg-yellow-400/30 transition-all duration-300 group-hover:scale-110">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-200" fill="currentColor" viewBox="0 0 20 20">
                      {item.icon === 'book' && (
                        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                      )}
                      {item.icon === 'users' && (
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      )}
                      {item.icon === 'graduation' && (
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L6.394 9.62l5 2.143 7-3a1 1 0 000-1.84l-7-3zM14 10.5v4.75c0 .41-.34.75-.75.75h-6.5c-.41 0-.75-.34-.75-.75V10.5l-.75-.75h-.5l2.5 1.5 4-2.5v3.25h2V8.75l2-1.25v3z" />
                      )}
                    </svg>
                  </div>
                  <span className="text-[10px] text-yellow-100/80">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right side - Modern login form - full width on mobile */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-white/40 lg:bg-white/50 backdrop-blur-none border border-green-100/40 relative overflow-hidden self-stretch">
          
          {/* Decorative elements - hidden on mobile */}
          <div className="hidden lg:block absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-yellow-200/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="hidden lg:block absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-red-200/20 to-transparent rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="w-full max-w-[280px] relative z-10 animate-slide-in-right">
            {/* Login title with icon */}
            <div className="text-center mb-3 sm:mb-4 pt-1 sm:pt-2 flex flex-col items-center">
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#8B0000] to-[#A0001C] rounded-2xl mb-1 sm:mb-2 shadow-lg animate-scale-in">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#8B0000]">
                Sign In
              </h2>
              <p className="text-gray-500 text-[10px] sm:text-xs mt-1 sm:mt-2">Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2 sm:space-y-3">
              {/* Email input */}
              <div className="group animate-fade-in delay-100">
                <label className="block text-gray-700 font-medium mb-0.5 sm:mb-1 text-[10px] sm:text-xs">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-focus-within:text-[#8B0000] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full pl-8 sm:pl-10 pr-2 sm:pr-3 py-1.5 sm:py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#8B0000] focus:ring-4 focus:ring-[#8B0000]/10 bg-white shadow-sm transition-all duration-300 hover:border-gray-300 text-xs sm:text-sm"
                  />
                </div>
              </div>

              {/* Password input */}
              <div className="group animate-fade-in delay-200">
                <label className="block text-gray-700 font-medium mb-0.5 sm:mb-1 text-[10px] sm:text-xs">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-2 sm:pl-3 flex items-center pointer-events-none">
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 group-focus-within:text-[#8B0000] transition-colors" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-1.5 sm:py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#8B0000] focus:ring-4 focus:ring-[#8B0000]/10 bg-white shadow-sm transition-all duration-300 hover:border-gray-300 text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-2 sm:pr-3 flex items-center text-gray-400 hover:text-[#8B0000] transition-colors"
                  >
                    {showPassword ? (
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                      </svg>
                    ) : (
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#8B0000] via-[#A0001C] to-[#8B0000] text-white py-2 sm:py-2.5 rounded-xl font-semibold hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed animate-fade-in delay-300 group overflow-hidden relative text-xs sm:text-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {isLoading ? (
                  <>
                    <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Sign In</span>
                  </>
                )}
              </button>
            </form>

            {/* Forgot Password */}
            <div className="text-center mt-3 sm:mt-4 animate-fade-in delay-400 flex flex-col items-center gap-1.5">
              <button 
                onClick={() => navigate("/forgot-password")}
                className="text-[#8B0000] font-medium text-[10px] sm:text-xs hover:text-[#A0001C] transition-colors hover:underline inline-flex items-center gap-1 group"
              >
                <span>Forgot Password?</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              
              <div className="text-gray-600 text-[10px] sm:text-xs">
                Don't have an account?{" "}
                <a 
                  href="/register"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/register");
                  }}
                  className="text-[#8B0000] font-bold hover:text-[#A0001C] hover:underline transition-colors cursor-pointer"
                >
                  Register Now
                </a>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-gray-200 text-center animate-fade-in delay-500">
              <p className="text-[10px] text-gray-500">
                Protected by University of Peradeniya Security
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet University Branding - Shown only on mobile/tablet */}
      <div className="absolute top-4 left-0 right-0 flex justify-center md:hidden z-20">
        <div className="bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-yellow-600/30">
          <div className="flex items-center gap-2">
            <img 
              src={logoImage} 
              alt="University Logo" 
              className="w-8 h-auto" 
            />
            <span className="text-yellow-300 text-sm font-semibold">
              University of Peradeniya
            </span>
          </div>
        </div>
      </div>

      {/* Bottom decorative text - responsive positioning */}
      <div className="absolute bottom-2 sm:bottom-4 left-0 right-0 flex justify-center animate-fade-in delay-1000 pointer-events-none">
        <div className="bg-black/20 backdrop-blur-md px-6 py-2 sm:px-8 sm:py-3 rounded-full border border-white/10 pointer-events-auto">
          <p className="text-white/70 text-xs sm:text-sm text-center whitespace-nowrap">
            © 2026 University of Peradeniya. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
            transform: translateY(-20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      .animate-fade-in-down {
        animation: fade-in-down 0.5s ease-out forwards;
      }

      @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-in-left {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes scale-in {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.6s ease-out;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.6s ease-out;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-600 { animation-delay: 600ms; }
        .delay-700 { animation-delay: 700ms; }
        .delay-1000 { animation-delay: 1000ms; }

        /* Responsive touch targets */
        @media (max-width: 640px) {
          button, input, .rounded-full {
            min-height: 44px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
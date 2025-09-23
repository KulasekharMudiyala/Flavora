import React, { useState } from "react";

const AuthPopup = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-all duration-300">
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 p-8 transform transition-all duration-500 scale-100 ">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-amber-500 transition-colors duration-300 cursor-pointer"
          aria-label="Close popup"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-rose-500">
            {isLogin ? "Welcome Back" : "Join Flavora"}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {isLogin ? "Sign in to explore delicious recipes" : "Create an account to start your culinary journey"}
          </p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {!isLogin && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-300"
                aria-label="Full Name"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-300"
              aria-label="Email Address"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-300"
              aria-label="Password"
            />
          </div>
          {isLogin && (
            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm text-gray-600">
                <input type="checkbox" className="h-4 w-4 text-amber-500 focus:ring-amber-300 rounded" />
                <span className="ml-2">Remember me</span>
              </label>
              <a href="#" className="text-sm text-amber-500 hover:text-amber-600 transition-colors duration-300">
                Forgot Password?
              </a>
            </div>
          )}
          <button
            className="w-full py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white font-semibold rounded-full hover:from-amber-600 hover:to-rose-600 transition-all duration-300 cursor-pointer"
            aria-label={isLogin ? "Sign In" : "Sign Up"}
          >
            {isLogin ? "Sign In" : "Sign Up"}
          </button>
        </div>

        {/* Toggle Between Login and Signup */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-1 text-amber-500 hover:text-amber-600 font-medium transition-colors duration-300"
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>

        {/* Social Login Options */}
        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>
          <div className="mt-4 flex justify-center space-x-4">
            {[
              { name: "Google", icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.36c.06.86.06 1.73 0 2.58l.01.07c.02.26-.02.52-.12.77-.1.25-.26.48-.47.66-.21.18-.47.32-.76.42-.29.1-.61.15-.94.15-.33 0-.65-.05-.94-.15-.29-.1-.55-.24-.76-.42-.21-.18-.37-.41-.47-.66-.1-.25-.14-.51-.12-.77l.01-.07c-.06-.86-.06-1.73 0-2.58l-.01-.07c-.02-.26.02-.52.12-.77.1-.25.26-.48.47-.66.21-.18.47-.32.76-.42.29-.1.61-.15.94-.15.33 0 .65.05.94.15.29.1.55.24.76.42.21.18.37.41.47.66.1.25.14.51.12.77l-.01.07z" },
              { name: "Facebook", icon: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" },
            ].map((social) => (
              <button
                key={social.name}
                className="p-3 bg-gray-100 rounded-full hover:bg-amber-100 transition-colors duration-300"
                aria-label={`Sign in with ${social.name}`}
              >
                <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d={social.icon} />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPopup;
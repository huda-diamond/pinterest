import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPinterest, FaEye, FaEyeSlash, FaGoogle, FaFacebook } from 'react-icons/fa';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-10 rounded-[32px] shadow-2xl w-full max-w-md flex flex-col items-center text-center">
        {/* Logo */}
        <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center mb-5 shadow-lg">
          <FaPinterest className="text-white text-3xl" />
        </div>

        <h1 className="text-3xl font-bold mb-2">Welcome to Pinterest</h1>
        <p className="text-gray-500 mb-8 text-sm font-medium">Find new ideas to try</p>

        {/* Social login */}
        <div className="w-full space-y-3 mb-6">
          <button className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all text-sm">
            <FaGoogle className="text-red-500" /> Continue with Google
          </button>
          <button className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all text-sm">
            <FaFacebook className="text-blue-600" /> Continue with Facebook
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center w-full gap-3 mb-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-gray-400 text-xs font-semibold">OR</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Form */}
        <form className="w-full space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3.5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-gray-800 transition-all bg-gray-50 focus:bg-white text-sm font-medium"
          />

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-gray-800 transition-all bg-gray-50 focus:bg-white text-sm font-medium pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white font-bold py-3.5 rounded-full hover:bg-red-700 active:scale-[0.98] transition-all shadow-lg hover:shadow-xl text-sm"
          >
            Log in
          </button>
        </form>

        <p className="text-red-600 text-sm font-semibold mt-4 cursor-pointer hover:underline">
          Forgot your password?
        </p>

        <hr className="w-full my-6 border-gray-100" />

        <p className="text-gray-500 text-xs px-4 leading-relaxed">
          By continuing, you agree to Pinterest's{' '}
          <span className="font-semibold underline cursor-pointer">Terms of Service</span> and{' '}
          <span className="font-semibold underline cursor-pointer">Privacy Policy</span>.
        </p>

        <hr className="w-full my-6 border-gray-100" />

        <Link
          to="/"
          className="text-sm font-bold hover:underline text-gray-700"
        >
          Not on Pinterest yet? <span className="text-red-600">Sign up</span>
        </Link>
      </div>
    </div>
  );
};

export default Login;

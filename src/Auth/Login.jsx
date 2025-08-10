
import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      navigate('/Homepage');
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  

  return (
    <div>

    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="grid md:grid-cols-2 gap-10 bg-white p-10 rounded-lg shadow-md max-w-5xl w-full">

        {/* Left Side (Info Section) */}
        <div className="space-y-6 hidden md:block">
          <h1 className="text-2xl font-bold text-blue-600">Flowbite</h1>
          <div>
            <h2 className="font-semibold text-lg">✅ Get started quickly</h2>
            <p className="text-gray-600">Integrate with developer-friendly APIs or choose low-code.</p>
          </div>
          <div>
            <h2 className="font-semibold text-lg">✅ Support any business model</h2>
            <p className="text-gray-600">Host code that you don't want to share with the world in private.</p>
          </div>
          <div>
            <h2 className="font-semibold text-lg">✅ Join millions of businesses</h2>
            <p className="text-gray-600">
              Flowbite is trusted by ambitious startups and enterprises of every size.
            </p>
          </div>
          <div className="text-sm text-gray-400 space-x-4">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Terms & Conditions</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
        </div>

        {/* Right Side (Login Form) */}
        <div className="w-full max-w-md mx-auto space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Welcome back</h2>

          {/* Social buttons */}
          <div className="flex space-x-4">
            <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded hover:bg-gray-100">
              <img src="https://img.icons8.com/color/16/google-logo.png" alt="Google logo" />
              Log in with Google
            </button>
            <button className="w-full flex items-center justify-center gap-2 border border-gray-300 py-2 rounded hover:bg-gray-100">
              <img src="https://img.icons8.com/ios-filled/20/000000/mac-os.png" alt="Apple logo" />
              Log in with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center space-x-2 text-gray-400">
            <hr className="w-full border-gray-300" />
            <span className="text-sm">or</span>
            <hr className="w-full border-gray-300" />
          </div>

          {/* Login Form */}
          <form className="space-y-4 md:space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="w-full border px-3 py-2 rounded focus:outline-none focus:border-red-600"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full border px-3 py-2 rounded focus:outline-none focus:border-red-600"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="border rounded" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-red-500 hover:underline">Forgot password?</a>
            </div>

            <button type="submit" className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">
              Sign in to your account
            </button>
          </form>

          <p className="text-sm text-center text-gray-500">
            Don’t have an account yet?

            <Link to="/signup" className="text-red-500 font-medium hover:underline"> Sign up here </Link>
           
          </p>
        </div>
      </div>
    </div>
    </div>
  );
}


export default Login;

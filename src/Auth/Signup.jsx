// src/Auth/Signup.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert(`Account created successfully! Welcome, ${fullName}`);
      navigate('/Homepage');
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="bg-white p-10 rounded-lg shadow-md max-w-md w-full space-y-6">
        <h2 className="text-xl font-bold text-gray-900 text-center">
          Create your account
        </h2>

        <form className="space-y-4 md:space-y-6" onSubmit={handleSignup}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded focus:outline-none focus:border-red-600"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded focus:outline-none focus:border-red-600"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded focus:outline-none focus:border-red-600"
              placeholder="Create a password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
          >
            Create account
          </button>
        </form>

        <p className="text-sm text-center text-gray-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-red-500 font-medium hover:underline hover:text-red-700"
          >
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;

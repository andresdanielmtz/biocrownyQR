import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { PrimaryButton } from '../components/PrimaryButton';
import { LogIn, User, Lock } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - just navigate to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="bg-sky-500 w-24 h-24 rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-lg">
              <span className="text-white font-bold text-3xl">BC</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Biocrowny</h1>
            <p className="text-gray-500 text-lg">QR Scanner App</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-3 text-lg font-semibold">
                Employee ID
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-4 py-5 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:border-sky-500"
                  placeholder="Enter your ID"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-3 text-lg font-semibold">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-4 py-5 border-2 border-gray-300 rounded-xl text-lg focus:outline-none focus:border-sky-500"
                  placeholder="Enter password"
                />
              </div>
            </div>

            <div className="pt-4">
              <PrimaryButton type="submit" fullWidth icon={<LogIn />}>
                Login
              </PrimaryButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

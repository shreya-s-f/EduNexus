import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Lock, Mail, User, Building2, Hash, Phone } from 'lucide-react';
import { Card3D } from '../components/3d/Card3D';
import { Campus3DOrbit } from '../components/3d/Campus3DOrbit';
import { Button } from '../components/common/Button';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'STUDENT',
    department: 'ISE',
    usn: '',
    phone: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      setErrorMsg('Please fill in all mandatory fields.');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    try {
      await register(formData);
      addToast('success', 'Registration Successful', 'Welcome to EduNexus Campus Network!');
      navigate(formData.role === 'STUDENT' ? '/student/dashboard' : '/faculty/dashboard');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Registration failed. User may already exist.';
      setErrorMsg(msg);
      addToast('error', 'Registration Error', msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] flex items-center justify-center py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-4">
        <div className="text-center space-y-1.5">
          <div className="flex justify-center">
            <Campus3DOrbit variant="compact" />
          </div>
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="text-2xl font-extrabold text-zinc-900 dark:text-white flex items-center gap-1.5">
              EduNexus
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
            </span>
          </Link>
          <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">Create Campus Account</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Register as a Student, Faculty Member, or Campus Scholar</p>
        </div>

        <Card3D glowColor="pink" intensity={8}>
          <div className="p-6 sm:p-7 space-y-4 bg-white/80 dark:bg-black/80 backdrop-blur-xl rounded-2xl border border-pink-200/70 dark:border-pink-400/25">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-pink-50 dark:bg-pink-950/60 border border-pink-300 text-xs text-pink-700 dark:text-pink-300">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-pink-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-pink-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="student@edunexus.demo"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-pink-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none"
                  >
                    <option value="STUDENT">Student</option>
                    <option value="FACULTY">Faculty Member</option>
                    <option value="ALUMNI">Alumni</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Department
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none"
                  >
                    <option value="ISE">Information Science & Engg.</option>
                    <option value="CSE">Computer Science & Engg.</option>
                    <option value="ECE">Electronics & Communication</option>
                    <option value="ME">Mechanical Engineering</option>
                    <option value="CV">Civil Engineering</option>
                    <option value="EEE">Electrical & Electronics</option>
                  </select>
                </div>
              </div>

              {formData.role === 'STUDENT' && (
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    University Seat Number (USN)
                  </label>
                  <div className="relative">
                    <Hash className="w-4 h-4 text-pink-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={formData.usn}
                      onChange={(e) => setFormData({ ...formData, usn: e.target.value })}
                      placeholder="e.g. 1EN21IS045"
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-pink-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none uppercase"
                    />
                  </div>
                </div>
              )}

              <Button type="submit" isLoading={isLoading} className="w-full mt-2 shadow-3d-pink">
                Complete Registration
              </Button>
            </form>

            <div className="text-center pt-2 border-t border-pink-100 dark:border-zinc-800 text-xs text-zinc-500">
              Already registered?{' '}
              <Link to="/login" className="font-bold text-pink-600 dark:text-pink-300 hover:underline">
                Sign In here
              </Link>
            </div>
          </div>
        </Card3D>
      </div>
    </div>
  );
};

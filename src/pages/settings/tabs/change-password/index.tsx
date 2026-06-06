import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useChangePasswordMutation } from '../../../../redux/services/auth/authApi';
import { Eye, EyeOff } from 'lucide-react';
export const ChangePassword = () => {

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); 
const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validations
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all the fields!");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New password and confirm password do not match!");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("New password must be at least 6 characters long!");
      return;
    }

    try {
      // Call the mutation and wait for the response
      await changePassword({ currentPassword, newPassword, confirmPassword }).unwrap();
      
      toast.success("Password changed successfully! 🎉");
      
      // Clear the form after success
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      // Handle backend error
      toast.error(err?.data?.message || "An error occurred while changing the password.");
    }
  };

  return (
    <div className="space-y-6 pr-2"> 
      <div className="bg-gray-200 dark:bg-gray-800 p-6 rounded-xl shadow-2xl">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Change Password</h3>
        <p className="text-sm text-gray-500 mb-6">Update your password to keep your account secure.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4 ">
          
          {/* Current Password Field */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Current Password</label>
            <div className="relative flex items-center">
              <input 
                type={showCurrent ? "text" : "password"} 
                placeholder="••••••••" 
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full p-3 pr-10 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <button
                type="button" 
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition"
              >
                {showCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* New Password Field */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">New Password</label>
            <div className="relative flex items-center">
              <input 
                type={showNew ? "text" : "password"} 
                placeholder="••••••••" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-3 pr-10 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition"
              >
                {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password Field */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Confirm New Password</label>
            <div className="relative flex items-center">
              <input 
                type={showConfirm ? "text" : "password"} 
                placeholder="••••••••" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-3 pr-10 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition"
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className={`mt-2 px-4 py-2 bg-secondary-500 text-white rounded-lg font-medium hover:bg-secondary-600 transition flex items-center justify-center ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};
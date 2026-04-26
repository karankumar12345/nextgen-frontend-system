import React, { useState } from 'react';
import { Mail, ShieldCheck, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useActivateUserMutation } from '../../redux/services/auth/authApi';

const VerificationPage: React.FC = () => {
  const [token, setToken] = useState('');
  const navigate = useNavigate();
 const [activateUser, { isLoading }] = useActivateUserMutation();

const handleActivate = async (e: React.FormEvent) => {
  e.preventDefault();
  const activation_token = sessionStorage.getItem("activation_token");

  if (!activation_token) {
    toast.error("Activation session expired. Please register again.");
    return;
  }

  try {
    const response = await activateUser({
      activation_token,
      activation_code: token,
    }).unwrap();

    toast.success(response.message);
    sessionStorage.removeItem("activation_token");
    navigate("/login");
  } catch (error: any) {
    toast.error(
      error?.data?.message || "Account activation failed"
    );
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="mx-auto w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
            <ShieldCheck className="w-10 h-10 text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Verify Your Account</h1>
          <p className="text-slate-400 mt-2">
            Enter the activation token sent to your email.
          </p>
        </div>

        <form onSubmit={handleActivate} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter activation token"
              required
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-800/80 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Verifying...
              </>
            ) : (
              'Verify Account'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerificationPage;


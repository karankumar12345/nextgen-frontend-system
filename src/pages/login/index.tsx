import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import InputField from "../../components/InputField";
import { useLoginUserMutation } from "../../redux/services/auth/authApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { userLogin } from "../../redux/services/auth/authSlice";

const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
 
    email: "",
    password: "",
  
  });


  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loginuser, { isLoading }]=useLoginUserMutation();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };



const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {

    const response = await loginuser(formData).unwrap();
    dispatch(
      userLogin({
        token: response.data.token,
        user: response.data.user,
      })
    );

    toast.success("Login successful");
    navigate("/dashboard");
  } catch (error: any) {
    toast.error(
      error?.data?.message || "Login failed. Please try again."
    );
  }
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Login</h1>
            <p className="text-slate-400">Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
       

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      

      
              <InputField
                icon={<Mail size={18} />}
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />

              <div className="relative">
                <InputField
                  icon={<Lock size={18} />}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

     

    <button
  type="submit"
  disabled={isLoading}
  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl disabled:opacity-50"
>
  {isLoading ? "Logging in..." : "Login"}
</button>
          </form>
           <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Sign up 
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};



export default LoginPage;

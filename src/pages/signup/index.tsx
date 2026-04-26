import React, { useState } from "react";
import { Eye, EyeOff, Upload, User, Mail, Lock, BadgeCheck } from "lucide-react";
import InputField from "../../components/InputField";
import { useRegisterUserMutation } from "../../redux/services/auth/authApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SignUp: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    full_name: "",
    username: "",
    email: "",
    password: "",
    profile_pic: null as File | null,
  });


  const navigate = useNavigate();
  const [registerUser, { isLoading }]=useRegisterUserMutation();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, profile_pic: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const submitData = new FormData();
submitData.append("role_id", "2");
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== "") {
        submitData.append(key, value);
      }
    });


    const response = await registerUser(submitData).unwrap();
sessionStorage.setItem("activation_token", response.data.token);

    toast.success(response.message || "Registration successful! Check your email.");
    navigate("/verification");
  } catch (error: any) {
    toast.error(
      error?.data?.message || "Registration failed. Please try again."
    );
  }
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-slate-400">Join us by filling in your details</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center">
              <label className="relative cursor-pointer group">
                <div className="w-28 h-28 rounded-full border-2 border-dashed border-slate-500 flex items-center justify-center overflow-hidden bg-slate-800 group-hover:border-blue-500 transition-colors">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Upload className="w-10 h-10 text-slate-400" />
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
              <p className="text-sm text-slate-400 mt-3">Upload Profile Picture</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField
                icon={<User size={18} />}
                name="full_name"
                placeholder="Full Name"
                value={formData.full_name}
                onChange={handleChange}
              />

              <InputField
                icon={<BadgeCheck size={18} />}
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
              />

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
  {isLoading ? "Creating Account..." : "Create Account"}
</button>
          </form>
           <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{' '}
            <a
              href="/login"
              className="font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
            >
              Sign in
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};



export default SignUp;

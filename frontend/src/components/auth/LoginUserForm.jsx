/* eslint-disable no-unused-vars */
import "../index.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import { getCurrentUser, loginUser } from "../../../redux/features/auth/authThunk";

function LoginUserForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  async function handleLoginFormSubmit(e) {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return;
    }
    try {
      await dispatch(
        loginUser({ email: formData.email, password: formData.password }),
      ).unwrap();

      const result = await dispatch(getCurrentUser()).unwrap();
      const user = result.user;

      if (user.role === "student") {
        navigate("/student/dashboard", { replace: true });
      } else if (user.role === "recruiter") {
        navigate("/recruiter/dashboard", { replace: true });
      } else {
        toast.error("Invalid user role.");
      }
    } catch (error) {
      toast.error(
        error?.errors?.[0]?.message || error?.message || "Login failed!",
      );
    }
    // console.log(formData);
  }

  function handleLoginFormChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <form
      className="mt-10 flex flex-col gap-7"
      onSubmit={handleLoginFormSubmit}
    >
      <div className="flex flex-col items-center gap-8">
        <button className="flex items-center justify-center gap-3 w-full border-2 border-slate-200 bg-none text-ink py-3 font-medium rounded-xl hover:bg-slate-50 cursor-pointer transition duration-150 ease-in-out">
          <FaGoogle /> Continue with Google
        </button>

        <p className="text-sm text-slate-400">or sign in with email</p>
      </div>

      {/* Email */}
      <div className="flex flex-col">
        <label className="form-label" htmlFor="email">
          Work or school email
        </label>
        <div className="relative">
          <Mail
            strokeWidth={1.8}
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            className="form-input-field px-10 py-3"
            placeholder="samroz@gmail.com"
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleLoginFormChange}
            required
          />
        </div>
      </div>

      {/* Password */}
      <div className="flex flex-col">
        <label className="form-label flex justify-between" htmlFor="email">
          Password
          <span>
            <a
              className="text-slate-400 hover:text-ink font-normal hover:underline hover:decoration-ink hover:decoration-[0.5] transition duration-150 ease-in"
              href="/"
            >
              {" "}
              Forgot Password
            </a>
          </span>
        </label>
        <div className="relative">
          <Lock
            strokeWidth={1.8}
            size={16}
            className=" absolute left-3 top-1/2 -translate-y-1/2 text-placeholder"
          />
          {showPassword ? (
            <Eye
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-placeholder absolute right-3 top-1/2 -translate-y-1/2"
              size={16}
              strokeWidth={1.25}
            />
          ) : (
            <EyeOff
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-placeholder absolute right-3 top-1/2 -translate-y-1/2"
              size={16}
              strokeWidth={1.25}
            />
          )}
          <input
            className="form-input-field px-10 py-3"
            placeholder="Create a password"
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            value={formData.password}
            onChange={handleLoginFormChange}
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-ink text-white py-3 font-semibold rounded-xl hover:bg-ink-hover cursor-pointer transition duration-150 ease-in-out"
      >
        Sign in
      </button>

      <div className="flex justify-between gap-3">
        <p>New to Krastel?</p>
        <Link
          className="hover:text-ember font-semibold hover:underline hover:decoration-ember hover:underline-offset-4 hover:decoration-2 transition-colors duration-100 ease-in"
          to="/register"
        >
          Create an Account
        </Link>
      </div>
    </form>
  );
}

export default LoginUserForm;

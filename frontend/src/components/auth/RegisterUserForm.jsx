/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/features/auth/authThunk";
import { toast } from "react-toastify";

import {
  GraduationCap,
  BriefcaseBusiness,
  UserRound,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CircleCheck,
} from "lucide-react";
import "../../index.css";

function RegisterUserForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPasswords, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAccepted: "",
    role: "",
  });

  const isPasswordMatched =
    formData.password.length > 0 &&
    formData.password === formData.confirmPassword;

  async function handleRegisterFormSubmit(e) {
    e.preventDefault();
    const { confirmPassword, ...rest } = formData;
    const userData = { ...rest };

    try {
        await dispatch(registerUser(userData)).unwrap();
        toast.success("Registration successful!");
        navigate("/register-otp", {
          state: { email: formData.email }
        });

    } catch (error) {
        toast.error(
            error?.errors?.[0]?.message ||
            error?.message ||
            "Registration failed!"
        );
    }
  }

  function handleRegisterFormChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleRoleSelect(role) {
    setFormData((prev) => ({
      ...prev,
      role: role,
    }));
  }

  return (
    <form
      className="mt-10 flex flex-col gap-7"
      onSubmit={handleRegisterFormSubmit}
    >
      {/* Full Name */}
      <div className="flex flex-col">
        <label className="form-label" htmlFor="fullName">
          Full name
        </label>
        <div className="relative">
          <UserRound
            strokeWidth={1.8}
            size={15}
            className=" absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
          />
          <input
            className="form-input-field px-10 py-3"
            placeholder="Samroz Burhan"
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleRegisterFormChange}
            required
          />
        </div>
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
            onChange={handleRegisterFormChange}
            required
          />
        </div>
      </div>

      {/* Password */}
      <div className="flex flex-col">
        <label className="form-label" htmlFor="email">
          Password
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
            onChange={handleRegisterFormChange}
            required
          />
        </div>
      </div>

      {/* Confirm Password */}
      <div className="flex flex-col">
        <label className="form-label" htmlFor="confirmPassword">
          Confirm Password
        </label>
        <div className="relative">
          {isPasswordMatched && (
            <CircleCheck
              size={17}
              strokeWidth={2}
              className="absolute right-10 top-1/2 -translate-y-1/2 text-green-600"
            />
          )}
          <Lock
            strokeWidth={1.8}
            size={16}
            className=" absolute left-3 top-1/2 -translate-y-1/2 text-placeholder"
          />
          {showConfirmPasswords ? (
            <Eye
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="text-placeholder absolute right-3 top-1/2 -translate-y-1/2"
              size={16}
              strokeWidth={1.25}
            />
          ) : (
            <EyeOff
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="text-placeholder absolute right-3 top-1/2 -translate-y-1/2"
              size={16}
              strokeWidth={1.25}
            />
          )}
          <input
            className="form-input-field px-10 py-3"
            placeholder="Retype your password"
            type={showConfirmPasswords ? "text" : "password"}
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleRegisterFormChange}
            required
          />
        </div>
      </div>

      {/* Role Selection */}
      <div className="flex flex-col">
        <label className="form-label mb-2">I'm joining as</label>

        <div className="grid grid-cols-2 gap-3">
          {/* Student */}
          <button
            type="button"
            onClick={() => handleRoleSelect("student")}
            aria-pressed={formData.role === "student"}
            className={`role-card ${
              formData.role === "student" ? "role-card-selected" : ""
            }`}
          >
            <span className="role-icon">
              <GraduationCap size={19} />
            </span>

            <span className="font-bold text-[15px]">Student</span>

            <span className="text-sm font-normal text-slate-500 leading-5">
              Discover opportunities and build a career.
            </span>
          </button>

          {/* Recruiter */}
          <button
            type="button"
            onClick={() => handleRoleSelect("recruiter")}
            aria-pressed={formData.role === "recruiter"}
            className={`role-card ${
              formData.role === "recruiter" ? "role-card-selected" : ""
            }`}
          >
            <span className="role-icon">
              <BriefcaseBusiness size={18} />
            </span>

            <span className="font-bold text-[15px]">Recruiter</span>

            <span className="text-sm font-normal text-slate-500 leading-5">
              Manage companies, publish jobs, and discover talent.
            </span>
          </button>
        </div>
      </div>

      {/* Terms accepted */}
      <label className="flex text-sm gap-2">
        <input
          id="termsAccepted"
          name="termsAccepted"
          onChange={handleRegisterFormChange}
          checked={formData.termsAccepted}
          className="w-4 accent-ember"
          type="checkbox"
        />
        <span>
          I agree to the{" "}
          <a href="/terms" className="font-semibold md:hidden">
            Terms
          </a>
          <a href="/terms" className="hidden font-semibold md:inline">
            Terms and Service
          </a>{" "}
          and{" "}
          <a href="/terms" className="font-semibold md:hidden">
            Policy
          </a>
          <a href="/terms" className="hidden font-semibold md:inline">
            Privacy Policy
          </a>
        </span>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-ink text-white py-3 font-semibold rounded-xl hover:bg-ink-hover cursor-pointer transition duration-150 ease-in-out"
      >
        {isLoading ? "Registering .." : "Signup"} 
      </button>

      

      <div className="flex justify-between gap-3">
        <p>Already have an account?</p>
        <Link
          className="hover:text-ember font-semibold hover:underline hover:decoration-ember hover:underline-offset-4 hover:decoration-2 transition duration-150 ease-in"
          to="/login"
        >
          Sign in
        </Link>
      </div>
    </form>
  );
}

export default RegisterUserForm;

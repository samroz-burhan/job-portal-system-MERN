/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import "../../index.css";
import { verifyUser } from "../../redux/features/auth/authThunk";

function VerificationCodeForm({email}) {
  const [otpField, setOtpField] = useState(new Array(6).fill(""));
  const [timeLeft, setTimeLeft] = useState(600);
  const [error, setError] = useState("");
  
  const inputRefs = useRef([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.auth)

  // Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format Timer
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes}:${String(seconds).padStart(2, "0")}`;

  function OtpInputChangeHandler(event, index) {
    const val = event.target.value;

    //Allow only numbers
    if (!/^\d*$/.test(val)) return;

    //Allow only digits
    if (val.length > 1) return;

    const copyOTPFields = [...otpField];
    copyOTPFields[index] = val;
    setOtpField(copyOTPFields);

    // Move focus to next input
    if (val && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function OtpBackspaceHandler(event, index) {
    if (event.key === "Backspace") {
      if (otpField[index]) {
        const copyOTPFields = [...otpField];

        copyOTPFields[index] = "";
        setOtpField(copyOTPFields);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  }

  async function submitOtpHandler(e) {
    e.preventDefault();

    if (otpField.some((digit) => digit === "")) {
      setError("Please enter your complete 6-digit verification code.");
      return;
    }

    if (timeLeft === 0) {
      setError("Your verification code has expired. Please request a new one.");
      return;
    }

    const otp = otpField.join("");
    try {
        await dispatch(
            verifyUser({ email, otp })
        ).unwrap();

        toast.success("Email verified successfully!");
        navigate("/login")

    } catch (error) {
        toast.error(
            error?.message || "Verification failed"
        );
    }
  }

  return (
    <form className="mt-10 flex flex-col gap-7">
      <div className="flex flex-col gap-1">
        <label className="form-label" htmlFor="email">
          Verification Code
        </label>

        {/* Main OTP Inputs Handling */}
        <div className="flex w-full gap-2">
          {otpField.map((val, idx) => (
            <input
              className="form-input-field text-center text-slate-600 text-2xl md:text-3xl py-3 md:px-3 md:py-4 bg-slate-50"
              type="text"
              maxLength={1}
              inputMode="numeric"
              key={idx}
              value={val}
              ref={(elem) => (inputRefs.current[idx] = elem)}
              onChange={(e) => OtpInputChangeHandler(e, idx)}
              onKeyDown={(e) => OtpBackspaceHandler(e, idx)}
            />
          ))}
        </div>

        {error && (
          <p className="text-red-500 text-sm mt-2 font-medium">{error}</p>
        )}

        {/* OTP Countdown */}
        <div className="flex flex-col gap-4 mt-8">
          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#F28D72] rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${(timeLeft / 600) * 100}%` }}
            />
          </div>

          {/* Timer + Resend */}
          <div className="flex justify-between items-center text-sm">
            <p className="text-slate-500">
              Code expires in{" "}
              <span className="font-semibold text-ink">{formattedTime}</span>
            </p>

            <button
              type="button"
              onClick={() => setTimeLeft(600)}
              className="font-semibold text-ink border-b-2 border-[#F28D72] cursor-pointer"
            >
              Resend code
            </button>
          </div>
        </div>

        <button
          type="submit"
          onClick={submitOtpHandler}
          className="w-full mt-10 bg-ink text-white py-4 font-semibold rounded-xl hover:bg-ink-hover cursor-pointer transition duration-150 ease-in-out"
        >
          { isLoading ? "Verifing ..." : "Verify and continue" }
        </button>
      </div>
    </form>
  );
}

export default VerificationCodeForm;

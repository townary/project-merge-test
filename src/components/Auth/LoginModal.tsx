import { useState } from "react";
import TextInput from "../UI/TextInput";

export default function LoginModal() {
  const [isOpen, setIsOpen] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaChecked, setCaptchaChecked] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // For Register Step 1

  const EyeIcon = ({ open }: { open: boolean }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-5 h-5 text-gray-500 cursor-pointer"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      {open ? (
        // Eye open
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M1.458 12C2.732 7.943 6.576 5 12 5c5.424 0 9.268 2.943 10.542 7-1.274 4.057-5.118 7-10.542 7-5.424 0-9.268-2.943-10.542-7z"
        />
      ) : (
        // Eye closed
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M1.458 12C2.732 7.943 6.576 5 12 5c5.424 0 9.268 2.943 10.542 7-1.274 4.057-5.118 7-10.542 7-5.424 0-9.268-2.943-10.542-7z"
          />
          <line
            x1="4"
            y1="20"
            x2="20"
            y2="4"
            stroke="currentColor"
            strokeWidth={2}
          />
        </>
      )}
    </svg>
  );

  // Email validation
  const validateEmail = (value: string) => {
    if (!value) return "Email is required";
    if (/\s/.test(value)) return "No spaces allowed in email";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? "" : "Enter a valid email address";
  };

  // Password validation
  const validatePassword = (value: string) => {
    if (!value) return "Password is required";
    return "";
  };

  const handleEmailBlur = () => {
    setEmailError(validateEmail(email));
  };

  const handlePasswordBlur = () => {
    setPasswordError(validatePassword(password));
  };

  const isFormValid =
    !validateEmail(email) && !validatePassword(password) && captchaChecked;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);

    setEmailError(emailErr);
    setPasswordError(passwordErr);

    if (!emailErr && !passwordErr && captchaChecked) {
      alert("Login submitted successfully!");
      // Here you would call your login API
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          <div className="bg-white w-[558px] rounded-[24px] shadow-[0_4px_20px_5px_rgba(0,0,0,0.03)] p-10 relative">
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-xl font-bold"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>

            {/* Title */}
            <h2 className="text-[24px] text-[#333] font-medium text-center mb-6">
              Log in
            </h2>

            {/* Social Icons & Sign-up */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-3">
                <button className="w-10 h-10 border border-gray-300 rounded flex items-center justify-center">
                  <img
                    src="https://www.svgrepo.com/show/475656/google-color.svg"
                    alt="Google"
                    className="w-5 h-5"
                  />
                </button>
                <button className="w-10 h-10 border border-gray-300 rounded flex items-center justify-center">
                  <img
                    src="https://www.svgrepo.com/show/512120/facebook.svg"
                    alt="Facebook"
                    className="w-5 h-5"
                  />
                </button>
              </div>
              <p className="text-sm text-gray-600">
                Don’t have an account?{" "}
                <button className="text-blue-500 underline">Sign up</button>
              </p>
            </div>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              {/* Email */}
              <label className="text-[16px] text-gray-700">
                Email address*
              </label>
              <TextInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmailError(validateEmail(email))}
                placeholder=""
              />
              {emailError && (
                <p className="text-red-500 text-sm -mt-2">{emailError}</p>
              )}

              {/* Password */}
              <label className="text-[16px] text-gray-700">Password*</label>
              <div className="relative">
                <TextInput
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setPasswordError(validatePassword(password))}
                  placeholder=""
                  className="pr-10" // Add right padding for icon
                />
                <span
                  className="absolute right-3 top-3"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <EyeIcon open={showPassword} />
                </span>
              </div>
              {passwordError && (
                <p className="text-red-500 text-sm -mt-2">{passwordError}</p>
              )}

              {/* Remember + Forgot */}
              <div className="flex justify-between items-center text-[16px] text-gray-600">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-black" />
                  Remember me
                </label>
                <a href="#" className="text-gray-500 underline">
                  Forgot your password
                </a>
              </div>

              {/* Captcha + Login Button */}
              <div className="flex justify-between items-center mt-4">
                <label
                  className="flex items-center gap-2 border border-gray-300 rounded-[12px] cursor-pointer"
                  style={{
                    width: "249px",
                    padding: "24px 11px",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={captchaChecked}
                    onChange={(e) => setCaptchaChecked(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <span className="flex items-center gap-1 text-gray-700">
                    I’m not a robot
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/0/0a/RecaptchaLogo.png"
                      alt="captcha"
                      className="w-5 h-5"
                    />
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`flex justify-center items-center text-white font-medium rounded-[12px] ${
                    isFormValid
                      ? "bg-[#111] hover:bg-black"
                      : "bg-[rgba(17,17,17,0.30)] cursor-not-allowed"
                  }`}
                  style={{
                    width: "100px",
                    height: "50px",
                    padding: "12.5px 26.5px 13.5px 26.5px",
                  }}
                >
                  Log in
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

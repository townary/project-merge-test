import { useState } from "react";
import DatePicker from "react-datepicker";
import TextInput from "../UI/TextInput";
import StepIndicator from "../UI/StepIndicator";

export default function RegisterModal() {
  const [isOpen, setIsOpen] = useState(true);
  const [step, setStep] = useState(1);

  // -------- Step 1 fields --------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [captchaChecked, setCaptchaChecked] = useState(false);
  // const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  // const [confirmPasswordError, setConfirmPasswordError] = useState("");

  // -------- Step 2 fields --------
  const [profileUsername, setProfileUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState<Date | null>(null);
  const [profileError, setProfileError] = useState("");
  const genders = ["Male", "Female", "Non Binary", "Prefer Not to Say"];
  const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);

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

  // ---- Step 1 validation helpers ----
  const [emailError, setEmailError] = useState("");
  const [passwordChecks, setPasswordChecks] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    symbol: false,
  });
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  // ---- Step 2 validation helpers ----
  const [usernameChecks, setUsernameChecks] = useState({
    length: false,
    chars: false,
    specials: false,
    consecutive: false,
    edge: false,
    space: false,
    reserved: false,
  });

  // Reserved keywords (simulate frontend check)
  const reservedKeywords = ["admin", "root", "support"];

  // -------- Step 3 fields --------
  // Step 3 fields
  const [county, setCounty] = useState("");
  const counties = ["Dubois", "Orange", "Spencer", "Perry"]; // hardcoded for now
  const [selectedBusinesses, setSelectedBusinesses] = useState<string[]>([]);
  const businesses = [
    {
      id: "b1",
      name: "Business Name",
      description: "Detailed description of what this business is and...",
    },
    {
      id: "b2",
      name: "Business Name",
      description: "Detailed description of what this business is and...",
    },
    {
      id: "b3",
      name: "Business Name",
      description: "Detailed description of what this business is and...",
    },
  ];

  const toggleBusinessSelection = (id: string) => {
    setSelectedBusinesses((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  // -------- Validation Logic --------

  // ---- Email validation ----
  const validateEmail = (value: string) => {
    if (!value) return "Email is required";
    if (/\s/.test(value)) return "No spaces allowed in email";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? "" : "Enter a valid email address";
  };

  const validatePassword = (value: string) => {
    if (!value) return "Password is required";
    if (value.length < 8) return "Password must be at least 8 characters";
    return "";
  };

  // ---- Password checklist validation ----
  const updatePasswordChecks = (value: string) => {
    setPasswordChecks({
      length: value.length >= 8,
      upper: /[A-Z]/.test(value),
      lower: /[a-z]/.test(value),
      number: /\d/.test(value),
      symbol: /[^A-Za-z0-9]/.test(value),
    });
  };

  // ---- Confirm password ----
  const validateConfirmPassword = (value: string) => {
    if (!value) return "Please confirm your password";
    if (value !== password) return "Passwords do not match";
    return "";
  };

  // ---- Username checklist validation ----
  const updateUsernameChecks = (value: string) => {
    const specials = (value.match(/[-_.]/g) || []).length;
    const hasConsecutive = /[-_.]{2,}/.test(value);
    const startsOrEndsSpecial = /^[-_.]|[-_.]$/.test(value);
    const hasSpace = /\s/.test(value);
    const isReserved = reservedKeywords.some((word) =>
      value.toLowerCase().includes(word)
    );

    setUsernameChecks({
      length: value.length >= 4 && value.length <= 30,
      chars: /^[A-Za-z0-9._-]+$/.test(value),
      specials: specials <= 3,
      consecutive: !hasConsecutive,
      edge: !startsOrEndsSpecial,
      space: !hasSpace,
      reserved: !isReserved,
    });
  };

  const validateProfileUsername = (value: string) => {
    if (!value) return "Profile username is required";
    const usernameRegex = /^[A-Za-z0-9_]+$/;
    return usernameRegex.test(value)
      ? ""
      : "Use only letters, numbers, and underscores.";
  };

  const isStep1Valid =
    !validateEmail(email) &&
    Object.values(passwordChecks).every(Boolean) &&
    !validateConfirmPassword(confirmPassword) &&
    captchaChecked;

  const isStep2Valid =
    Object.values(usernameChecks).every(Boolean) &&
    firstName &&
    lastName &&
    gender &&
    dob;

  const isStep3Valid = county && selectedBusinesses.length > 0;

  const handleNext = () => {
    if (step === 1 && isStep1Valid) {
      setStep(2);
    } else if (step === 2 && isStep2Valid) {
      setStep(3);
    } else if (step === 3 && isStep3Valid) {
      alert("Registration complete!");
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
<div className="bg-white w-[558px] max-h-[95vh] overflow-y-auto scrollbar-hide rounded-[24px] shadow-[0_4px_20px_5px_rgba(0,0,0,0.03)] p-10 relative">
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-xl font-bold"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>

            <h2 className="text-[24px] text-[#333] font-medium text-center mb-6">
              Sign up now
            </h2>
            <StepIndicator currentStep={step} />

            {/* ---------------- STEP 1 ---------------- */}
            {step === 1 && (
              <form className="flex flex-col gap-4">
                {/* Social Icons + Login */}
                <div className="flex justify-between items-center mb-4">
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
                    Already have an account?{" "}
                    <button className="text-blue-500 underline">Log in</button>
                  </p>
                </div>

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
                {/* Password */}
                <label className="text-[16px] text-gray-700">Password*</label>
                <div className="relative">
                  <TextInput
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      updatePasswordChecks(e.target.value);
                    }}
                    placeholder=""
                    className="pr-10"
                  />
                  <span
                    className="absolute right-3 top-3"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <EyeIcon open={showPassword} />
                  </span>
                </div>

                {/* Password Checklist */}
                <ul className="text-xs text-gray-600 mt-1 space-y-0.5">
                  <li
                    className={
                      passwordChecks.length ? "text-green-600" : "text-red-500"
                    }
                  >
                    At least 8 characters
                  </li>
                  <li
                    className={
                      passwordChecks.upper ? "text-green-600" : "text-red-500"
                    }
                  >
                    At least 1 uppercase letter
                  </li>
                  <li
                    className={
                      passwordChecks.lower ? "text-green-600" : "text-red-500"
                    }
                  >
                    At least 1 lowercase letter
                  </li>
                  <li
                    className={
                      passwordChecks.number ? "text-green-600" : "text-red-500"
                    }
                  >
                    At least 1 number
                  </li>
                  <li
                    className={
                      passwordChecks.symbol ? "text-green-600" : "text-red-500"
                    }
                  >
                    At least 1 symbol
                  </li>
                </ul>

                {passwordError && (
                  <p className="text-red-500 text-sm -mt-2">{passwordError}</p>
                )}

                {/* Confirm Password */}
                {/* Confirm Password */}
                <label className="text-[16px] text-gray-700">
                  Confirm Password*
                </label>
                <div className="relative">
                  <TextInput
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onBlur={() =>
                      setConfirmPasswordError(
                        validateConfirmPassword(confirmPassword)
                      )
                    }
                    placeholder=""
                    className="pr-10"
                  />
                  <span
                    className="absolute right-3 top-3"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <EyeIcon open={showConfirmPassword} />
                  </span>
                </div>
                {confirmPasswordError && (
                  <p className="text-red-500 text-sm -mt-2">
                    {confirmPasswordError}
                  </p>
                )}

                {/* Captcha + Next */}
                <div className="flex justify-between items-center mt-4">
                  <label
                    className="flex items-center gap-2 border border-gray-300 rounded-[12px] cursor-pointer"
                    style={{ width: "249px", padding: "24px 11px" }}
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
                    type="button"
                    onClick={handleNext}
                    disabled={!isStep1Valid}
                    className={`flex justify-center items-center text-white font-medium rounded-[12px] ${
                      isStep1Valid
                        ? "bg-[#111] hover:bg-black"
                        : "bg-[rgba(17,17,17,0.30)] cursor-not-allowed"
                    }`}
                    style={{ width: "100px", height: "50px" }}
                  >
                    Next
                  </button>
                </div>
              </form>
            )}

            {/* ---------------- STEP 2 ---------------- */}
            {step === 2 && (
              <form className="flex flex-col gap-4">
                {/* Profile URL */}
                <label className="text-[16px] text-gray-700">
                  Create the URL for your profile*
                </label>

                <div className="flex">
                  <span className="p-3 border border-r-0 border-gray-300 rounded-l bg-gray-100 text-gray-600 text-sm whitespace-nowrap">
                    https://duboiscounty.info/
                  </span>
                  <TextInput
                    value={profileUsername}
                    onChange={(e) => {
                      setProfileUsername(e.target.value);
                      updateUsernameChecks(e.target.value);
                    }}
                    placeholder="username"
                    className="rounded-l-none"
                  />
                </div>

                {/* Username Checklist */}
                <ul className="text-xs text-gray-600 mt-1 space-y-0.5">
                  <li
                    className={
                      usernameChecks.length ? "text-green-600" : "text-red-500"
                    }
                  >
                    4–30 characters
                  </li>
                  <li
                    className={
                      usernameChecks.chars ? "text-green-600" : "text-red-500"
                    }
                  >
                    Only letters, numbers, - _ .
                  </li>
                  <li
                    className={
                      usernameChecks.specials
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    Max 3 special characters
                  </li>
                  <li
                    className={
                      usernameChecks.consecutive
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    No consecutive special characters
                  </li>
                  <li
                    className={
                      usernameChecks.edge ? "text-green-600" : "text-red-500"
                    }
                  >
                    Cannot start/end with special character
                  </li>
                  <li
                    className={
                      usernameChecks.space ? "text-green-600" : "text-red-500"
                    }
                  >
                    No spaces
                  </li>
                  <li
                    className={
                      usernameChecks.reserved
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    Not a reserved keyword
                  </li>
                </ul>

                {profileError && (
                  <p className="text-red-500 text-sm -mt-2">{profileError}</p>
                )}

                {/* Names */}
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="text-[16px] text-gray-700">
                      First name
                    </label>
                    <TextInput
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder=""
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-[16px] text-gray-700">
                      Last name
                    </label>
                    <TextInput
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder=""
                    />
                  </div>
                </div>

                {/* Gender & DOB */}
                <div className="flex gap-4 relative">
                  {/* Custom Gender Dropdown */}
                  <div className="flex-1 relative">
                    <label className="text-[16px] text-gray-700">
                      Your gender?
                    </label>
                    <div
                      className="p-3 border border-gray-300 rounded cursor-pointer bg-white"
                      onClick={() => setGenderDropdownOpen((prev) => !prev)}
                    >
                      {gender || "Select gender"}
                    </div>
                    {genderDropdownOpen && (
                      <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg">
                        {genders.map((g) => (
                          <div
                            key={g}
                            className={`p-3 hover:bg-gray-100 cursor-pointer rounded ${
                              gender === g ? "bg-gray-100" : ""
                            }`}
                            onClick={() => {
                              setGender(g);
                              setGenderDropdownOpen(false);
                            }}
                          >
                            {g}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Styled Date Picker */}
                  <div className="flex-1">
                    <label className="text-[16px] text-gray-700">
                      Date of Birth
                    </label>
                    <DatePicker
                      selected={dob}
                      onChange={(date) => setDob(date)}
                      placeholderText="MM/DD/YYYY"
                      className="p-3 border border-gray-300 rounded text-gray-600 w-full cursor-pointer"
                      calendarClassName="rounded-xl shadow-lg p-4"
                    />
                  </div>
                </div>

                {/* Next Button */}
                <div className="flex justify-between mt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex justify-center items-center text-black border border-black font-medium rounded-[12px] hover:bg-gray-100"
                    style={{ width: "100px", height: "50px" }}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!isStep2Valid}
                    className={`flex justify-center items-center text-white font-medium rounded-[12px] ${
                      isStep2Valid
                        ? "bg-[#111] hover:bg-black"
                        : "bg-[rgba(17,17,17,0.30)] cursor-not-allowed"
                    }`}
                    style={{ width: "100px", height: "50px" }}
                  >
                    Next
                  </button>
                </div>
              </form>
            )}

            {/* ---------------- STEP 3 ---------------- */}
            {step === 3 && (
              <form className="flex flex-col gap-4 max-h-[600px]">
                {/* County Dropdown */}
                <div className="flex flex-col">
                  <label className="text-[16px] text-gray-700 mb-1">
                    Choose the County you're interested in
                  </label>
                  <select
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="p-3 border border-gray-300 rounded text-gray-600 w-full cursor-pointer"
                  >
                    <option value="">Select a county</option>
                    {counties.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Business List (hidden until county selected) */}
                {county && (
                  <div className="flex flex-col gap-3 overflow-y-auto max-h-[300px] p-2 border border-gray-200 rounded mt-2">
                    {businesses.map((biz) => (
                      <div
                        key={biz.id}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded border border-gray-200"
                      >
                        <div className="flex gap-3 items-center">
                          <div className="w-12 h-12 bg-gray-300 rounded"></div>
                          <div>
                            <p className="font-semibold text-gray-800">
                              {biz.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {biz.description}{" "}
                              <span className="text-blue-500 cursor-pointer">
                                more
                              </span>
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleBusinessSelection(biz.id)}
                          className={`w-6 h-6 flex items-center justify-center rounded-full border ${
                            selectedBusinesses.includes(biz.id)
                              ? "bg-black text-white"
                              : "bg-gray-200 text-gray-500"
                          }`}
                        >
                          {selectedBusinesses.includes(biz.id) ? "✓" : "+"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Back & Submit Buttons */}
                <div className="flex justify-between mt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex justify-center items-center text-black border border-black font-medium rounded-[12px] hover:bg-gray-100"
                    style={{ width: "100px", height: "50px" }}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!isStep3Valid}
                    className={`flex justify-center items-center text-white font-medium rounded-[12px] ${
                      isStep3Valid
                        ? "bg-[#111] hover:bg-black"
                        : "bg-[rgba(17,17,17,0.30)] cursor-not-allowed"
                    }`}
                    style={{ width: "100px", height: "50px" }}
                  >
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

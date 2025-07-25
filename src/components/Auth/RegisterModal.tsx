import { useState } from "react";
import TextInput from "../UI/TextInput";
import PrimaryButton from "../UI/PrimaryButton";

export default function RegisterModal() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white w-[614px] rounded-[24px] shadow-[8px_4px_20px_5px_rgba(0,0,0,0.03)] p-8 relative max-h-[95vh] overflow-y-auto">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-xl font-bold"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>

            {/* Title */}
            <h2 className="text-[24px] text-[#333] font-medium text-center mb-6 font-poppins">
              Sign up now
            </h2>

            <form className="flex flex-col gap-4">
              {/* Name fields */}
              <div className="flex gap-4">
                <TextInput placeholder="First name" className="w-full" />
                <TextInput placeholder="Last name" className="w-full" />
              </div>

              {/* Email */}
              <TextInput type="email" placeholder="Email address" />

              {/* County & Date of Birth */}
              <div className="flex gap-4">
                {/* County Dropdown */}
                <select className="p-3 border border-gray-300 rounded text-gray-600 w-1/2">
                  <option value="">Choose Your County</option>
                  <option value="Dubois">Dubois</option>
                  <option value="Orange">Orange</option>
                  <option value="Perry">Perry</option>
                  <option value="Spencer">Spencer</option>
                  <option value="Crawford">Crawford</option>
                </select>

                {/* Date Picker */}
                <input
                  type="date"
                  className="p-3 border border-gray-300 rounded text-gray-600 w-1/2"
                  placeholder="MM/DD/YYYY"
                />
              </div>

              {/* Passwords */}
              <div className="flex gap-4">
                <TextInput type="password" placeholder="Password" className="w-full" />
                <TextInput type="password" placeholder="Confirm Password" className="w-full" />
              </div>

              <p className="text-sm text-gray-500">
                Use 8 or more characters with a mix of letters, numbers & symbols
              </p>

              {/* Gender */}
              <div>
                <p className="text-sm text-gray-500 mb-1">
                  What's your gender? <span className="italic text-gray-400">(optional)</span>
                </p>
                <div className="flex gap-4 text-sm text-gray-700">
                  <label className="flex items-center gap-1">
                    <input type="radio" name="gender" value="female" />
                    Female
                  </label>
                  <label className="flex items-center gap-1">
                    <input type="radio" name="gender" value="male" />
                    Male
                  </label>
                  <label className="flex items-center gap-1">
                    <input type="radio" name="gender" value="nonbinary" />
                    Non-binary
                  </label>
                </div>
              </div>

              {/* Terms */}
              <div className="text-sm text-gray-600 flex items-start gap-2">
                <input type="checkbox" required className="mt-1 accent-black" />
                <span>
                  By creating an account, I agree to the{" "}
                  <a href="#" className="underline text-black">Terms of use</a> and{" "}
                  <a href="#" className="underline text-black">Privacy Policy</a>.
                </span>
              </div>

              <PrimaryButton type="submit">Sign up</PrimaryButton>

              {/* Divider */}
              <div className="flex items-center gap-2 mt-4">
                <hr className="flex-grow border-gray-300" />
                <span className="text-gray-500 text-sm">OR</span>
                <hr className="flex-grow border-gray-300" />
              </div>

              {/* Social logins */}
              <button className="flex items-center justify-center gap-2 border border-gray-300 rounded-full py-3">
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>

              <button className="flex items-center justify-center gap-2 border border-gray-300 rounded-full py-3">
                <img
                  src="https://www.svgrepo.com/show/512120/facebook.svg"
                  alt="Facebook"
                  className="w-5 h-5"
                />
                Continue with Facebook
              </button>

              {/* Login prompt */}
              <div className="text-center mt-4 text-sm text-gray-600">
                Already have an account?{" "}
                <button className="underline font-medium">Log in</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

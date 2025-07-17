import { useState } from "react";
import TextInput from "../UI/TextInput";
import PrimaryButton from "../UI/PrimaryButton";

export default function LoginModal() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white w-[567px] rounded-[24px] shadow-[8px_4px_20px_5px_rgba(0,0,0,0.03)] p-8 relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-xl font-bold"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>

            {/* Title */}
            <h2 className="text-[18px] text-[#333] font-medium text-center mb-6">
              Log in
            </h2>

            <form className="flex flex-col gap-4 items-stretch">
              <TextInput
                type="email"
                placeholder="Email address or user name"
              />
              <TextInput type="password" placeholder="Password" />

              <div className="flex justify-between items-center text-sm text-gray-600">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="accent-black" />
                  Remember me
                </label>
                <a href="#" className="text-gray-500 underline">
                  Forgot your password
                </a>
              </div>

              <PrimaryButton type="submit">Log in</PrimaryButton>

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

              <div className="text-center mt-4 text-sm text-gray-600">
                Don’t have an account?{" "}
                <button className="underline font-medium">Sign up</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

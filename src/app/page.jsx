"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGoogle } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Home() {
  const [checked, setChecked] = useState(false);
  const [isSplashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashVisible(false);
    }, 2300); // matches RN animation timing
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <AnimatePresence>
        {isSplashVisible && (
          <motion.div
            className="fixed inset-0 flex justify-center items-center bg-sky-400 z-50"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: [1.05, 1] }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
            }}
          >
            <h1 className="text-5xl font-bold text-white">Canteno</h1>
          </motion.div>
        )}
      </AnimatePresence>

      {!isSplashVisible && (
        <div className="flex flex-col">
          {/* Top Illustration */}
          <div className="relative rounded-b-3xl shadow-md">
            <img
              src="/signup.jpg"
              alt="Signup Illustration"
              className="w-full h-[25rem] object-cover"
            />
          </div>

          {/* Main Section */}
          <div className="px-6 pb-6 pt-3">
            <h2 className="text-center text-black text-3xl font-bold mb-3">
              India’s #1 Food Delivery <br /> and Dining App
            </h2>

            {/* Phone Input */}
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 mt-4">
              <img
                src="https://flagcdn.com/w20/in.png"
                alt="India Flag"
                className="w-6 h-4 mr-2"
              />
              <span className="text-lg text-gray-700 mr-1">+91</span>
              <input
                type="number"
                placeholder="Enter Phone Number"
                className="flex-1 text-lg text-gray-800 outline-none"
              />
            </div>

            {/* Checkbox */}
            <button
              onClick={() => setChecked(!checked)}
              className="flex items-center mt-4 cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded border mr-2 flex items-center justify-center ${checked
                    ? "bg-blue-600 border-blue-600"
                    : "border-gray-400"
                  }`}
              >
                {checked && (
                  <span className="text-white font-bold text-sm">✓</span>
                )}
              </div>
              <span className="text-gray-700">
                Remember my login for faster sign-in
              </span>
            </button>

            {/* Continue Button */}
            <button className="w-full bg-blue-600 text-white text-lg font-semibold rounded-xl py-3 mt-6 shadow-md hover:bg-blue-700 transition">
              Continue
            </button>

            {/* Divider */}
            <div className="flex items-center my-5">
              <div className="flex-1 h-px bg-gray-300" />
              <span className="mx-3 text-gray-500 font-medium">or</span>
              <div className="flex-1 h-px bg-gray-300" />
            </div>

            {/* Social Buttons */}
            <div className="flex justify-center gap-6 mt-2">
              <button className="p-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
                <FaGoogle size={28} className="text-blue-600" />
              </button>
              <button className="p-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
                <MdEmail size={28} className="text-blue-600" />
              </button>
            </div>

            {/* Terms and Policy */}
            <p className="text-center text-gray-500 text-sm mt-6">
              By continuing, you agree to our{" "}
              <span className="text-blue-600 font-medium">Terms of Service</span>,{" "}
              <span className="text-blue-600 font-medium">Privacy Policy</span> &{" "}
              <span className="text-blue-600 font-medium">Content Policy</span>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

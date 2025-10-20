"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Home() {
  const [checked, setChecked] = useState(false);
  const [splash, setSplash] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setFade(true), 1000);
    const b = setTimeout(() => setSplash(false), 1500);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  if (splash)
    return (
      <div
        className={`fixed inset-0 flex items-center justify-center bg-sky-400 transition-opacity duration-500 ${fade ? "opacity-0" : "opacity-100"
          }`}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white opacity-0 animate-pulse-scale">
          Canteno
        </h1>
        <style jsx global>{`
          @keyframes pulse-scale {
            0% {
              transform: scale(0.9);
              opacity: 0;
            }
            50% {
              transform: scale(1.05);
              opacity: 1;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          .animate-pulse-scale {
            animation: pulse-scale 1.2s ease-in-out forwards;
          }
        `}</style>
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero / Image Section */}
      <img
        src="/signup.jpg"
        alt="Signup"
        className="w-full h-64 sm:h-80 md:h-[25rem] object-cover rounded-b-3xl shadow-md"
      />

      {/* Form Section */}
      <div className="flex-1 px-5 sm:px-8 lg:px-10 pb-10 pt-4 max-w-md mx-auto w-full">
        <h2 className="text-center text-black text-2xl sm:text-3xl font-bold mb-4 leading-snug">
          India’s #1 Food Delivery <br className="hidden sm:block" /> and Dining App
        </h2>

        {/* Phone Input */}
        <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 mt-4 focus-within:ring-2 focus-within:ring-blue-500">
          <img
            src="https://flagcdn.com/w20/in.png"
            alt="India Flag"
            className="w-6 h-4 mr-2"
          />
          <span className="text-base sm:text-lg text-gray-700 mr-1">+91</span>
          <input
            type="number"
            placeholder="Enter Phone Number"
            className="flex-1 text-base sm:text-lg text-gray-800 outline-none bg-transparent"
          />
        </div>

        {/* Remember Me */}
        <button
          onClick={() => setChecked(!checked)}
          className="flex items-center mt-4 cursor-pointer select-none"
        >
          <div
            className={`w-5 h-5 mr-2 flex items-center justify-center rounded border ${checked
                ? "bg-blue-600 border-blue-600"
                : "border-gray-400 bg-white"
              }`}
          >
            {checked && <span className="text-white font-bold text-sm">✓</span>}
          </div>
          <span className="text-gray-700 text-sm sm:text-base">
            Remember my login for faster sign-in
          </span>
        </button>

        {/* Continue Button */}
        <Link
          href="/home"
          className="block w-full text-center py-3 mt-6 bg-blue-600 hover:bg-blue-700 transition text-white text-lg font-semibold rounded-xl shadow-md"
        >
          Continue
        </Link>

        {/* OR Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="mx-3 text-gray-500 font-medium text-sm sm:text-base">
            or
          </span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* Social Buttons */}
        <div className="flex justify-center gap-6 mt-2">
          {[FaGoogle, MdEmail].map((Icon, i) => (
            <button
              key={i}
              className="p-3 border border-gray-300 rounded-full hover:bg-gray-100 active:scale-95 transition-transform"
              aria-label={i === 0 ? "Sign in with Google" : "Sign in with Email"}
            >
              <Icon size={26} className="text-blue-600" />
            </button>
          ))}
        </div>

        {/* Terms */}
        <p className="text-center text-gray-500 text-xs sm:text-sm mt-6 leading-relaxed">
          By continuing, you agree to our{" "}
          <span className="text-blue-600 font-medium cursor-pointer">
            Terms of Service
          </span>
          ,{" "}
          <span className="text-blue-600 font-medium cursor-pointer">
            Privacy Policy
          </span>{" "}
          &{" "}
          <span className="text-blue-600 font-medium cursor-pointer">
            Content Policy
          </span>
          .
        </p>
      </div>
    </div>
  );
}

"use client";
import React, { useState } from "react";
import { ArrowLeft, Heart, Pencil, FileText, LogOut, HelpCircle, Flame, Palette, Save, Bookmark, Scroll, Gift } from "lucide-react";
import { MdDashboard } from "react-icons/md";
import { FaGift } from "react-icons/fa";

export default function Profile() {
    const [showModal, setShowModal] = useState(false);

    const quickActions = [
        { icon: <Scroll className="text-xl" />, title: "Your Orders" },
        { icon: <Gift className="text-xl" />, title: "Coupons" },
        { icon: <Bookmark className="text-xl text-sky-500" />, title: "Your Collection" },
    ];

    const sections = [
        {
            title: "More",
            items: [
                { icon: <Palette className="text-xl" />, title: "Appearance" },
                { icon: <HelpCircle className="text-xl" />, title: "Help and Support" },
                { icon: <FileText className="text-xl" />, title: "Terms & Conditions" },
            ],
        },
    ];

    return (
        <div className="min-h-screen w-full bg-linear-to-b from-gray-100 to-white">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-2xl mx-auto px-3 py-2 flex items-center">
                    <button onClick={() => window.history.back()} className="p-2 -ml-2" aria-label="Go back">
                        <ArrowLeft size={24} className="text-gray-900" />
                    </button>
                    <h1 className="ml-2 text-xl font-semibold text-gray-900">Profile</h1>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 pb-8">
                {/* Profile Header */}
                <div className="bg-white rounded-2xl mt-3 px-4 py-3 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <img
                                src="https://static.vecteezy.com/system/resources/thumbnails/005/544/718/small_2x/profile-icon-design-free-vector.jpg"
                                alt="Profile"
                                className="size-12 rounded-full object-cover bg-gray-200"
                            />
                            <div>
                                <h2 className="text-[15px] font-semibold text-gray-900">
                                    Canteno
                                </h2>
                                <p className="text-gray-500 text-[12px]">+91 9920655685</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowModal(true)}
                            className="p-2"
                            aria-label="Edit profile"
                        >
                            <Pencil size={20} className="text-gray-900" />
                        </button>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-4">
                    <h3 className="text-base font-semibold text-gray-900 mb-3 px-1">
                        Quick Actions
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                        {quickActions.map((action, index) => (
                            <button
                                key={index}
                                className="bg-white rounded-xl p-4 shadow-sm flex flex-col items-center gap-2 hover:bg-gray-50 transition"
                            >
                                <div className="text-gray-700">{action.icon}</div>
                                <span className="text-xs font-medium text-gray-900">
                                    {action.title}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sections */}
                {sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="mt-6">
                        <h3 className="text-base font-semibold text-gray-900 mb-3 px-1">
                            {section.title}
                        </h3>
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                            {section.items.map((item, itemIndex) => (
                                <button
                                    key={itemIndex}
                                    className={`w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors ${itemIndex !== 0 ? "border-t border-gray-100" : ""
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="text-gray-600">{item.icon}</div>
                                        <span className="text-gray-900 font-medium text-sm">
                                            {item.title}
                                        </span>
                                    </div>
                                    <svg
                                        className="w-5 h-5 text-gray-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 5l7 7-7 7"
                                        />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Logout */}
                <div className="mt-6">
                    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                        <button className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition">
                            <div className="flex items-center gap-3">
                                <div className="text-red-600">
                                    <LogOut className="text-xl" />
                                </div>
                                <span className="text-gray-900 font-medium text-sm">
                                    Logout
                                </span>
                            </div>
                            <svg
                                className="w-5 h-5 text-gray-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
                        <div className="p-5 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-900">
                                Edit Profile
                            </h2>
                        </div>

                        <div className="p-5 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Display Name
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-gray-900 transition-colors text-sm"
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Profile Picture
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 file:cursor-pointer cursor-pointer"
                                />
                            </div>
                        </div>

                        <div className="p-5 bg-gray-50 rounded-b-2xl flex gap-3">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 bg-white border border-gray-300 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button className="flex-1 bg-linear-to-b from-sky-400 to-sky-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition">
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

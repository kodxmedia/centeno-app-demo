"use client";
import React, { useState } from 'react';
import { Share2, Bookmark, Search, ShoppingCart, User, Filter, X, Plus, Minus } from 'lucide-react';
import Link from 'next/link';

export default function MatkaiBiryaniApp() {
    const [cart, setCart] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilters, setSelectedFilters] = useState([]);
    const [bookmarked, setBookmarked] = useState(new Set());
    const [showCart, setShowCart] = useState(false);
    const [sortOrder, setSortOrder] = useState('default');

    const dishes = [
        {
            id: 1,
            name: '1 KG Tangdi Chicken Matka Biryani + FREE Dessert',
            price: '₹499',
            type: 'non-veg',
            image: 'https://b.zmtcdn.com/data/pictures/2/18165882/1ac06ca2a57efcf92b15821298f28752_o2_featured_v2.jpg',
            description: '[SERVES 2 | with Bone | Comes with 2 Raitas & 1 Dessert] Tenderest ch...more',
            customisable: true
        },
        {
            id: 2,
            name: '1 KG Paneer Makhani Matka Biryani + FREE Dessert',
            price: '₹499',
            type: 'veg',
            image: 'https://b.zmtcdn.com/data/pictures/2/18165882/1ac06ca2a57efcf92b15821298f28752_o2_featured_v2.jpg',
            description: '[SERVES 2 | Comes with 2 Raitas & 1 Dessert] The goodness of P...more',
            customisable: true
        },
        {
            id: 3,
            name: '1 KG Chicken Tikka Matka Biryani + FREE Dessert',
            price: '₹499',
            type: 'non-veg',
            image: 'https://b.zmtcdn.com/data/pictures/2/18165882/1ac06ca2a57efcf92b15821298f28752_o2_featured_v2.jpg',
            description: '[SERVES 2 | Tender & Juicy | Comes with 2 Raitas & 1 Dessert',
            customisable: true
        }
    ];

    // Filter and search logic
    const filteredDishes = dishes.filter(dish => {
        const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dish.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = selectedFilters.length === 0 || selectedFilters.includes(dish.type);
        return matchesSearch && matchesFilter;
    });

    // Sorting logic
    const sortedDishes = [...filteredDishes].sort((a, b) => {
        if (sortOrder === 'price-low') {
            return parseInt(a.price) - parseInt(b.price);
        } else if (sortOrder === 'price-high') {
            return parseInt(b.price) - parseInt(a.price);
        }
        return 0;
    });

    const toggleFilter = (type) => {
        setSelectedFilters(prev =>
            prev.includes(type)
                ? prev.filter(f => f !== type)
                : [...prev, type]
        );
    };

    const toggleCart = (id) => {
        setCart(prev => ({
            ...prev,
            [id]: (prev[id] || 0) + 1
        }));
    };

    const incrementCart = (id) => {
        setCart(prev => ({
            ...prev,
            [id]: (prev[id] || 0) + 1
        }));
    };

    const decrementCart = (id) => {
        setCart(prev => {
            const newCart = { ...prev };
            if (newCart[id] > 1) {
                newCart[id] -= 1;
            } else {
                delete newCart[id];
            }
            return newCart;
        });
    };

    const toggleBookmark = (id) => {
        setBookmarked(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const shareItem = (dish) => {
        if (navigator.share) {
            navigator.share({
                title: dish.name,
                text: dish.description,
                url: window.location.href
            }).catch(err => console.log('Share cancelled'));
        } else {
            alert(`Sharing: ${dish.name}`);
        }
    };

    const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
        const dish = dishes.find(d => d.id === parseInt(id));
        return sum + (parseInt(dish?.price.replace('₹', '')) * qty);
    }, 0);

    const cartItemsCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

    return (
        <div className="bg-white min-h-screen w-full mx-auto relative">
            {/* Header with Search */}
            <div className="flex items-center gap-2 px-3 py-3 border-b border-gray-400 bg-white">
                <div className="flex-1 bg-gray-100 rounded-xl px-4 py-2 border border-black flex items-center gap-2">
                    <Search className='text-black size-6' />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent outline-none text-sm flex-1 text-gray-700 placeholder-gray-600"
                    />
                </div>
                <button onClick={() => setShowCart(!showCart)} className="relative cursor-pointer">
                    <ShoppingCart className='text-black size-6' />
                    {cartItemsCount > 0 && (
                        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                            {cartItemsCount}
                        </span>
                    )}
                </button>
                <Link href="/profile">
                    <User className='text-black size-6 cursor-pointer' />
                </Link>
            </div>

            {/* Filter Tags */}
            <div className="flex gap-1.5 px-3 py-3 overflow-x-auto overflow-y-hidden bg-white pb-2 scrollbar-hide">
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs whitespace-nowrap font-medium text-gray-700 hover:bg-gray-50">
                    <Filter className='text-black size-4' />
                    Filters
                </button>
                <button
                    onClick={() => toggleFilter('veg')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 border-2 rounded-lg text-xs whitespace-nowrap font-medium transition ${selectedFilters.includes('veg')
                            ? 'border-green-500 text-green-700 bg-green-50'
                            : 'border-gray-300 text-gray-700 bg-white'
                        }`}
                >
                    <div className="w-3.5 h-3.5 border-2 border-green-500 rounded flex items-center justify-center">
                        <div className="w-2 h-1 border-b-2 border-r-2 border-green-500 transform rotate-45 translate-y-0.5"></div>
                    </div>
                    Veg
                </button>
                <button
                    onClick={() => toggleFilter('non-veg')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 border-2 rounded-lg text-xs whitespace-nowrap font-medium transition ${selectedFilters.includes('non-veg')
                            ? 'border-red-500 text-red-700 bg-red-50'
                            : 'border-gray-300 text-gray-700 bg-white'
                        }`}
                >
                    <div className="w-3.5 h-3.5 border-2 border-red-500 rounded-full"></div>
                    Non-veg
                </button>
            </div>

            {/* Section Title with Sort */}
            <div className="px-3 py-3 flex justify-between items-center bg-white">
                <h2 className="text-lg md:text-xl font-bold text-gray-900">Your Dishes</h2>
                <button
                    onClick={() => setSortOrder(sortOrder === 'default' ? 'price-low' : sortOrder === 'price-low' ? 'price-high' : 'default')}
                    className="cursor-pointer"
                    title={`Sort: ${sortOrder === 'default' ? 'Default' : sortOrder === 'price-low' ? 'Price Low to High' : 'Price High to Low'}`}
                >
                    <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-100"></div>

            {/* Dishes List */}
            <div className="space-y-3 px-3 py-3 pb-6">
                {sortedDishes.length > 0 ? (
                    sortedDishes.map((dish) => (
                        <div key={dish.id} className="flex gap-3 pb-3 border-b border-gray-200 last:border-b-0">
                            {/* Type Indicator */}
                            <div className=" pt-1">
                                {dish.type === 'veg' ? (
                                    <div className="w-4 h-4 border-2 border-green-500 rounded flex items-center justify-center">
                                        <div className="w-2 h-1 border-b-2 border-r-2 border-green-500 transform rotate-45"></div>
                                    </div>
                                ) : (
                                    <div className="w-4 h-4 border-2 border-red-500 rounded-full "></div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-gray-900 text-sm md:text-base leading-tight mb-1 line-clamp-2">
                                    {dish.name}
                                </h3>
                                <p className="text-base md:text-lg font-bold text-gray-900 mb-1">
                                    {dish.price}
                                </p>
                                <p className="text-xs text-gray-500 leading-tight mb-2 line-clamp-2">
                                    {dish.description}
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => toggleBookmark(dish.id)}
                                        className="cursor-pointer"
                                    >
                                        <Bookmark
                                            className={`w-4 h-4 transition ${bookmarked.has(dish.id)
                                                    ? 'text-blue-500 fill-blue-500'
                                                    : 'text-gray-400 hover:text-gray-600'
                                                }`}
                                        />
                                    </button>
                                    <button
                                        onClick={() => shareItem(dish)}
                                        className="cursor-pointer"
                                    >
                                        <Share2 className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                                    </button>
                                </div>
                            </div>

                            {/* Image and Add Button */}
                            <div className="relative w-28 h-28 md:w-32 md:h-32">
                                <img
                                    src={dish.image}
                                    alt={dish.name}
                                    className="w-full h-full object-cover rounded-xl"
                                />
                                {cart[dish.id] ? (
                                    <div className="absolute bottom-2 right-2 bg-sky-50 text-sky-600 font-bold py-1 px-2 rounded-md text-xs flex items-center gap-1.5">
                                        <button
                                            onClick={() => decrementCart(dish.id)}
                                            className="cursor-pointer w-5 h-5 flex items-center justify-center hover:bg-sky-100 rounded"
                                        >
                                            −
                                        </button>
                                        <span className="w-4 text-center text-xs">{cart[dish.id]}</span>
                                        <button
                                            onClick={() => incrementCart(dish.id)}
                                            className="cursor-pointer w-5 h-5 flex items-center justify-center hover:bg-sky-100 rounded"
                                        >
                                            +
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => toggleCart(dish.id)}
                                        className="absolute bottom-2 right-2 bg-sky-50 text-sky-600 font-bold py-1.5 px-3 rounded-md text-xs flex items-center gap-1 transition shadow-sm cursor-pointer hover:bg-sky-100"
                                    >
                                        ADD
                                        <span className="text-sm leading-none">+</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8">
                        <p className="text-gray-500">No dishes found</p>
                    </div>
                )}
            </div>

            {/* Cart Sidebar */}
            {showCart && (
                <div className="fixed inset-0 text-black bg-black/20  z-40">
                    <div className="absolute right-0 top-0 bottom-0 w-72 bg-white shadow-lg z-50 flex flex-col">
                        {/* Cart Header */}
                        <div className="flex items-center justify-between p-4 border-b">
                            <h2 className="text-lg font-bold">Cart</h2>
                            <button onClick={() => setShowCart(false)} >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-4">
                            {Object.entries(cart).length > 0 ? (
                                <div className="space-y-3">
                                    {Object.entries(cart).map(([id, qty]) => {
                                        const dish = dishes.find(d => d.id === parseInt(id));
                                        return (
                                            <div key={id} className="flex items-center justify-between border-b pb-3">
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium truncate">{dish?.name}</p>
                                                    <p className="text-xs text-gray-500">{dish?.price} x {qty}</p>
                                                </div>
                                                <div className="flex items-center gap-1 ml-2">
                                                    <button
                                                        onClick={() => decrementCart(parseInt(id))}
                                                        className="cursor-pointer px-2 py-1 bg-gray-200 rounded text-sm hover:bg-gray-300"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="w-6 text-center text-sm font-medium">{qty}</span>
                                                    <button
                                                        onClick={() => incrementCart(parseInt(id))}
                                                        className="cursor-pointer px-2 py-1 bg-gray-200 rounded text-sm hover:bg-gray-300"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="text-center text-gray-500 text-sm">Your cart is empty</p>
                            )}
                        </div>

                        {/* Cart Footer */}
                        {Object.entries(cart).length > 0 && (
                            <div className="border-t p-4 space-y-3 bg-gray-50">
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total:</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                <button className="w-full bg-sky-600 text-white font-bold py-3 rounded-lg cursor-pointer hover:bg-sky-700 transition">
                                    Proceed to Checkout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}